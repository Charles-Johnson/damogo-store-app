import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Dimensions,
  Text,
  Image,
  Alert,
  Linking,
  Platform,
  FlatList
} from 'react-native'

import Styles from '../config/Styles'
import Config from '../config/Config'
import Header from '../components/Header'
import LoadingPopup from '../components/LoadingPopup'

import ApiConn from '../services/ApiConn'
import {OfferItem} from '../damogo-models/OfferItem'
import {Unit} from '../config/Lang'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {getCurrencySymbol} from '../utils/getCurrencySymbol'
import {toStr} from '../utils/stringUtils'
import {OfferState} from '../damogo-models/Offer'
import {TimeOfDay} from '../damogo-models/utils'
import {trackEvent} from 'appcenter-analytics'
import FBCollage from 'react-native-fb-collage'
import {displayScheduledTime} from '../damogo-models/Store'
import {StoreProfile} from '../damogo-models/StoreProfile'

import {RouteProp} from '@react-navigation/native'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'OfferDetail'>
  route: RouteProp<MainStackParamList, 'OfferDetail'>
}

type State = {
  refreshing: boolean
  refreshToggle?: boolean
}

export const totalSalePrice = (items: OfferItem[]) =>
  items.reduce((acc, {total_price}) => acc + total_price, 0)

export const totalOriginalPrice = (items: OfferItem[]) =>
  items.reduce(
    (acc, {offer_qty, original_price}) => acc + offer_qty * original_price,
    0
  )

export const displayDiscount = (
  sale_price: number,
  original_price: number
): string =>
  (original_price ? Math.round((1 - sale_price / original_price) * 100) : 100) +
  '%'

export const displayPickupTime = (store: StoreProfile, items: OfferItem[]) => {
  if (items[0].offer_state === 'U' || !store.last_order_time) {
    return (
      items[0].pickup_start_time.display() +
      Config.i18n('timeIntervalSeparator') +
      items[0].pickup_end_time.display()
    )
  } else {
    const schedule = store.pickupSchedule({
      startTime: items.reduce(
        (min, {pickup_start_time}) =>
          pickup_start_time.greaterThan(min) ? min : pickup_start_time,
        TimeOfDay.endOfDay(trackEvent)
      ),
      endTime: items.reduce(
        (max, {pickup_end_time}) =>
          pickup_end_time.greaterThan(max) ? pickup_end_time : max,
        TimeOfDay.startOfDay(trackEvent)
      )
    })
    return displayScheduledTime(
      schedule,
      Config,
      store.last_order_time,
      items[0].order_created_datetime
        ? new Date(items[0].order_created_datetime.replace(' ', 'T') + '+09:00') // Database's timezone is Seoul
        : undefined
    )
  }
}
// Display component for choosing a number.
export default class OfferDetail extends React.Component<Props, State> {
  isDonor: boolean
  receipt_code: string
  phone: string
  offer_state: OfferState
  total_sale_price: number
  total_original_price: number
  sold_datetime: string | null
  pickedup_datetime: string | null
  name: string | null
  constructor(props: Props) {
    // Config.log(3, "EditTemplate: constructor.");
    super(props)
    this.state = {
      refreshing: false // For spinner while saving template.
    }
    this.isDonor = props.route.params.profile.store_type === 'SHAR'
    const {
      phone,
      receipt_code,
      offer_state,
      sold_datetime,
      pickedup_datetime,
      name
    } = this.offerItems()[0]
    this.receipt_code = receipt_code
    this.phone = phone
    this.offer_state = offer_state
    this.total_sale_price = totalSalePrice(this.offerItems())
    this.total_original_price = totalOriginalPrice(this.offerItems())
    this.sold_datetime = sold_datetime
    this.pickedup_datetime = pickedup_datetime
    this.name = name
  }

  offerItems = () => this.props.route.params.items

