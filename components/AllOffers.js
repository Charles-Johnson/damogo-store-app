import React from 'react';
import {
    StyleSheet,
    View,
    ScrollView,
    Image,
    FlatList,
    TouchableOpacity,
    Alert,
    // DatePickerAndroid,
    RefreshControl,
    Dimensions,
} from 'react-native';

import DateTimePicker from 'react-native-modal-datetime-picker';

import Header from './common/Header';
// import Footer from './common/Footer';
import FilterButton from './common/FilterButton';
import NumberModal from './common/NumberModal';
import DGText from './common/DGText';
import LoadingPopup from './common/LoadingPopup';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

export default class AllOffers extends React.Component {

    constructor() {
        super();

        this.state = {
            refreshToggle: true,  // For refreshing on landscape/portrait rotations.
            refreshing: false,  // For refreshing on pull-down of ScrollView.
            currentDate: new Date(),
            showingItems: ["U", "S", "P"],
            numModalVisible: false,
        }

        this.modalItem = null;
    }

    componentDidMount() {
        // Set the date header to today's date.
        // this.setState({ currentDate: new Date(), });

        // Event Listener for orientation changes, for the Scrollview crappiness.
        Dimensions.addEventListener('change', this.dimensionsChangeHandler);

        // Listen for any changes in the offer list.
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);

