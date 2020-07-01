import React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Dimensions
} from 'react-native'

import Header from './common/Header'
import FilterButton from './common/FilterButton'
import NumberModal from './common/NumberModal'
import DGText from './common/DGTextStore'

import Config from './common/Config'
import Styles from './common/Styles'
import ApiConn from './services/ApiConn'
import {Navigation} from './Login'
import {OfferItem} from './damogo-models/OfferItem'
import {StoreProfile} from './damogo-models/StoreProfile'
import {OfferState} from './damogo-models/Offer'
import {displayScheduledTime} from './damogo-models/Store'
// import DateTimePickerIntl from './common/DateTimePickerIntl'
import {isDateToday} from './utils/dateUtils'
import {getCurrencySymbol} from './utils/getCurrencySymbol'
import Covid19SafetyLink from './damogo-ui/Covid19SafetyLink'
import {toStr} from './damogo-models/utils'

type Props = {
  navigation: Navigation<{}>
}

export type OfferFilter = [boolean, boolean, boolean]

type State = {
  refreshToggle: boolean
  refreshing: boolean
  currentDate: Date
  showingItems: OfferFilter
  numModalVisible: boolean
  showDatePicker?: boolean
}

export type ViewableOfferStates = Exclude<OfferState, 'C' | 'W'>

// Need to use Dimensions for the ScrollView crappiness.
const fullWidth = Dimensions.get('window').width //full width

export default class AllOffers extends React.Component<Props, State> {
  modalItem: OfferItem | null
  isDonor: boolean
  offerFilters: ViewableOfferStates[] = [
    'U',
    (Config.profile as StoreProfile).intermediateOfferState(),
    'P'
  ]
  constructor(props: Props) {
    super(props)

    this.state = {
      refreshToggle: true, // For refreshing on landscape/portrait rotations.
      refreshing: false, // For refreshing on pull-down of ScrollView.
      currentDate: new Date(),
      showingItems: [true, true, true],
      numModalVisible: false
    }

    this.modalItem = null
    this.isDonor = !!(Config.profile && Config.profile.store_type === 'SHAR')
  }

  offerFilter = () => {
    const array: ViewableOfferStates[] = []
    this.offerFilters.forEach((val, i) => {
      if (this.state.showingItems[i]) {
        array.push(val)
      }
    })
    return array
  }

  componentDidMount() {
    // Set the date header to today's date.
    // this.setState({ currentDate: new Date(), });

    // Event Listener for orientation changes, for the Scrollview crappiness.
    Dimensions.addEventListener('change', this.dimensionsChangeHandler)

    // Listen for any changes in the offer list.
    Config.addOffersUpdatedListener(this.offersUpdatedHandler)

    // Get new list of items from the API Server.
    this.refreshList()
  }

  componentWillUnmount() {
    Config.log(5, 'AllOffers: componentWillUnmount.')
    Config.removeOffersUpdatedListener(this.offersUpdatedHandler)
    Dimensions.removeEventListener('change', this.dimensionsChangeHandler)
  }

  dimensionsChangeHandler = () => {
    Config.log(5, 'AllOffers: dimensionsChangeHandler.')
    this.setState({refreshToggle: !this.state.refreshToggle})
  }

  offersUpdatedHandler = () => {
    Config.log(5, 'AllOffers: offersUpdatedHandler: handler: List updated.')
    this.setState({refreshing: false}) // Stop the spinner! Refresh page with results!
  }

  // Should be refreshed on load, when hitting the refresh button or swipe up, or when notification comes in.
  refreshList = () => {
    Config.log(3, 'AllOffers: refreshList.')

    this.setState({refreshing: true}) // Start the spinner!

    ApiConn.getListOfOffers(this.state.currentDate, this.offerFilter()) // Get new list of uploads from the API server!
  }

  openOfferNumModal(inItem: OfferItem) {
    Config.log(3, 'AllOffers: openOfferNumModal: inItem:', inItem)

    this.modalItem = inItem
    this.setState({numModalVisible: true})
  }

  closeOfferNumModal() {
    Config.log(3, 'AllTemplates: closeOfferNumModal.')

    this.setState({numModalVisible: false})
  }

  openDetail(inItem: OfferItem) {
    Config.log(3, 'AllOffers: openDetail: inItem:', inItem)

    if (this.props.navigation) {
      this.props.navigation.navigate('OfferDetail', {item: inItem})
    }
  }

