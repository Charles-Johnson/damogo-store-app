import React from 'react';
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
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';

import ApiConn from './services/ApiConn';

// Display component for choosing a number.
export default class OfferDetail extends React.Component {
    constructor() {
        // Config.log(3, "EditTemplate: constructor.");
        super();

        this.product_type = "";
        this.product_id = "";
        this.product_name = "";
        this.description = "";
        this.image_path = "";
        this.unit = "";
        this.original_price = "";
        this.sale_price = "";
        this.discount = "";
        //PICKUPTIME this.pickup_start_time = "";
        //PICKUPTIME this.pickup_end_time = "";
        this.sell_by_date = "";
        this.offer_id = "";
        this.offer_date = "";
        this.offer_state = "";
        this.sold_datetime = "";
        this.pickedup_datetime = "";
        this.customer_name = "";
        this.customer_phone = "";
        this.customer_order_id = "";
        this.receipt_code = "";
        this.offer_qty = "";
        this.total_price = "";

        // this.customer_name = "Peter Panthamous";
        // this.customer_phone = "123-456-7890";
        // this.customer_order_id = "12353";
        // this.receipt_code = "230dii281kl";

        this.state = {
            refreshing: false,  // For spinner while saving template.
        }
    }

    componentDidMount() {
        // If something was passed in, let's start processing for local use!
        // let thisItem = { image_path: Config.images.defaultFoodPic, };  // Stub.
        let thisItem = {};  // Handle for cases of no item passed in.
        if (Config.exists('navigation', this.props) && Config.exists('item', this.props.navigation.state.params))  // Handle for when something is passed in.
            thisItem = this.props.navigation.state.params.item;

        Config.log(5, "OfferDetail: componentDidMount: thisItem:", thisItem);
        if (Config.exists('product_type', thisItem)) this.product_type = thisItem.product_type;
        if (Config.exists('product_id', thisItem)) this.product_id = thisItem.product_id;
        if (Config.exists('product_name', thisItem)) this.product_name = thisItem.product_name;
        if (Config.exists('description', thisItem)) this.description = thisItem.description;
        if (Config.exists('image_path', thisItem)) this.image_path = thisItem.image_path;
        if (Config.exists('unit', thisItem)) this.unit = thisItem.unit;
        if (Config.exists('original_price', thisItem)) this.original_price = thisItem.original_price;
        if (Config.exists('sale_price', thisItem)) this.sale_price = thisItem.sale_price;
        if (Config.exists('discount', thisItem)) this.discount = thisItem.discount;
        //PICKUPTIME if (Config.exists('pickup_start_time', thisItem)) this.pickup_start_time = thisItem.pickup_start_time;
        //PICKUPTIME if (Config.exists('pickup_end_time', thisItem)) this.pickup_end_time = thisItem.pickup_end_time;
        if (Config.exists('sell_by_date', thisItem)) this.sell_by_date = thisItem.sell_by_date;
        if (Config.exists('offer_id', thisItem)) this.offer_id = thisItem.offer_id;
        if (Config.exists('offer_date', thisItem)) this.offer_date = thisItem.offer_date;
        if (Config.exists('offer_state', thisItem)) this.offer_state = thisItem.offer_state;
        if (Config.exists('sold_datetime', thisItem)) this.sold_datetime = thisItem.sold_datetime;
        if (Config.exists('pickedup_datetime', thisItem)) this.pickedup_datetime = thisItem.pickedup_datetime;
        if (Config.exists('name', thisItem)) this.customer_name = thisItem.name;
        if (Config.exists('phone', thisItem)) this.customer_phone = thisItem.phone;
        if (Config.exists('customer_order_id', thisItem)) this.customer_order_id = thisItem.customer_order_id;
        if (Config.exists('receipt_code', thisItem)) this.receipt_code = thisItem.receipt_code;
        if (Config.exists('offer_qty', thisItem)) this.offer_qty = thisItem.offer_qty;
        if (Config.exists('total_price', thisItem)) this.total_price = thisItem.total_price;

        this.setState({ refreshToggle: !this.state.refreshToggle, });  // Force refresh after setting all the values.
    }

