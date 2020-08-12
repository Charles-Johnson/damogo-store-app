import React from 'react'
import {
  StyleSheet,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  Alert
} from 'react-native'

import Header from '../components/Header'
import NumberModal from '../components/NumberModal'
import LoadingPopup from '../components/LoadingPopup'

import Config from '../config/Config'
import Styles from '../config/Styles'
import ApiConn from '../services/ApiConn'
import DGText from '../damogo-ui/DGText'
import {Template, ProductType} from '../damogo-models/Template'
import {getCurrencySymbol} from '../utils/getCurrencySymbol'
import Covid19SafetyLink from '../damogo-ui/Covid19SafetyLink'
import {CompositeNavigationProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList} from 'src/navigation'
import {MainStackParamList} from 'src/navigation/RootNavgation'
import {StackNavigationProp} from '@react-navigation/stack'

export type AllTemplatesNav = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoTabNavParamList, 'AllTemplates'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: AllTemplatesNav
}

type State = {
  refreshToggle: boolean
  refreshing: boolean
  showLoading: boolean
  numModalVisible: boolean
  successModalVisible: boolean
  viewingPortions: boolean
}

export default (props: Props) => {
  return <AllTemplates {...props} />
}

class AllTemplates extends React.Component<Props, State> {
  numModalItem: null | Template
  isDonor: boolean
  constructor(props: Props) {
    super(props)
    this.state = {
      refreshToggle: true, // For tracking when to refresh the FlatList.
      refreshing: false, // For refreshing on pull-down of ScrollView.
      showLoading: false,
      numModalVisible: false,
      successModalVisible: false,
      viewingPortions: true
    }

    // this.currentOffset = 0;  // For lazy-loading.  REMOVED. Filtering/pagination is not compatible with lazy loading.
    this.numModalItem = null
    this.isDonor = !!(Config.profile && Config.profile.store_type === 'SHAR')
  }

  componentDidMount() {
    Config.log(3, 'AllTemplates: componentDidMount.')

    // Listen for any changes in the templates list.
    Config.addTemplatesUpdatedListener(this.templatesUpdatedHandler) // Can't use an anonymous arrow function here, since we need the reference to remove, later.

    this.refreshList()
  }

  componentWillUnmount() {
    Config.log(3, 'AllTemplates: componentWillUnmount.')
    Config.removeTemplatesUpdatedListener(this.templatesUpdatedHandler) // Should be the same function and reference as when it was added, prior.
  }

  templatesUpdatedHandler = () => {
    // Have to bind here, since the function reference has to be the same when adding and removing.
    Config.log(
      3,
      'AllTemplates: templatesUpdatedHandler: handler: List updated.'
    )

    // this.currentOffset = Config.allPortions.length + Config.allSingles.length;

    this.setState({refreshToggle: !this.state.refreshToggle, refreshing: false}) // Stop the spinner! Refresh page with results!
  }

  refreshList() {
    Config.log(3, 'AllTemplates: refreshList.')

    this.setState({refreshing: true}) // Start the spinner!
    // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!
    ApiConn.getListOfTemplates() // Get new list of uploads from the API server!
  }

  editTemplate(inItem: {product_type: ProductType} | Template) {
    Config.log(3, 'AllTemplates: editTemplate: inItem:', inItem)

    // Go to the EditTemplate page, passing the item to display.
    this.props.navigation.navigate('EditTemplate', {templateItem: inItem})
  }

  addOffer(inItem: Template) {
    Config.log(3, 'AllTemplates: addOffer: inItem:', inItem)

    // Alert.alert("Add Offer", "Are you sure you want to add an offer?");
    this.numModalItem = inItem
    this.setState({numModalVisible: true})
  }