        // Get new list of items from the API Server.
        this.refreshList();
    }

    componentWillUnmount() {
        Config.log(5, "AllOffers: componentWillUnmount.");
        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);
        Dimensions.removeEventListener(this.dimensionsChangeHandler);
    }

    dimensionsChangeHandler = () => {
        Config.log(5, "AllOffers: dimensionsChangeHandler.");
        this.setState({ refreshToggle: !this.state.refreshToggle, });
    }

    offersUpdatedHandler = () => {
        Config.log(5, "AllOffers: offersUpdatedHandler: handler: List updated.");
        this.setState({ refreshing: false, });  // Stop the spinner! Refresh page with results!
    }

    // Should be refreshed on load, when hitting the refresh button or swipe up, or when notification comes in.
    refreshList = () => {
        Config.log(3, "AllOffers: refreshList.");

        this.setState({ refreshing: true, });  // Start the spinner!

        ApiConn.getListOfOffers(this.state.currentDate, this.state.showingItems);  // Get new list of uploads from the API server!
    }

    filterItemPressed(inValue) {
        Config.log(3, "AllOffers: filterItemPressed: inValue:", inValue);

        // Buttons use full state names. Find the key that matches the state name (value) in Config.i18n("itemStates").
        const thisKey = Object.keys(Config.i18n("itemStates"))  // Get all the keys (properties) of the object in Config.i18n("itemStates")
            .find((key) => {  // Filter through the object (loop through)
                return Config.i18n("itemStates")[key].toUpperCase() === inValue;  // Look for the key with a value matching the incoming value, using UPPERCASE.
            });

        // Toggle the existence of a offer_state within the this.state.showingItems.
        const idxStatus = this.state.showingItems.indexOf(thisKey);  // Check to see if the key is already in the status list.
        Config.log(5, "AllOffers: filterItemPressed: idxStatus:", idxStatus);


        // Alex's way
        let tempStatuses = this.state.showingItems;  // Have to use a temp, because splice and push changes in place and returns something else.

        if (idxStatus !== -1) { tempStatuses.splice(idxStatus, 1); }  // If it exists, remove it.
        else { tempStatuses.push(thisKey); }  // Else, add it.

        // Ilya's pathetic try
        // if (idxStatus !== -1) { this.setState({showingItems:this.state.showingItems.filter((item)=>item!==thisKey)}); }
        // else { this.setState({showingItems:this.state.showingItems.push(thisKey)}); }

        this.setState({ showingItems: tempStatuses, });  // Reset the state.
    }

    // async datePressed() {
    //     Config.log(3, "AllOffers: datePressed.");
    //     try {
    //         const { action, year, month, day } = await DatePickerAndroid.open({
    //             date: this.state.currentDate,
    //             maxDate: new Date(),
    //             mode: 'calendar',
    //         });
    //         if (action !== DatePickerAndroid.dismissedAction) {
    //             this.setState({ currentDate: new Date(year, month, day) });  // Set the new date.

    //             this.refreshList();  // Then get all the data again from the API.
    //         }
    //     }
    //     catch ({ code, message }) {
    //         Config.log(1, 'AllOffers: datePressed: Cannot open date picker:', message);
    //     }
    // }

    // cameraPressed() {
    //     Config.log(3, "AllOffers: cameraPressed.");

    //     if (Config.exists('navigation', this.props)) this.props.navigation.navigate('ScanQR');
    // }

    openOfferNumModal(inItem) {
        Config.log(3, "AllOffers: openOfferNumModal: inItem:", inItem);

        this.modalItem = inItem;
        this.setState({ numModalVisible: true, });
    }

    closeOfferNumModal() {
        Config.log(3, "AllTemplates: closeOfferNumModal.");

        this.setState({ numModalVisible: false, });
    }

    openDetail(inItem) {
        Config.log(3, "AllOffers: openDetail: inItem:", inItem);

        if (Config.exists('navigation', this.props)) this.props.navigation.navigate("OfferDetail", { item: inItem, });
    }

    submitOfferNum = (inItem, inNewNum) => {
        Config.log(3, "AllOffers: submitOfferNum: inItem:", inItem, "inNewNum:", inNewNum);

        // this.closeOfferNumModal();  // Bug in IOS makes app freeze, because Alert shows up under the Modal.

        Alert.alert(Config.i18n("alertEditConfirmTitle"), Config.i18n("alertEditConfirmText", [inNewNum, inItem.product_name]),
            [
                {
                    text: Config.i18n("alertCancel"), onPress: () => {
                        Config.log(5, "AllOffers: deletePressed: Cancelled.");

                        this.setState({ numModalVisible: false, });
                    }, style: 'cancel'
                },
                {
                    text: Config.i18n("alertSubmit"), onPress: () => {
                        this.setState({ refreshing: true, numModalVisible: false, });

                        ApiConn.editOfferNum(inItem.product_id, inNewNum, inItem.offer_date, inItem.sell_by_date)
                            .then(() => {
                                Config.log(5, "AllOffers: submitOffer: SUCCESS.");
                                Alert.alert(Config.i18n("alertEditSuccessTitle"), Config.i18n("alertEditSuccessText"));

                                inItem.offer_qty = inNewNum;  // Update the item for updating UI.
                                this.setState({ refreshing: false, });

                                if (inNewNum === 0) this.refreshList();  // Refresh if 0, so that the item is removed from the list, instead of just number update.
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "AllOffers: submitOffer: ERROR:", error);
                            });
                    }
                },
            ]);
    }

    closeAllOffers = () => {
        Config.log(3, "Config: closeAllOffers.");

        Alert.alert(Config.i18n("alertConfirmCloseTitle"), Config.i18n("alertConfirmCloseText"),
            [
                { text: Config.i18n("alertCancel"), onPress: () => { Config.log(5, "Config: closeAllOffers: Cancelled.") }, style: 'cancel' },
                {
                    text: Config.i18n("alertSubmit"), onPress: () => {
                        this.setState({ refreshing: true, });

                        ApiConn.closeAllOffers(Config.getStandardDate())  // Just use 'today' for now. Might have to use something else, if stores are open after midnight.
                            .then(() => {
                                Config.log(5, "AllOffers: closeAllOffers: SUCCESS.");
                                ApiConn.getListOfOffers(new Date(), []);
                                Alert.alert(Config.i18n("alertCloseSuccessTitle"), Config.i18n("alertCloseSuccessText"));
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "AllOffers: closeAllOffers: ERROR:", error);
                            });
                    }
                },
            ]);
    }

    renderUnderHeader() {
        Config.log(3, "AllOffers: renderUnderHeader.");

        // Create the date String to display in the header area.
        const thisDate = this.state.currentDate;
        // const dateString = Config.i18n("monthNames")[thisDate.getMonth()] + ' ' + thisDate.getDate() + ', ' + thisDate.getFullYear();
        // const dateString = Config.i18nDate(thisDate.getMonth(), thisDate.getDate(), thisDate.getFullYear());
        const dateString = Config.i18n("dateFormat", [Config.i18n("monthNames")[thisDate.getMonth()], thisDate.getDate(), thisDate.getFullYear()]);

        // Create an array of <TouchableOpacity> items for each of the filter items.
        let allItems = [];
        let allStatesItems = Config.i18n("itemStates");
        for (let key in allStatesItems) {
            // Config.log(5, "AllOffers: renderUnderHeader: key:", key);

            // Add the JSX snippets!
            allItems.push(
                <FilterButton key={key} value={allStatesItems[key].toUpperCase()} enabled={(this.state.showingItems.indexOf(key) !== -1)} onPress={(inValue) => this.filterItemPressed(inValue)} />
            );
        }

        return (
            <View style={Styles.common.filterWrapper}>
                <View style={Styles.common.headerSeparator}></View>
                <View style={styles.dateWrapper}>
                    <TouchableOpacity style={styles.dateWrapper} onPress={() => { this.setState({ showDatePicker: true, }) }}>
                        <DGText style={styles.dateText}>{dateString}</DGText>
                        <DGText style={styles.dateTextEditIcon}>{'\uf0d7'}</DGText>
                    </TouchableOpacity>
                    <DateTimePicker
                        isVisible={this.state.showDatePicker}
                        onConfirm={(newDate) => {
                            this.setState({ showDatePicker: false, currentDate: newDate }, this.refreshList);  // Set the new date.
                            
                            // moved refreshList as a callback of this.setState above in order to make sure that you refresh
                            // the list after the state is updated.
                            // this.refreshList();  // Then get all the data again from the API. 
                        }}
                        onCancel={() => { this.setState({ showDatePicker: false, }); }}
                        mode={'date'}
                        is24Hour={false}
                        date={this.state.currentDate}
                        // maximumDate={this.state.currentDate} // Can't comeback to today's date after you pick a past date.
                        maximumDate={new Date()}
                    />
                </View>
                <View style={Styles.common.filterToggleWrapper}>
                    {allItems}
                </View>
            </View>
        );
    }

    renderList(inKey, listArr) {
        // Config.log(3, "AllOffers: renderList: inKey:", inKey, "listArr:", listArr);

        let reminderToOffer = null;
        const currentDateStr = Config.getStandardDate(this.state.currentDate);
        const nowDate = Config.getStandardDate(new Date());
        Config.log(5, "AllOffers: renderList: inKey:", inKey, "currendDate:", currentDateStr, "listArr.length: ", listArr.length)

        if (inKey === "U" && currentDateStr === nowDate && listArr.length === 0) {
            reminderToOffer = (
                <TouchableOpacity style={styles.reminderWrapper} onPress={() => { this.props.navigation.navigate('AllTemplates'); }}>
                    <DGText style={styles.reminderText}>{Config.i18n("offersNoUnsoldToday")}</DGText>
                </TouchableOpacity>
            );
        }

        return (
            <View style={Styles.common.outerListWrapper}>
                <View style={[Styles.common.itemsListTitleWrapper, styles.itemsListTitleWrapper]}>
                    <DGText style={[Styles.common.itemsListTitle, styles.itemsListTitle]}>{Config.i18n("itemStates")[inKey]}</DGText>
                </View>
                <View style={Styles.common.itemsListWrapper}>
                    {reminderToOffer}
                    <FlatList
                        style={[Styles.common.itemsList, Styles.common.dropShadow]}
                        data={listArr}
                        renderItem={(item) => this.renderListItem(item)}
                        keyExtractor={(item, index) => index.toString()}
                        extraData={this.state.refreshing}  // Have the FlatList watch this for refresh.
                        ItemSeparatorComponent={({ highlighted }) => (<View style={[Styles.common.separator, highlighted && { marginLeft: 0 }]} />)}
                    />
                </View>
            </View>
        );
    }

    renderListItem(thisItem) {
        Config.log(3, "AllOffers: renderListItem: thisItem:", thisItem);

        // Set the color of the left band on the item.
        let itemStateStyle = styles.itemLeftMarginPickedup;
        let itemRightIcon = thisItem.item.offer_qty;
        // let itemRightIconStyle = { fontFamily: Styles.fonts.mainFontBold, fontSize: 18, color: Styles.colors.textBlue, };
        // let itemRightIcon = '\uf571';
        // let itemRightIconStyle = null;
        let itemRightHandler = () => this.openDetail(thisItem.item);
        let itemQtyOverlay = null;

        if (thisItem.item.offer_state === 'S') {
            itemStateStyle = styles.itemLeftMarginSold;
            itemQtyOverlay = styles.itemPicOverlaySold;
        }
        else if (thisItem.item.offer_state === 'U') {
            itemStateStyle = styles.itemLeftMarginUnsold;
            itemQtyOverlay = styles.itemPicOverlayUnsold;
            // itemRightIcon = '\uf044';
            // itemRightIcon = thisItem.item.offer_qty;
            itemRightHandler = () => this.openOfferNumModal(thisItem.item);
        }

        let unitText = "";
        if (thisItem.item.unit !== "") {
            if (Config.exists(thisItem.item.unit, Config.i18n("unitOptions"))) {
                // unitText = " (" + Config.i18n("unitOptions")[thisItem.item.unit] + ")";
                unitText = " - " + Config.i18n("unitOptions")[thisItem.item.unit];
            }
            else {
                // unitText = " (" + thisItem.item.unit + ")";
                unitText = " - " + thisItem.item.unit;
            }
        }

        // let sellByDate = null
        // if(thisItem.item.offer_state==='U'){
        //     sellByDate =  
        //     (
        //     <React.Fragment>
        //         <DGText style={styles.itemTextAvailableTimesIcon}>{'\uf017'}</DGText>
        //         <View style={styles.itemTextAvailableTimesTextWrapper}>
        //             <DGText style={styles.itemTextSellByDateText}>{Config.i18nDateTime(Config.convertUTCDateToLocalDate(thisItem.item.sell_by_date))}</DGText>
        //             {/*PICKUPTIME <DGText style={styles.itemTextAvailableTimesText}>{Config.i18nTime(thisItem.item.pickup_start_time)} - {Config.i18nTime(thisItem.item.pickup_end_time)}</DGText> */}
        //         </View>
        //     </React.Fragment>
        //     )
        // }
        let sellByDate = null
        if(Config.exists('sell_by_date', thisItem.item)){
            sellByDate=(<React.Fragment>
                <DGText style={styles.itemTextAvailableTimesIcon}>{'\uf017'}</DGText>
                <View style={styles.itemTextAvailableTimesTextWrapper}>
                    <DGText style={styles.itemTextSellByDateText}>{Config.i18nDateTime(Config.convertUTCDateToLocalDate(thisItem.item.sell_by_date))}</DGText>
                    {/*PICKUPTIME <DGText style={styles.itemTextAvailableTimesText}>{Config.i18nTime(thisItem.item.pickup_start_time)} - {Config.i18nTime(thisItem.item.pickup_end_time)}</DGText> */}
                </View>
            </React.Fragment>)
        }

        return (
            <View style={Styles.common.itemOuterView}>
                <View style={[Styles.common.itemSideMargin, itemStateStyle]}></View>
                <View style={[Styles.common.itemInnerView, styles.itemInnerView]}>
                    <TouchableOpacity style={Styles.common.itemTextLeft} onPress={itemRightHandler}>
                        {/* <Image style={Styles.common.itemPic} source={require(Config.getImage(thisItem.item.img_path))} /> */}
                        <View style={styles.itemPicWrapper}>
                            <Image style={Styles.common.itemPic}
                                source={Config.exists('image_path', thisItem.item) ? { uri: Config.apiUrl + thisItem.item.image_path } : Config.images.noFoodPic}
                            />
                            <View style={[styles.itemPicOverlay, itemQtyOverlay]}>
                                <DGText style={styles.itemPicQty}>{itemRightIcon}</DGText>
                            </View>
                        </View>
                        <View style={Styles.common.itemTextWrapper}>
                            <DGText style={styles.itemTextTitle}>{thisItem.item.product_name}{unitText}</DGText>
                            <View style={styles.itemTextPrices}>
                                <DGText style={styles.itemTextOriginalPrice}>{Config.i18n("currencyFormat", [thisItem.item.original_price])}</DGText>
                                <DGText style={styles.itemTextSalePrice}>{Config.i18n("currencyFormat", [thisItem.item.sale_price])}</DGText>
                                <DGText style={styles.itemTextDiscount}>({thisItem.item.discount}%)</DGText>
                            </View>
                            <View style={styles.itemTextAvailableTimesWrapper}>
                                {sellByDate}
                            </View>
                        </View>
                    </TouchableOpacity>
                    {/* <TouchableOpacity style={styles.itemTextRight} onPress={itemRightHandler}>
                        <DGText style={[Styles.common.itemTextRightIcon, itemRightIconStyle]}>{itemRightIcon}</DGText>
                    </TouchableOpacity> */}
                </View>
                {/* <View style={Styles.common.itemSideMargin}></View> */}
            </View>
        );
    }

    render() {
        Config.log(3, "AllOffers: render.");
        // Config.log(5, "AllOffers: render. this.state:", this.state);

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        let numItemsModal = null;
        if (this.state.numModalVisible) numItemsModal = (  // Don't render if not needed, else we have to rerender when we have an item.
            <NumberModal
                visible={this.state.numModalVisible}
                close={() => this.closeOfferNumModal()}
                submit={this.submitOfferNum}
                item={this.modalItem}
                text={Config.i18n("modalEditTotalQty", [(this.modalItem !== null) ? this.modalItem.product_name : "items"])}
            />);

        // let loadingIcon = null;
        // if (this.state.refreshing) {
        //     loadingIcon = (<LoadingPopup />);
        // }


        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={Config.i18n("drawerItemOffersTabs")}
                    addUnderHeader={this.renderUnderHeader()}
                // navigation={this.props.navigation}
                // right={{
                //     icon: '\uf029',
                //     onPress: () => this.cameraPressed(),
                // }}
                // filterFunction={() => Alert.alert("it calls, but no function yet,\n No modal for filter?(got deleted)")}
                />
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, width: fullWidth }}
                    refreshControl={<RefreshControl refreshing={this.state.refreshing} onRefresh={this.refreshList}></RefreshControl>}
                // refreshControl={
                //     <RefreshControl
                //         refreshing={this.state.refreshing}
                //         // refreshing={false}
                //         // all properties must be transparent
                //         tintColor="transparent"
                //         colors={['transparent']}
                //         style={{ backgroundColor: 'transparent' }}
                //         progressViewOffset={-200}  // Kludgy way to get rid of the spinner, since colors above don't always work.
                //         onRefresh={() => this.refreshList()}
                //     />
                // }
                // onRefresh={() => { this.refreshList(); }}
                // refreshing={this.state.refreshing}
                >
                    <View style={Styles.common.mainBody}>
                        {(this.state.showingItems.indexOf('S') !== -1) ? this.renderList("S", Config.allSold) : null}
                        {(this.state.showingItems.indexOf('U') !== -1) ? this.renderList("U", Config.allUnsold) : null}
                        {(this.state.showingItems.indexOf('P') !== -1) ? this.renderList("P", Config.allPickedup) : null}
                        {(this.state.showingItems.length === 0) ? <View><DGText> </DGText></View> : null}
                    </View>
                </ScrollView>
                {/* <Footer
                    active="offers"
                    onCloseAll={this.closeAllOffers}
                /> */}
                {numItemsModal}
                {/* {loadingIcon} */}
            </View >
        )
    }
}