  markPickedUp = () => {
    const {refreshList} = this.props.route.params
    Config.log(3, 'OfferDetail: markPickedUp.')

    Alert.alert(
      Config.i18n('offerDetailsMarkPickedupTitle'),
      Config.i18n('offerDetailsMarkPickedupText'),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            Config.log(5, 'OfferDetail: markPickedUp: Alert cancelled.')
            // resolve();
          },
          style: 'cancel'
        },
        {
          text: Config.i18n('alertSubmit'),
          onPress: () => {
            Config.log(
              5,
              'OfferDetail: markPickedUp: marking: this.receipt_code:',
              this.receipt_code
            )

            this.setState({refreshing: true})
            ApiConn.pickupOrderByReceiptCode(this.receipt_code)
              .then(items => {
                Config.log(5, 'OfferDetail: markPickedUp: SUCCESS.')

                this.setState({refreshing: false})
                refreshList && refreshList()
                this.props.navigation.replace('OfferDetail', {
                  items,
                  profile: this.props.route.params.profile
                }) // load this screen with new props
              })
              .catch(error => {
                this.setState({refreshing: false})
                Config.log(1, 'OfferDetail: markPickedUp: ERROR:', error)
              })
          }
        }
      ]
    )
  }

  cancelSale = () => {
    Config.log(3, 'OfferDetail: cancelSale.')

    Alert.alert(
      Config.i18n('offerDetailCancelTitle'),
      Config.i18n('offerDetailCancelText'),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            Config.log(5, 'OfferDetail: cancelSale: Alert cancelled.')
            // resolve();
          },
          style: 'cancel'
        },
        {
          text: Config.i18n('alertSubmit'),
          onPress: () => {
            Config.log(
              5,
              'OfferDetail: cancelSale: cancelling sale: this.receipt_code:',
              this.receipt_code
            )

            this.setState({refreshing: true})
            ApiConn.cancelOrderByReceiptCode(this.receipt_code)
              .then(() => {
                Config.log(5, 'OfferDetail: cancelSale: SUCCESS.')
                ApiConn.getListOfOffers(new Date(), []) // Force new list of templates!

                this.setState({refreshing: false})

                this.props.navigation.goBack() // Go back to the template list!
              })
              .catch(error => {
                this.setState({refreshing: false})
                Config.log(1, 'OfferDetail: cancelSale: ERROR:', error)
              })
          }
        }
      ]
    )
  }

  callPhone = () => {
    let phone = this.phone
    const preUrl = this.isDonor
      ? 'https://wa.me/'
      : Platform.OS === 'android'
      ? 'tel:'
      : 'telprompt:'

    Linking.canOpenURL(preUrl + phone.replace(/\D+/g, ''))
      .then(supported => {
        if (!supported) {
          Config.log(
            1,
            'OfferDetail: callPhone: Can not handle calling phone number!'
          )
        } else {
          return Linking.openURL(preUrl + phone.replace(/\D+/g, ''))
        }
      })
      .catch(error => {
        Config.log(1, 'OfferDetail: callPhone: ERROR:', error)
      })
  }
  smsPhone = () => {
    let phone = this.phone.replace(/\D+/g, '')
    const url = `sms:${phone}${Platform.OS === 'ios' ? '&' : '?'}body=${''}`

    Linking.canOpenURL(url)
      .then(supported => {
        if (!supported) {
          Config.log(
            5,
            'OfferDetail: smsPhone: Can not handle messaging phone number!'
          )
        } else {
          return Linking.openURL(url)
        }
      })
      .catch(error => {
        Config.log(5, 'OfferDetail: smsPhone: ERROR:', error)
      })
  }

  renderDate = (dateTimeString: string) => {
    const dateObj = new Date(dateTimeString.replace(' ', 'T') + 'Z')
    return Config.getStandardDate(dateObj)
  }

  render() {
    Config.log(3, 'OfferDetail: render.')
    // Config.log(5, "OfferDetail: render: this:", this);

    let customer_section = null
    let button_section = null

    if (this.offer_state !== 'U') {
      customer_section = (
        <View style={styles.itemSectionWrapper}>
          <View>
            <Text style={styles.sectionTitleText}>
              {Config.i18n('offerDetailCustomer')}:
            </Text>
          </View>
          <View style={styles.itemSectionTwoWide}>
            <Text style={styles.itemBoldText}>{this.name}</Text>
            <TouchableOpacity
              style={styles.itemCustomerPhoneWrapper}
              onPress={this.callPhone}>
              <Text
                style={[
                  styles.itemBoldText,
                  styles.itemIconText,
                  styles.itemLinkText
                ]}>
                {this.isDonor ? (
                  <Image
                    source={Config.images.whatsappIcon}
                    style={styles.whatsappIcon}
                  />
                ) : (
                  '\uf098'
                )}
              </Text>
              <Text style={[styles.itemBoldText, styles.itemLinkText]}>
                {' '}
                {this.phone}
              </Text>
            </TouchableOpacity>
            {this.isDonor && (
              <TouchableOpacity
                onPress={this.smsPhone}
                style={[styles.itemCustomerPhoneWrapper, {marginTop: 3}]}>
                <Text
                  style={[
                    styles.itemBoldText,
                    styles.itemIconText,
                    styles.itemLinkText
                  ]}>
                  <Image
                    source={Config.images.smsIcon}
                    style={[styles.whatsappIcon]}
                  />
                </Text>
                <Text style={[styles.itemBoldText, styles.itemLinkText]}>
                  {' '}
                  {this.phone}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )

      if (this.offer_state === 'S' || this.offer_state === 'R') {
        button_section = (
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={styles.markPickedUpButton}
              onPress={this.markPickedUp}>
              <Text style={styles.markPickedUpText}>
                {Config.i18n('offerDetailPickedUpButton')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelSaleButton}
              onPress={this.cancelSale}>
              <Text style={styles.cancelSaleText}>
                {Config.i18n('offerDetailCancelButton')}
              </Text>
            </TouchableOpacity>
          </View>
        )
      }
    }

    let loadingIcon = null
    if (this.state.refreshing) {
      loadingIcon = <LoadingPopup />
    }

    // Need to use Dimensions for the ScrollView crappiness.
    const fullWidth = Dimensions.get('window').width //full width
    const currencySymbol = getCurrencySymbol()
    const information: ({title: string; value: string})[] = [
      ...(this.sold_datetime
        ? [
            {
              title:
                this.offer_state === 'R'
                  ? Config.i18n('offerDetailReserved')
                  : Config.i18n('offerDetailSold'),
              value: this.renderDate(this.sold_datetime)
            }
          ]
        : []),
      ...(this.pickedup_datetime
        ? [
            {
              title: Config.i18n('offerDetailPickedUp'),
              value: this.renderDate(this.pickedup_datetime)
            }
          ]
        : this.isDonor
        ? []
        : [
            {
              title: Config.i18n('offerDetailPickUp'),
              //@ts-ignore
              value: displayPickupTime(Config.profile, this.offerItems())
            }
          ])
    ]
    return (
      <View style={Styles.view.mainContainer}>
        <Header
          style={styles.headerText}
          mainContentStyles={{height: scaledSize(50, {maxDiff: 5})}}
          left="back"
          title={`${Config.i18n('receiptCode')}: ${this.receipt_code}`}
        />
        <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
          <View style={styles.itemImageWrapper}>
            <FBCollage
              height={scaledSize(150, {minSize: 140, maxSize: 160})}
              images={this.offerItems().map(
                ({image_path}: {image_path: string}) =>
                  image_path
                    ? Config.apiUrl + image_path
                    : Config.images.noFoodPic
              )}
            />
          </View>
          <View style={styles.itemInfoWrapper}>
            <View style={styles.itemSectionWrapper}>
              <View style={[styles.itemSectionOneWide, {flex: 1.7}]}>
                {!this.isDonor && (
                  <>
                    <Text style={styles.sectionTitleText}>
                      {Config.i18n('offerQtyAndPrice')}:
                    </Text>
                    <View style={styles.itemPriceWrapper}>
                      <Text style={styles.itemsSmallText}>
                        {Config.i18n('editTemplatesOriginalPlaceholder')}:{' '}
                      </Text>
                      <Text
                        style={[
                          styles.itemStandardText,
                          styles.itemPriceOriginalStrike
                        ]}>
                        {Config.i18n('currencyFormat', [
                          currencySymbol,
                          toStr(this.total_original_price)
                        ])}
                      </Text>
                    </View>
                    <View style={styles.itemPriceWrapper}>
                      <Text style={styles.itemsSmallText}>
                        {Config.i18n('editTemplatesSalePlaceholder')}:{' '}
                      </Text>
                      <Text style={styles.itemStandardText}>
                        {Config.i18n('currencyFormat', [
                          currencySymbol,
                          toStr(this.total_sale_price)
                        ])}
                      </Text>
                    </View>
                    <View style={styles.itemPriceWrapper}>
                      <Text style={styles.itemsSmallText}>
                        {Config.i18n('editTemplatesDiscountPlaceholder')}:{' '}
                      </Text>
                      <Text style={styles.itemStandardText}>
                        {displayDiscount(
                          this.total_sale_price,
                          this.total_original_price
                        )}
                      </Text>
                    </View>
                  </>
                )}
              </View>
              <View
                style={[
                  styles.itemSectionOneWide,
                  styles.itemPriceRight,
                  this.isDonor && {paddingVertical: scaledSize(12)}
                ]}>
                <Text style={styles.itemSaleText}>
                  {this.offer_state === 'R'
                    ? Config.i18n('offerDetailSaleReserved')
                    : Config.i18n('offerDetailSale')}
                </Text>
                {!this.isDonor && (
                  <Text style={styles.itemPriceSale}>
                    {Config.i18n('currencyFormat', [
                      currencySymbol,
                      toStr(this.total_sale_price)
                    ])}
                  </Text>
                )}
              </View>
            </View>
            <ProductInformation items={this.offerItems()} />
            {information.map(info => (
              <GeneralInformation key={info.title} {...info} />
            ))}
            {customer_section}
            {button_section}
          </View>
          {/* </View> */}
        </ScrollView>
        {loadingIcon}
      </View>
    )
  }
}

const GeneralInformation = (props: {title: string; value: string}) => (
  <View style={styles.itemSectionWrapper}>
    <View style={styles.itemSectionTitleWrapper}>
      <Text style={styles.sectionTitleText}>{props.title}:</Text>
    </View>
    <Text style={styles.itemStandardText}>{props.value}</Text>
  </View>
)

const ProductInformation = (props: {items: OfferItem[]}) => {
  const currencySymbol = getCurrencySymbol()
  return (
    <FlatList
      ListHeaderComponent={() => (
        <View style={styles.productInfoRowWrapper}>
          <View style={styles.productInfoColumn}>
            <Text style={styles.productInfoColumnTitleText}>
              {Config.i18n('editTemplatesNamePlaceholder')}
            </Text>
          </View>
          <View style={styles.productInfoColumn}>
            <Text style={styles.productInfoColumnTitleText}>
              {Config.i18n('quantity')}
            </Text>
          </View>
          <View style={styles.productInfoColumn}>
            <Text style={styles.productInfoColumnTitleText}>
              {Config.i18n('editTemplatesSalePlaceholder')}
            </Text>
          </View>
        </View>
      )}
      data={props.items}
      renderItem={({item}) => (
        <View style={styles.productInfoRowWrapper}>
          <View style={styles.productInfoColumn}>
            <Text key={item.product_id} style={styles.productInfoText}>
              {item.product_name}
            </Text>
          </View>
          <View style={styles.productInfoColumn}>
            <Text key={item.product_id} style={styles.productInfoText}>
              {`${item.offer_qty}` +
                (item.unit
                  ? ` ${Config.i18nUnitOptions()[item.unit as Unit] ||
                      item.unit}`
                  : '')}
            </Text>
          </View>
          <View style={styles.productInfoColumn}>
            <Text
              key={item.product_id}
              style={styles.productInfoText}>{`${Config.i18n('currencyFormat', [
              currencySymbol,
              toStr(item.total_price)
            ])}`}</Text>
          </View>
        </View>
      )}
      style={styles.productInfoWrapper}
    />
  )
}

const styles = StyleSheet.create({
  headerText: {},
  mainBody: {},
  // itemTitleWrapper: {
  //     width: '100%',
  //     alignItems: 'center',
  //     padding: 10,
  //     // borderWidth: 1, borderColor: 'blue',
  // },
  // itemTitleText: {
  //     fontFamily: Styles.fonts.mainFontBold,
  //     fontSize: 24,
  //     color: Styles.colors.textBlue,
  // },
  // itemTitleSubText: {
  //     fontFamily: Styles.fonts.mainFontRegular,
  //     fontSize: 20,
  //     color: Styles.colors.textBlue,
  // },
  itemImageWrapper: {
    width: '100%'
    // marginVertical: 5,
    // borderWidth: 1, borderColor: 'green',
  },
  itemImage: {
    height: scaledSize(150, {minSize: 140, maxSize: 160}),
    width: '100%'
  },
  itemInfoWrapper: {
    width: '100%',
    paddingHorizontal: scaledSize(20),
    paddingVertical: 10
  },
  itemSectionWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginVertical: 5
    // borderWidth: 1, borderColor: 'green',
  },
  itemSectionTitleWrapper: {
    flex: 1
  },
  sectionTitleText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(18)
  },
  itemSectionOneWide: {
    flex: 1
  },
  itemSectionTwoWide: {
    flex: 2,
    alignItems: 'flex-end'
  },
  itemPriceWrapper: {
    flexDirection: 'row'
  },
  itemPriceOriginalStrike: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textDecorationColor: 'red'
  },
  itemPriceRight: {
    backgroundColor: Styles.colors.brightRed,
    alignItems: 'flex-end',
    paddingHorizontal: scaledSize(10),
    paddingVertical: scaledSize(5),
    borderRadius: 10,
    flex: 1,
    marginLeft: scaledSize(10)
  },
  lowerBodyQtyAndPrice: {
    marginVertical: 10,
    fontSize: scaledSize(20),
    textAlign: 'center'
  },
  itemsSmallText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {minSize: 12}),
    flex: 1
  },
  itemStandardText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {minSize: 12})
  },
  itemBoldText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(16, {minSize: 12})
  },
  itemLinkText: {
    color: Styles.colors.textBlue
  },
  itemIconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: scaledSize(20)
  },
  itemSaleText: {
    fontSize: scaledSize(18),
    color: Styles.colors.textWhite
  },
  itemPriceSale: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20, {maxDiff: 4}),
    color: Styles.colors.textWhite
  },
  itemCustomerPhoneWrapper: {
    flexDirection: 'row'
  },
  buttonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10
  },
  markPickedUpButton: {
    marginTop: 10,
    width: scaledSize(250),
    height: scaledSize(40),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.buttonBackground
  },
  markPickedUpText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20),
    color: Styles.colors.buttonTextColor
  },
  cancelSaleButton: {
    marginTop: 15,
    width: scaledSize(200),
    height: scaledSize(40),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.backgroundWhite,
    borderWidth: 1,
    borderColor: Styles.colors.backgroundBlue
  },
  cancelSaleText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20),
    color: Styles.colors.textBlue
  },
  whatsappIcon: {
    width: 17,
    height: 17,
    transform: [{translateY: 5}]
  },
  productInfoColumn: {flex: 1, flexDirection: 'column'},
  productInfoText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {minSize: 12}),
    textAlign: 'center'
  },
  productInfoColumnTitleText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(18),
    textAlign: 'center',
    height: '10%',
    flex: 1
  },
  productInfoRowWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginVertical: 5
  },
  productInfoWrapper: {
    borderRadius: 5,
    backgroundColor: Styles.colors.backgroundWhite,
    borderWidth: 1,
    borderColor: Styles.colors.backgroundBlue
  }
})