  submitOffer = (
    inItem: Template & {sell_by_date?: string; offer_qty?: number},
    inNewNum: number
  ) => {
    if (Config.profile && Config.profile.store_type === 'SHAR') {
      const date = new Date()
      var dateAfterOneMonth = new Date(date.setMonth(date.getMonth() + 1))
      inItem.sell_by_date = dateAfterOneMonth.toISOString()
    }
    Config.log(
      3,
      'AllTemplates: submitOffer: inItem:',
      inItem,
      'inNewNum:',
      inNewNum
    )
    Config.log(
      3,
      'AllTemplates: submitOffer: Config.convertISO8601ToSQLDate:',
      Config.convertISO8601ToSQLDate(inItem.sell_by_date)
    )
    // this.closeNumModal();

    if (inNewNum > 0) {
      Alert.alert(
        Config.i18n('alertAddOfferTitle'),
        Config.i18n('alertAddOfferText', [
          inNewNum.toString(),
          inItem.product_name
        ]),
        [
          {
            text: Config.i18n('alertCancel'),
            onPress: () => {
              Config.log(5, 'AllTemplates: deletePressed: Cancelled.')
              // this.closeNumModal();
            },
            style: 'cancel'
          },
          {
            text: Config.i18n('alertSubmit'),
            onPress: () => {
              this.setState({showLoading: true, numModalVisible: false})

              // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
              // Config.convertISO8601ToSQLDate does the work.
              ApiConn.addOffers(
                inItem.product_id,
                inNewNum,
                Config.convertISO8601ToSQLDate(inItem.sell_by_date),
                inItem.pickup_start_time.toSQLTimeString(),
                inItem.pickup_end_time.toSQLTimeString()
              )
                .then(() => {
                  Config.log(5, 'AllTemplates: submitOffer: SUCCESS.')
                  // Alert.alert(Config.i18n("alertAddSuccessTitle"), Config.i18n("alertAddSuccessText"));

                  inItem.offer_qty = inNewNum // Update the item for updating UI.
                  this.setState({
                    showLoading: false,
                    successModalVisible: true
                  })

                  setTimeout(() => {
                    this.setState({successModalVisible: false})
                  }, 2000)

                  // this.props.navigation.goBack();  // Go back to the template list!
                  ApiConn.getListOfOffers(new Date(), []) // Force new list of templates!
                })
                .catch(error => {
                  this.setState({refreshing: false})
                  Config.log(1, 'AllTemplates: submitOffer: ERROR:', error)
                })
            }
          }
        ]
      )
    } else {
      Alert.alert(
        Config.i18n('alertConfirmNoNewTitle'),
        Config.i18n('alertConfirmNoNewText')
      )
    }
  }

  closeNumModal() {
    Config.log(3, 'AllTemplates: closeNumModal.')
    this.setState({numModalVisible: false})
  }

  closeSuccessModal() {
    Config.log(3, 'AllTemplates: closeSuccessModal.')
    this.setState({successModalVisible: false})
  }

  renderUnderHeader() {
    Config.log(3, 'AllTemplates: renderUnderHeader.')

    return (
      <View style={Styles.view.filterWrapper}>
        <View style={Styles.view.headerSeparator} />
        <TouchableOpacity
          style={styles.addTemplateWrapper}
          onPress={() =>
            this.editTemplate({
              product_type: this.state.viewingPortions ? 'P' : 'S'
            })
          }>
          <DGText style={styles.addTemplateText}>
            {Config.i18n('allTemplatesNewTemplate')}
          </DGText>
          <DGText style={styles.addTemplateTextEditIcon}></DGText>
        </TouchableOpacity>
      </View>
    )
  }