    markPickedUp = () => {
        Config.log(3, "OfferDetail: markPickedUp.");

        Alert.alert(Config.i18n("offerDetailsMarkPickedupTitle"), Config.i18n("offerDetailsMarkPickedupText"),
            [
                {
                    text: Config.i18n("alertCancel"),
                    onPress: () => {
                        Config.log(5, "OfferDetail: markPickedUp: Alert cancelled.");
                        // resolve();
                    }
                    , style: 'cancel'
                },
                {
                    text: Config.i18n("alertSubmit"),
                    onPress: () => {
                        Config.log(5, "OfferDetail: markPickedUp: marking: this.receipt_code:", this.receipt_code);

                        this.setState({ refreshing: true, });
                        ApiConn.pickupOrderByReceiptCode(this.receipt_code)
                            .then(() => {
                                Config.log(5, "OfferDetail: markPickedUp: SUCCESS.");
                                ApiConn.getListOfOffers(new Date(), []);  // Force new list of templates!

                                this.setState({ refreshing: false, });

                                this.props.navigation.goBack();  // Go back to the template list!
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "OfferDetail: markPickedUp: ERROR:", error);
                            });
                    }
                },
            ]);
    }

    cancelSale = () => {
        Config.log(3, "OfferDetail: cancelSale.");

        Alert.alert(Config.i18n("offerDetailCancelTitle"), Config.i18n("offerDetailCancelText"),
            [
                {
                    text: Config.i18n("alertCancel"),
                    onPress: () => {
                        Config.log(5, "OfferDetail: cancelSale: Alert cancelled.");
                        // resolve();
                    }
                    , style: 'cancel'
                },
                {
                    text: Config.i18n("alertSubmit"),
                    onPress: () => {
                        Config.log(5, "OfferDetail: cancelSale: cancelling sale: this.receipt_code:", this.receipt_code);

                        this.setState({ refreshing: true, });
                        ApiConn.cancelOrderByReceiptCode(this.receipt_code)
                            .then(() => {
                                Config.log(5, "OfferDetail: cancelSale: SUCCESS.");
                                ApiConn.getListOfOffers(new Date(), []);  // Force new list of templates!

                                this.setState({ refreshing: false, });

                                this.props.navigation.goBack();  // Go back to the template list!
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "OfferDetail: cancelSale: ERROR:", error);
                            });
                    }
                },
            ]);
    }

    callPhone = () => {
        Linking.canOpenURL("tel:" + this.customer_phone)
            .then((supported) => {
                if (!supported) {
                    Config.log(1, "OfferDetail: callPhone: Can not handle calling phone number!");
                } else {
                    return Linking.openURL("tel:" + this.customer_phone);
                }
            })
            .catch((error) => {
                Config.log(1, "OfferDetail: callPhone: ERROR:", error);
            });
    }

    renderSellByDate = (dateTimeString) =>{
        const dateObj = new Date(dateTimeString.replace(' ', 'T'))
        const fullDateString = Config.getStandardDate(dateObj)
        const hour = dateObj.getHours();
        const minute = dateObj.getMinutes();
        let timeString = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
        timeString = Config.i18nTime(timeString)

        return(
            <Text style={styles.itemStandardText}>{timeString}, {fullDateString}</Text>
            //<Text style={styles.itemStandardText}>{Config.i18nDateTime(this.sell_by_date, true)}</Text>
        )
    }

    render() {
        Config.log(3, "OfferDetail: render.");
        // Config.log(5, "OfferDetail: render: this:", this);

        let customer_section = null;
        let status_section = null;
        let button_section = null;
        let this_price = this.sale_price;

        let orderQtyAndPrice = null;

        if (this.offer_state !== "U") {

            this_price = this.total_price;
            orderQtyAndPrice = (<DGText style={styles.lowerBodyQtyAndPrice}>{Config.i18n("offerQtyAndPrice", [this.offer_qty, Config.i18n("currencyFormat", [this.sale_price]), Config.i18n("currencyFormat", [this.total_price])])}</DGText>);

            customer_section = (
                <View style={styles.itemSectionWrapper}>
                    <View style={styles.itemPriceLeft}>
                        <Text style={styles.sectionTitleText}>{Config.i18n("offerDetailCustomer")}:</Text>
                    </View>
                    <View style={styles.itemSectionTwoWide}>
                        {/* <Text style={styles.itemCustomerOrderId}>{this.customer_order_id}</Text> */}
                        <Text style={styles.itemBoldText}>{this.customer_name}</Text>
                        <TouchableOpacity style={styles.itemCustomerPhoneWrapper} onPress={this.callPhone}>
                            <Text style={[styles.itemBoldText, styles.itemIconText, styles.itemLinkText]}>{'\uf098'}</Text>
                            <Text style={[styles.itemBoldText, styles.itemLinkText]}> {this.customer_phone}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            );

            status_section = (
                <View style={styles.statusWrapper}>
                    <Text style={styles.itemStandardText}>{Config.i18n("offerDetailSold")}: {this.sold_datetime}</Text>
                    <Text style={styles.itemStandardText}>{Config.i18n("offerDetailPickedUp")}: {this.pickedup_datetime}</Text>
                </View>
            );

            if (this.offer_state === "S") {
                button_section = (
                    <View style={styles.buttonWrapper}>
                        <TouchableOpacity style={styles.markPickedUpButton} onPress={this.markPickedUp}>
                            <Text style={styles.markPickedUpText}>{Config.i18n("offerDetailPickedUpButton")}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.cancelSaleButton} onPress={this.cancelSale}>
                            <Text style={styles.cancelSaleText}>{Config.i18n("offerDetailCancelButton")}</Text>
                        </TouchableOpacity>
                    </View>
                );
            }
        }

        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        let unitText = "";
        if (this.unit !== "") {
            if (Config.exists(this.unit, Config.i18n("unitOptions"))) {
                // unitText = " (" + Config.i18n("unitOptions")[this.unit] + ")";
                unitText = " - " + Config.i18n("unitOptions")[this.unit];
            }
            else {
                // unitText = " (" + this.unit + ")";
                unitText = " - " + this.unit;
            }
        }

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText}
                    left="back"
                    title={this.offer_qty + " " + this.product_name + unitText}
                />
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, width: fullWidth }}>
                    {/* <View style={[Styles.common.mainBody, styles.mainBody]}> */}
                    <View style={styles.itemTitleWrapper}>
                        {/* <Text style={styles.itemTitleText}>{this.offer_qty}{this.product_name} ({this.unit})</Text> */}
                        {/* <Text style={styles.itemTitleSubText}>({this.unit}) - {(this.product_type === "P" ? "portion" : "item")}</Text> */}
                    </View>
                    <View style={styles.itemImageWrapper}>
                        <Image style={styles.itemImage}
                            // resizeMode='contain'
                            resizeMode='cover'
                            // source={(this.image_path !== "") ? this.image_path : Config.images.noFoodPic} />
                            source={(this.image_path !== "") ? { uri: Config.apiUrl + this.image_path } : Config.images.noFoodPic} />
                    </View>
                    <View style={styles.itemInfoWrapper}>
                        <View style={styles.itemSectionWrapper}>
                            <View style={styles.itemSectionTitleWrapper}>
                                <Text style={styles.sectionTitleText}>{Config.i18n("offerDetailPrices")}:</Text>
                            </View>
                            <View style={styles.itemSectionOneWide}>
                                <View style={styles.itemPriceOriginalWrapper}>
                                    <Text style={styles.itemsSmallText}>{Config.i18n("offerDetailOriginal")}: </Text>
                                    <Text style={[styles.itemStandardText, styles.itemPriceOriginalStrike]}>{Config.currencySymbolPrefix}{this.original_price.toLocaleString()}{Config.currencySymbolPostfix}</Text>
                                </View>
                                <View style={styles.itemPriceDiscountWrapper}>
                                    <Text style={styles.itemsSmallText}>{Config.i18n("offerDetailDiscount")}: </Text>
                                    <Text style={styles.itemStandardText}>{this.discount}%</Text>
                                </View>
                            </View>
                            <View style={[styles.itemSectionOneWide, styles.itemPriceRight]}>
                                <Text style={styles.itemSaleText}>{Config.i18n("offerDetailSale")}</Text>
                                <Text style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [this_price])}</Text>
                            </View>
                        </View>
                        {orderQtyAndPrice}
                        <View style={styles.itemSectionWrapper}>
                           <View style={styles.itemSectionTitleWrapper}>
                                <Text style={styles.sectionTitleText}>{Config.i18n("offerDate")}:</Text>
                            </View>
                            <View style={[styles.itemSectionTwoWide,{alignItems : 'flex-end'}]}>
                                <Text style={styles.itemStandardText}>{this.offer_date}</Text>
                            </View>
                        </View>
                        <View style={styles.itemSectionWrapper}>
                           <View style={styles.itemSectionTitleWrapper}>
                                <Text style={styles.sectionTitleText}>{Config.i18n("offerSellByDate")}:</Text>
                            </View>
                            <View style={[styles.itemSectionTwoWide,{alignItems : 'flex-end'}]}>
                                {/* {this.renderSellByDate(new Date())} */}
                                {this.renderSellByDate(this.sell_by_date)}
                            </View>
                        </View>
                        {/*PICKUPTIME  <View style={styles.itemSectionWrapper}>
                            <View style={styles.itemSectionTitleWrapper}>
                                <Text style={styles.sectionTitleText}>{Config.i18n("offerDetailPickUp")}:</Text>
                            </View>
                            <Text style={styles.itemStandardText}>{Config.i18nTime(this.pickup_start_time)} - {Config.i18nTime(this.pickup_end_time)}</Text>
                        </View> */}
                        {customer_section}
                        {status_section}
                        {button_section}
                    </View>
                    {/* </View> */}
                </ScrollView>
                {loadingIcon}
            </View>
        );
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
        width: '100%',
        // marginVertical: 5,
        // borderWidth: 1, borderColor: 'green',
    },
    itemImage: {
        height: 150,
        width: '100%',
    },
    itemInfoWrapper: {
        width: '100%',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    itemSectionWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-start',
        marginVertical: 5,
        // borderWidth: 1, borderColor: 'green',
    },
    itemSectionTitleWrapper: {
        flex: 1,
    },
    sectionTitleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
    },
    itemSectionOneWide: {
        flex: 1,
    },
    itemSectionTwoWide: {
        flex: 2,
        alignItems: 'flex-end'
    },
    itemPriceOriginalWrapper: {
        flexDirection: 'row',
    },
    itemPriceOriginalStrike: {
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        textDecorationColor: 'red',
    },
    itemPriceDiscountWrapper: {
        flexDirection: 'row',
    },
    itemPriceRight: {
        backgroundColor: Styles.colors.brightRed,
        alignItems: 'flex-end',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    lowerBodyQtyAndPrice: {
        marginVertical: 10,
        fontSize: 20,
        textAlign: 'center',
    },
    itemsSmallText: {
        fontFamily: Styles.fonts.mainFontRegular,
    },
    itemStandardText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 16,
    },
    itemBoldText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    itemLinkText: {
        color: Styles.colors.textBlue,
    },
    itemIconText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
    },
    itemSaleText: {
        fontFamily: Styles.fonts.mainFontBoldItalic,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
    itemPriceSale: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 24,
        color: Styles.colors.textWhite,
    },
    itemCustomerPhoneWrapper: {
        flexDirection: 'row',
    },
    statusWrapper: {
        marginTop: 10,
        alignItems: 'flex-end',
        // backgroundColor: 'pink',
    },
    buttonWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 10,
    },
    markPickedUpButton: {
        marginTop: 10,
        width: 250,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.buttonBackground,
    },
    markPickedUpText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.buttonTextColor,
    },
    cancelSaleButton: {
        marginTop: 15,
        width: 200,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.backgroundWhite,
        borderWidth: 1, borderColor: Styles.colors.backgroundBlue,
    },
    cancelSaleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.textBlue,
    },
});