  submitOfferNum = (inItem: OfferItem, inNewNum: number) => {
    Config.log(
      3,
      'AllOffers: submitOfferNum: inItem:',
      inItem,
      'inNewNum:',
      inNewNum
    )

    // this.closeOfferNumModal();  // Bug in IOS makes app freeze, because Alert shows up under the Modal.

    Alert.alert(
      Config.i18n('alertEditConfirmTitle'),
      Config.i18n('alertEditConfirmText', [
        toStr(inNewNum),
        inItem.product_name
      ]),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            Config.log(5, 'AllOffers: deletePressed: Cancelled.')

            this.setState({numModalVisible: false})
          },
          style: 'cancel'
        },
        {
          text: Config.i18n('alertSubmit'),
          onPress: () => {
            this.setState({refreshing: true, numModalVisible: false})

            ApiConn.editOfferNum(
              inItem.product_id,
              inNewNum,
              inItem.offer_date,
              inItem.sell_by_date,
              inItem.pickup_start_time.toSQLTimeString(),
              inItem.pickup_end_time.toSQLTimeString()
            )
              .then(() => {
                Config.log(5, 'AllOffers: submitOffer: SUCCESS.')
                Alert.alert(
                  Config.i18n('alertEditSuccessTitle'),
                  Config.i18n('alertEditSuccessText')
                )

                inItem.offer_qty = inNewNum // Update the item for updating UI.
                this.setState({refreshing: false})

                if (inNewNum === 0) {
                  this.refreshList()
                } // Refresh if 0, so that the item is removed from the list, instead of just number update.
              })
              .catch(error => {
                this.setState({refreshing: false})
                Config.log(1, 'AllOffers: submitOffer: ERROR:', error)
              })
          }
        }
      ]
    )
  }

  closeAllOffers = () => {
    Config.log(3, 'Config: closeAllOffers.')

    Alert.alert(
      Config.i18n('alertConfirmCloseTitle'),
      Config.i18n('alertConfirmCloseText'),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            Config.log(5, 'Config: closeAllOffers: Cancelled.')
          },
          style: 'cancel'
        },
        {
          text: Config.i18n('alertSubmit'),
          onPress: () => {
            this.setState({refreshing: true})

            ApiConn.closeAllOffers(Config.getStandardDate()) // Just use 'today' for now. Might have to use something else, if stores are open after midnight.
              .then(() => {
                Config.log(5, 'AllOffers: closeAllOffers: SUCCESS.')
                ApiConn.getListOfOffers(new Date(), [])
                Alert.alert(
                  Config.i18n('alertCloseSuccessTitle'),
                  Config.i18n('alertCloseSuccessText')
                )
              })
              .catch(error => {
                this.setState({refreshing: false})
                Config.log(1, 'AllOffers: closeAllOffers: ERROR:', error)
              })
          }
        }
      ]
    )
  }

  renderUnderHeader() {
    Config.log(3, 'AllOffers: renderUnderHeader.')

    // Create the date String to display in the header area.
    const thisDate = this.state.currentDate
    // const dateString = Config.i18nDate(thisDate.getMonth(), thisDate.getDate(), thisDate.getFullYear());
    const dateString = Config.i18n('dateFormat', [
      Config.i18nArray('monthNames')[thisDate.getMonth()],
      thisDate.getDate().toString(),
      thisDate.getFullYear().toString()
    ])

    // Create an array of <TouchableOpacity> items for each of the filter items.
    let allStatesItems = Config.i18nItemStates()
    const allItems = this.state.showingItems.map((val, i) => (
      <FilterButton
        key={i}
        value={allStatesItems[this.offerFilters[i]]}
        enabled={val}
        onPress={() => {
          const showingItems = [...this.state.showingItems] as [
            boolean,
            boolean,
            boolean
          ]
          showingItems[i] = !this.state.showingItems[i]
          this.setState({showingItems})
        }}
        custStyle={{width: fullWidth / 3.2}}
      />
    ))

    return (
      <View style={Styles.view.filterWrapper}>
        <View style={Styles.view.headerSeparator} />
        <View style={styles.dateWrapper}>
          <TouchableOpacity
            style={styles.dateWrapper}
            disabled
            // onPress={() => {
            //   this.setState({showDatePicker: true})
            // }}
          >
            <DGText style={styles.dateText}>{dateString}</DGText>
            {/* <DGText style={styles.dateTextEditIcon}>{'\uf0d7'}</DGText> */}
          </TouchableOpacity>
          {/* <DateTimePickerIntl
            isVisible={this.state.showDatePicker}
            onConfirm={newDate => {
              this.setState(
                {showDatePicker: false, currentDate: newDate},
                this.refreshList
              ) // Set the new date.

              // moved refreshList as a callback of this.setState above in order to make sure that you refresh
              // the list after the state is updated.
              // this.refreshList();  // Then get all the data again from the API.
            }}
            onCancel={() => {
              this.setState({showDatePicker: false})
            }}
            mode={'date'}
            is24Hour={false}
            date={this.state.currentDate}
            // maximumDate={this.state.currentDate} // Can't comeback to today's date after you pick a past date.
            maximumDate={new Date()}
          /> */}
        </View>
        <View style={Styles.view.filterToggleWrapper}>{allItems}</View>
      </View>
    )
  }

  renderList(inKey: ViewableOfferStates) {
    let reminderToOffer = null
    const currentDateStr = Config.getStandardDate(this.state.currentDate)
    const nowDate = Config.getStandardDate(new Date())
    const listArr = Config.getAllOfferItems(inKey)
    Config.log(
      5,
      'AllOffers: renderList: inKey:',
      inKey,
      'currendDate:',
      currentDateStr,
      'listArr.length: ',
      Config.getAllOfferItems(inKey).length
    )

    if (inKey === 'U' && currentDateStr === nowDate && listArr.length === 0) {
      reminderToOffer = (
        <TouchableOpacity
          key={inKey}
          style={styles.reminderWrapper}
          onPress={() => {
            this.props.navigation.navigate('AllTemplates')
          }}>
          <DGText style={styles.reminderText}>
            {Config.i18n('offersNoUnsoldToday')}
          </DGText>
        </TouchableOpacity>
      )
    }

    return (
      <View style={Styles.view.outerListWrapper} key={inKey}>
        <View
          style={[
            Styles.view.itemsListTitleWrapper,
            styles.itemsListTitleWrapper
          ]}>
          <DGText style={Styles.text.itemsListTitle}>
            {Config.i18nItemStates()[inKey]}
          </DGText>
        </View>
        <View style={Styles.view.itemsListWrapper}>
          {reminderToOffer}
          <FlatList
            style={[Styles.view.itemsList, Styles.view.dropShadow]}
            data={listArr}
            renderItem={item => this.renderListItem(item)}
            keyExtractor={(item, index) => toStr(index)}
            extraData={this.state.refreshing} // Have the FlatList watch this for refresh.
            ItemSeparatorComponent={({highlighted}) => (
              <View
                style={[Styles.view.separator, highlighted && {marginLeft: 0}]}
              />
            )}
          />
        </View>
      </View>
    )
  }

  renderListItem(thisItem: {item: OfferItem}) {
    Config.log(3, 'AllOffers: renderListItem: thisItem:', thisItem)

    // Set the color of the left band on the item.
    let itemStateStyle = styles.itemLeftMarginPickedup
    let itemRightIcon = thisItem.item.offer_qty
    // let itemRightIconStyle = { fontFamily: Styles.fonts.mainFontBold, fontSize: 18, color: Styles.colors.textBlue, };
    // let itemRightIcon = '\uf571';
    // let itemRightIconStyle = null;
    let itemRightHandler = () => this.openDetail(thisItem.item)
    let itemQtyOverlay = null

    if (
      thisItem.item.offer_state === 'S' ||
      thisItem.item.offer_state === 'R'
    ) {
      itemStateStyle = styles.itemLeftMarginSold
      itemQtyOverlay = styles.itemPicOverlaySold
    } else if (thisItem.item.offer_state === 'U') {
      itemStateStyle = styles.itemLeftMarginUnsold
      itemQtyOverlay = styles.itemPicOverlayUnsold
      itemRightHandler = () => this.openOfferNumModal(thisItem.item)
    }

    const unitText = Config.i18nUnit(thisItem.item.unit || '')
    const currencySymbol = getCurrencySymbol()

    const getSchedule = () => {
      const isToday = isDateToday(this.state.currentDate)
      if (isToday) {
        return displayScheduledTime(
          (Config.profile as StoreProfile).pickupSchedule(thisItem.item),
          Config
        )
      }
      return (
        thisItem.item.pickup_start_time.display() +
        Config.i18n('timeIntervalSeparator') +
        thisItem.item.pickup_end_time.display()
      )
    }

    return (
      <View style={Styles.view.itemOuterView}>
        <View style={[Styles.view.itemSideMargin, itemStateStyle]} />
        <View style={[Styles.view.itemInnerView, styles.itemInnerView]}>
          <TouchableOpacity
            style={Styles.view.itemTextLeft}
            onPress={itemRightHandler}>
            {/* <Image style={Styles.image.itemPic} source={require(Config.getImage(thisItem.item.img_path))} /> */}
            <View style={styles.itemPicWrapper}>
              <Image
                style={Styles.image.itemPic}
                source={
                  thisItem.item.image_path
                    ? {uri: Config.apiUrl + thisItem.item.image_path}
                    : Config.images.noFoodPic
                }
              />
              <View style={[styles.itemPicOverlay, itemQtyOverlay]}>
                <DGText style={styles.itemPicQty}>{itemRightIcon}</DGText>
              </View>
            </View>
            <View style={Styles.view.itemTextWrapper}>
              <DGText style={[styles.itemTextTitle]} numberOfLines={1}>
                {thisItem.item.product_name}
                {unitText}
              </DGText>
              {this.isDonor && (
                <DGText style={styles.itemTextAvailableTimesText}>
                  {Config.i18n('whatsappTheUserText')}
                </DGText>
              )}
              {!this.isDonor && (
                <>
                  <View style={styles.itemTextPrices}>
                    <DGText style={styles.itemTextOriginalPrice}>
                      {Config.i18n('currencyFormat', [
                        currencySymbol,
                        toStr(thisItem.item.original_price)
                      ])}
                    </DGText>
                    <DGText style={styles.itemTextSalePrice}>
                      {Config.i18n('currencyFormat', [
                        currencySymbol,
                        toStr(thisItem.item.sale_price)
                      ])}
                    </DGText>
                    <DGText style={styles.itemTextDiscount}>
                      ({thisItem.item.discount}%)
                    </DGText>
                  </View>
                  <View style={styles.itemTextAvailableTimesWrapper}>
                    <DGText style={styles.itemTextAvailableTimesText}>
                      {getSchedule()}
                    </DGText>
                  </View>
                </>
              )}
            </View>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.itemTextRight} onPress={itemRightHandler}>
                        <DGText style={[Styles.text.itemTextRightIcon, itemRightIconStyle]}>{itemRightIcon}</DGText>
                    </TouchableOpacity> */}
        </View>
        {/* <View style={Styles.view.itemSideMargin}></View> */}
      </View>
    )
  }

  render() {
    let numItemsModal = null
    if (this.state.numModalVisible && this.modalItem) {
      const trKey =
        Config.profile && Config.profile.store_type === 'SHAR'
          ? 'modalEditTotalQtySharer'
          : 'modalEditTotalQty'
      numItemsModal = ( // Don't render if not needed, else we have to rerender when we have an item.
        <NumberModal
          visible={this.state.numModalVisible}
          close={() => this.closeOfferNumModal()}
          submit={this.submitOfferNum}
          item={this.modalItem}
          text={Config.i18n(trKey, [
            this.modalItem ? this.modalItem.product_name : 'items'
          ])}
        />
      )
    }

    return (
      <View style={Styles.view.mainContainer}>
        <Header
          left="drawer"
          title={Config.i18n('drawerItemOffersTabs')}
          addUnderHeader={this.renderUnderHeader()}
        />
        {this.isDonor && <Covid19SafetyLink currentLocale={Config.lang} />}
        <ScrollView
          contentContainerStyle={{flexGrow: 1, width: fullWidth}}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.refreshList}
            />
          }>
          <View style={Styles.view.mainBody}>
            {this.offerFilter().map(val => this.renderList(val))}
          </View>
        </ScrollView>
        {numItemsModal}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  dateWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingTop: 5
  },
  dateText: {
    fontSize: 20,
    color: Styles.colors.headerText
  },
  dateTextEditIcon: {
    marginHorizontal: 10,
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    color: Styles.colors.headerText
  },
  itemInnerView: {
    paddingHorizontal: 0,
    paddingLeft: 10
  },
  itemText: {
    fontWeight: 'bold'
  },
  itemTextRight: {
    paddingLeft: 10,
    justifyContent: 'center',
    height: '100%'
  },
  itemLeftMarginSold: {backgroundColor: Styles.colors.brightRed},
  itemLeftMarginUnsold: {backgroundColor: Styles.colors.darkBlue1},
  itemLeftMarginPickedup: {backgroundColor: Styles.colors.disabledGrey},
  itemPicWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  itemPicOverlay: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
    borderRadius: 20,
    top: 10,
    left: 30,
    backgroundColor: Styles.colors.greyOverlay
  },
  itemPicOverlaySold: {
    backgroundColor: Styles.colors.redOverlay
  },
  itemPicOverlayUnsold: {
    backgroundColor: Styles.colors.blueOverlay
  },
  itemPicQty: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 20,
    color: Styles.colors.textWhite
  },
  itemTextTitle: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  itemTextPrices: {
    flexDirection: 'row'
  },
  itemTextOriginalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textDecorationColor: 'red'
  },
  itemTextSalePrice: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 14,
    marginHorizontal: 10,
    color: Styles.colors.textBlue
  },
  itemTextDiscount: {
    fontSize: 14
  },
  itemTextAvailableTimesWrapper: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  itemTextAvailableTimesTextWrapper: {},
  itemTextAvailableTimesIcon: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: 14,
    marginRight: 5
  },
  itemTextAvailableTimesText: {
    fontSize: 12
  },
  itemTextSellByDateText: {
    fontSize: 14
  },
  itemTextAddOffer: {},
  reminderWrapper: {
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: Styles.colors.disabledGrey,
    borderRadius: 10
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  },
  itemsListTitleWrapper: {
    borderTopWidth: 5,
    borderTopColor: Styles.colors.separatorGrey
  }
})
