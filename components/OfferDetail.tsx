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
  Platform
} from 'react-native'

import Styles from './common/Styles'
import Config from './common/Config'
import Header from './common/Header'
import LoadingPopup from './common/LoadingPopup'
import DGText from './common/DGTextStore'

import ApiConn from './services/ApiConn'
import {Navigation} from './Login'
import {OfferItem} from './damogo-models/OfferItem'
import {Unit} from './common/Lang'
import {scaledSize} from './damogo-ui/sizeUtils'
import {getCurrencySymbol} from './utils/getCurrencySymbol'

type Props = {
  navigation: Navigation<{
    item: OfferItem
  }>
}

type State = {
  refreshing: boolean
  refreshToggle?: boolean
}

// Display component for choosing a number.
export default class OfferDetail extends React.Component<Props, State> {
  isDonor: boolean
  constructor(props: Props) {
    // Config.log(3, "EditTemplate: constructor.");
    super(props)
    this.state = {
      refreshing: false // For spinner while saving template.
    }
    this.isDonor = !!(Config.profile && Config.profile.store_type === 'SHAR')
  }

  offerItem = () => this.props.navigation.state.params.item

  markPickedUp = () => {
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
              this.offerItem().receipt_code
            )

            this.setState({refreshing: true})
            ApiConn.pickupOrderByReceiptCode(this.offerItem().receipt_code)
              .then(() => {
                Config.log(5, 'OfferDetail: markPickedUp: SUCCESS.')
                ApiConn.getListOfOffers(new Date(), []) // Force new list of templates!

                this.setState({refreshing: false})

                this.props.navigation.goBack() // Go back to the template list!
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
              this.offerItem().receipt_code
            )

            this.setState({refreshing: true})
            ApiConn.cancelOrderByReceiptCode(this.offerItem().receipt_code)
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
    let phone = String(this.offerItem().phone)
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
    let phone = String(this.offerItem().phone).replace(/\D+/g, '')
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

  renderSellByDate = (dateTimeString: string) => {
    const dateObj = new Date(dateTimeString.replace(' ', 'T') + 'Z')
    const fullDateString = Config.getStandardDate(dateObj)

    return <Text style={styles.itemStandardText}>{fullDateString}</Text>
  }

  render() {
    Config.log(3, 'OfferDetail: render.')
    // Config.log(5, "OfferDetail: render: this:", this);

    let customer_section = null
    let status_section = null
    let button_section = null
    const {
      sale_price,
      offer_qty,
      total_price,
      name,
      phone,
      offer_state,
      sold_datetime,
      pickedup_datetime,
      unit,
      product_name,
      image_path,
      original_price,
      discount,
      offer_date,
      sell_by_date,
      pickup_end_time,
      pickup_start_time
    } = this.offerItem()
    let this_price = sale_price

    let orderQtyAndPrice = null

    const currencSymbol = getCurrencySymbol()

    if (offer_state !== 'U') {
      this_price = total_price
      orderQtyAndPrice = (
        <DGText style={styles.lowerBodyQtyAndPrice}>
          {Config.i18n('offerQtyAndPrice', [
            offer_qty.toString(),
            Config.i18n('currencyFormat', [
              currencSymbol,
              sale_price.toString()
            ]),
            Config.i18n('currencyFormat', [
              currencSymbol,
              total_price.toString()
            ])
          ])}
        </DGText>
      )

      customer_section = (
        <View style={styles.itemSectionWrapper}>
          <View>
            <Text style={styles.sectionTitleText}>
              {Config.i18n('offerDetailCustomer')}:
            </Text>
          </View>
          <View style={styles.itemSectionTwoWide}>
            <Text style={styles.itemBoldText}>{name}</Text>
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
                {phone}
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
                  {phone}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )

      status_section = (
        <View style={styles.statusWrapper}>
          <Text style={styles.itemStandardText}>
            {offer_state === 'R'
              ? Config.i18n('offerDetailReserved')
              : Config.i18n('offerDetailSold')}
            : {sold_datetime}
          </Text>
          <Text style={styles.itemStandardText}>
            {Config.i18n('offerDetailPickedUp')}: {pickedup_datetime}
          </Text>
        </View>
      )

      if (offer_state === 'S' || offer_state === 'R') {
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
    const unitText = Config.i18nUnit(unit as Unit)

    return (
      <View style={Styles.view.mainContainer}>
        <Header
          style={styles.headerText}
          mainContentStyles={{height: scaledSize(50, {maxDiff: 5})}}
          left="back"
          title={offer_qty + ' ' + product_name + unitText}
        />
        <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
          <View style={styles.itemImageWrapper}>
            <Image
              style={styles.itemImage}
              resizeMode="cover"
              source={
                image_path !== ''
                  ? {uri: Config.apiUrl + image_path}
                  : Config.images.noFoodPic
              }
            />
          </View>
          <View style={styles.itemInfoWrapper}>
            <View style={styles.itemSectionWrapper}>
              <View style={styles.itemSectionTitleWrapper}>
                {!this.isDonor && (
                  <Text style={styles.sectionTitleText}>
                    {Config.i18n('offerDetailPrices')}:
                  </Text>
                )}
              </View>
              <View style={[styles.itemSectionOneWide, {flex: 1.7}]}>
                {!this.isDonor && (
                  <>
                    <View style={styles.itemPriceOriginalWrapper}>
                      <Text style={styles.itemsSmallText}>
                        {Config.i18n('offerDetailOriginal')}:{' '}
                      </Text>
                      <Text
                        style={[
                          styles.itemStandardText,
                          styles.itemPriceOriginalStrike
                        ]}>
                        {Config.i18n('currencyFormat', [
                          currencySymbol,
                          original_price.toString()
                        ])}
                      </Text>
                    </View>
                    <View style={styles.itemPriceDiscountWrapper}>
                      <Text style={styles.itemsSmallText}>
                        {Config.i18n('offerDetailDiscount')}:{' '}
                      </Text>
                      <Text style={styles.itemStandardText}>{discount}%</Text>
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
                  {offer_state === 'R'
                    ? Config.i18n('offerDetailSaleReserved')
                    : Config.i18n('offerDetailSale')}
                </Text>
                {!this.isDonor && (
                  <Text style={styles.itemPriceSale}>
                    {Config.i18n('currencyFormat', [
                      currencySymbol,
                      this_price.toString()
                    ])}
                  </Text>
                )}
              </View>
            </View>
            {!this.isDonor && orderQtyAndPrice}
            <View style={styles.itemSectionWrapper}>
              <View style={styles.itemSectionTitleWrapper}>
                <Text style={styles.sectionTitleText}>
                  {Config.i18n('offerDate')}:
                </Text>
              </View>
              <View
                style={[styles.itemSectionTwoWide, {alignItems: 'flex-end'}]}>
                <Text style={styles.itemStandardText}>{offer_date}</Text>
              </View>
            </View>
            {!this.isDonor && (
              <View style={styles.itemSectionWrapper}>
                <View style={styles.itemSectionTitleWrapper}>
                  <Text style={styles.sectionTitleText}>
                    {Config.i18n('offerSellByDate')}:
                  </Text>
                </View>
                <View
                  style={[styles.itemSectionTwoWide, {alignItems: 'flex-end'}]}>
                  {this.renderSellByDate(sell_by_date)}
                </View>
              </View>
            )}
            <View style={styles.itemSectionWrapper}>
              <View style={styles.itemSectionTitleWrapper}>
                <Text style={styles.sectionTitleText}>
                  {Config.i18n('offerDetailPickUp')}:
                </Text>
              </View>
              <Text style={styles.itemStandardText}>
                {this.isDonor
                  ? '-'
                  : pickup_start_time.display() +
                    Config.i18n('timeIntervalSeparator') +
                    pickup_end_time.display()}
              </Text>
            </View>
            {customer_section}
            {status_section}
            {button_section}
          </View>
          {/* </View> */}
        </ScrollView>
        {loadingIcon}
      </View>
    )
  }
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
  itemPriceOriginalWrapper: {
    flexDirection: 'row'
  },
  itemPriceOriginalStrike: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textDecorationColor: 'red'
  },
  itemPriceDiscountWrapper: {
    flexDirection: 'row'
  },
  itemPriceRight: {
    backgroundColor: Styles.colors.brightRed,
    alignItems: 'flex-end',
    paddingHorizontal: scaledSize(10),
    paddingVertical: scaledSize(5),
    borderRadius: 10,
    flex: 1.2
  },
  lowerBodyQtyAndPrice: {
    marginVertical: 10,
    fontSize: scaledSize(20),
    textAlign: 'center'
  },
  itemsSmallText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {minSize: 12})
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
  statusWrapper: {
    marginTop: 10,
    alignItems: 'flex-end'
    // backgroundColor: 'pink',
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
  }
})