  renderListItem(thisItem: {item: Template}) {
    Config.log(3, 'AllTemplates: renderListItem: thisItem:', thisItem)

    const unitText = Config.i18nUnit(thisItem.item.unit)

    const currencySymbol = getCurrencySymbol()

    return (
      <View style={Styles.view.itemOuterView}>
        <View style={Styles.view.itemSideMargin} />
        <View style={Styles.view.itemInnerView}>
          <TouchableOpacity
            style={Styles.view.itemTextLeft}
            onPress={() => this.editTemplate(thisItem.item)}>
            <Image
              style={Styles.image.itemPic}
              source={
                thisItem.item.image_path
                  ? {uri: Config.apiUrl + thisItem.item.image_path}
                  : Config.images.noFoodPic
              }
            />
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
                        thisItem.item.original_price.toString()
                      ])}
                    </DGText>
                    <DGText style={styles.itemTextSalePrice}>
                      {Config.i18n('currencyFormat', [
                        currencySymbol,
                        thisItem.item.sale_price.toString()
                      ])}
                    </DGText>
                    <DGText style={styles.itemTextDiscount}>
                      ({thisItem.item.discount}%)
                    </DGText>
                  </View>
                  <View style={styles.itemTextAvailableTimesWrapper}>
                    <DGText style={styles.itemTextAvailableTimesIcon}>
                      {'\uf017'}
                    </DGText>
                    <View style={styles.itemTextAvailableTimesTextWrapper}>
                      <DGText style={styles.itemTextAvailableTimesText}>
                        {thisItem.item.pickup_start_time.display() +
                          Config.i18n('timeIntervalSeparator') +
                          thisItem.item.pickup_end_time.display()}
                      </DGText>
                    </View>
                  </View>
                </>
              )}
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.itemTextRight}
            onPress={() => this.addOffer(thisItem.item)}>
            <DGText style={Styles.text.itemTextRightIcon}>{'\uf067'}</DGText>
          </TouchableOpacity>
        </View>
        <View style={Styles.view.itemSideMargin} />
      </View>
    )
  }

  // renderLoadingFooter() {
  //     if (this.state.refreshing) {
  //         return (
  //             <View
  //                 style={{
  //                     paddingVertical: 20,
  //                     borderTopWidth: 1,
  //                     borderColor: "#CED0CE"
  //                 }}
  //             >
  //                 <ActivityIndicator animating size="large" />
  //             </View>
  //         )
  //     }
  //     else return null;
  // }

  render() {
    Config.log(3, 'AllTemplates: render.')

    let numItemsModal = null
    if (this.state.numModalVisible && this.numModalItem) {
      const trKey =
        Config.profile && Config.profile.store_type === 'SHAR'
          ? 'modalEditTotalQtySharer'
          : 'modalEditTotalQty'
      numItemsModal = ( // Don't render if not needed, else we have to rerender when we have an item.
        <NumberModal
          showSellByDate={
            Config.profile && Config.profile.store_type !== 'SHAR'
          }
          // showSellByDate={true}
          visible={this.state.numModalVisible}
          close={() => this.closeNumModal()}
          submit={this.submitOffer}
          item={this.numModalItem}
          // text={"How many " + ((this.numModalItem !== null) ? this.numModalItem.product_name : "items") + " offers to ADD? (1-99)"}
          text={Config.i18n(trKey, [
            this.numModalItem ? this.numModalItem.product_name : '?'
          ])}
        />
      )
    }

    let loadingIcon = null
    if (this.state.showLoading) {
      loadingIcon = <LoadingPopup />
    }

    let successModal = null
    if (this.state.successModalVisible) {
      successModal = (
        <Modal
          visible={this.state.successModalVisible}
          onRequestClose={() => this.closeSuccessModal()}
          animationType="fade"
          transparent={true}>
          <View style={styles.successModalWrapper}>
            <DGText style={styles.successModalText}>
              {Config.i18n('alertAddSuccessText')}
            </DGText>
          </View>
        </Modal>
      )
    }

    return (
      <View style={Styles.view.mainContainer}>
        <Header
          left="drawer"
          title={Config.i18n('allTemplatesTitle')}
          addUnderHeader={this.renderUnderHeader()}
        />
        {this.isDonor && <Covid19SafetyLink currentLocale={Config.lang} />}
        <View style={[Styles.view.mainBody, styles.mainBody]}>
          <View style={Styles.view.outerListWrapper}>
            <View style={Styles.view.itemsListWrapper}>
              <FlatList
                style={styles.flatList}
                data={
                  this.state.viewingPortions
                    ? Config.allPortions
                    : Config.allSingles
                }
                renderItem={item => this.renderListItem(item)}
                keyExtractor={(item, index) => index.toString()}
                extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
                onRefresh={() => {
                  this.refreshList()
                }}
                refreshing={this.state.refreshing}
                ItemSeparatorComponent={({highlighted}) => (
                  <View
                    style={[
                      Styles.view.separator,
                      highlighted && {marginLeft: 0}
                    ]}
                  />
                )}
              />
            </View>
          </View>
        </View>
        {numItemsModal}
        {successModal}
        {loadingIcon}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0
  },
  flatList: {},
  addTemplateWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 10
  },
  addTemplateText: {
    fontSize: 20,
    color: Styles.colors.textWhite
  },
  addTemplateTextEditIcon: {
    marginHorizontal: 10,
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    color: Styles.colors.textWhite
  },
  filterToggleButton: {
    width: 150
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
  itemTextRight: {
    justifyContent: 'center',
    paddingRight: 5
  },
  itemTextAddOffer: {},
  successModalWrapper: {
    flex: 1,
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Styles.colors.greyOverlay
  },
  successModalText: {
    backgroundColor: 'white',
    alignItems: 'center',
    width: 200,
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 10,
    fontSize: 18,
    textAlign: 'center'
  }
})