const styles = StyleSheet.create({
    dateWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingTop: 5,
        // backgroundColor: 'yellow',
    },
    dateText: {
        fontSize: 20,
        color: Styles.colors.headerText,
        // height: 30,
        // backgroundColor: 'blue',
    },
    dateTextEditIcon: {
        // marginTop: 10,
        marginHorizontal: 10,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.headerText,
        // height: 30,
        // backgroundColor: 'green',
    },
    itemInnerView: {
        paddingHorizontal: 0,
        paddingLeft: 10,
    },
    itemText: {
        fontWeight: 'bold',
        // borderWidth: 1, borderColor: 'red',
    },
    itemTextRight: {
        paddingLeft: 10,
        // paddingVertical: 10,
        justifyContent: 'center',
        height: '100%',
        // borderWidth: 1, borderColor: 'red',
        // backgroundColor: 'red',
    },
    itemLeftMarginSold: { backgroundColor: Styles.colors.brightRed, },
    itemLeftMarginUnsold: { backgroundColor: Styles.colors.darkBlue1, },
    itemLeftMarginPickedup: { backgroundColor: Styles.colors.disabledGrey, },
    itemPicWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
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
        backgroundColor: Styles.colors.greyOverlay,
    },
    itemPicOverlaySold: {
        backgroundColor: Styles.colors.redOverlay,
    },
    itemPicOverlayUnsold: {
        backgroundColor: Styles.colors.blueOverlay,
    },
    itemPicQty: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.textWhite,
    },
    itemTextTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    itemTextPrices: {
        flexDirection: 'row',
    },
    itemTextOriginalPrice: {
        fontSize: 12,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        textDecorationColor: 'red',
    },
    itemTextSalePrice: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        marginHorizontal: 10,
        color: Styles.colors.textBlue,
    },
    itemTextDiscount: {
        fontSize: 14,
    },
    itemTextAvailableTimesWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemTextAvailableTimesTextWrapper :{

    },
    itemTextAvailableTimesIcon: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 14,
        marginRight: 5,
    },
    itemTextAvailableTimesText: {
        fontSize: 12,
    },
    itemTextSellByDateText : {
        fontSize : 14
    },
    itemTextAddOffer: {

    },
    reminderWrapper: {
        alignItems: 'center',
        padding: 10,
        marginHorizontal: 20,
        borderWidth: 1,
        borderColor: Styles.colors.disabledGrey,
        borderRadius: 10,
    },
    reminderText: {
        width: 250,
        textAlign: 'center',
    },
    itemsListTitleWrapper: {
        // backgroundColor: 'green',
        borderTopWidth: 5,
        borderTopColor: Styles.colors.separatorGrey,
    },
    itemsListTitle: {
        // backgroundColor: 'yellow',
    },
});