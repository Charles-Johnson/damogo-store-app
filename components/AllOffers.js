import React from 'react';
import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    Image,
    FlatList,
    TouchableOpacity,
    Alert,
    DatePickerAndroid,
    RefreshControl,
    Dimensions,
} from 'react-native';

import { withNavigation } from 'react-navigation';
// import { NavigationActions, StackActions } from 'react-navigation';

// import { DrawerNavigator } from 'react-navigation'
// import SettingsScreen from './SettingsScreen'
// import {hamburgerIcon} from './../App'
import Header from './common/Header';
import Footer from './common/Footer';
import FilterButton from './common/FilterButton';
import NumberModal from './common/NumberModal';
import LoadingPopup from './common/LoadingPopup';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

class AllOffers extends React.Component {


    static navigationOptions = {
        header: null
    }


    constructor() {
        super();

        this.state = {
            refreshToggle: true,  // For refreshing on landscape/portrait rotations.
            refreshing: false,  // For refreshing on pull-down of ScrollView.
            currentDate: new Date(),
            showingItems: ["U", "S"],
            numModalVisible: false,
        }

        this.numModalItem = null;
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

        // Buttons use full state names. Find the key that matches the state name (value) in Config.itemStates.
        const thisKey = Object.keys(Config.itemStates)  // Get all the keys (properties) of the object in Config.itemStates
            .find((key) => {  // Filter through the object (loop through)
                return Config.itemStates[key].toUpperCase() === inValue;  // Look for the key with a value matching the incoming value, using UPPERCASE.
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

    async datePressed() {
        Config.log(3, "AllOffers: datePressed.");
        try {
            const { action, year, month, day } = await DatePickerAndroid.open({
                date: this.state.currentDate,
                maxDate: new Date(),
                mode: 'spinner',
            });
            if (action !== DatePickerAndroid.dismissedAction) {
                this.setState({ currentDate: new Date(year, month, day) });  // Set the new date.

                this.refreshList();  // Then get all the data again from the API.
            }
        }
        catch ({ code, message }) {
            Config.log(1, 'AllOffers: datePressed: Cannot open date picker:', message);
        }
    }

    cameraPressed() {
        Config.log(3, "AllOffers: cameraPressed.");

        if (Config.exists('navigation', this.props)) this.props.navigation.navigate('ScanQR');
    }

    editAvailable(inItem) {
        Config.log(3, "AllOffers: editAvailable: inItem:", inItem);
        // TODO: Fill out! Show amounts dialog.

        this.numModalItem = inItem;
        this.setState({ numModalVisible: true, });
    }

    showDetail(inItem) {
        Config.log(3, "AllOffers: showDetail: inItem:", inItem);
        // TODO: Fill out! Show order details dialog/page.
    }

    submitOfferNum = (inItem, inNewNum) => {
        Config.log(3, "AllOffers: submitOfferNum: inItem:", inItem, "inNewNum:", inNewNum);

        this.closeOfferNumModal();

        Alert.alert("Confirm", "Are you sure you want to change quantity to " + inNewNum + " offers for " + inItem.product_name + "?",
            [
                { text: 'Cancel', onPress: () => { Config.log(5, "AllOffers: deletePressed: Cancelled.") }, style: 'cancel' },
                {
                    text: 'SUBMIT', onPress: () => {
                        this.setState({ refreshing: true, });

                        ApiConn.editOfferNum(inItem.product_id, inNewNum, inItem.offer_date)
                            .then(() => {
                                Config.log(5, "AllOffers: submitOffer: SUCCESS.");
                                Alert.alert("SUCCESS", "Quantity has been updated!");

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

    closeOfferNumModal() {
        Config.log(3, "AllTemplates: closeOfferNumModal.");
        this.setState({ numModalVisible: false, });
    }

    closeAllOffers = () => {
        Config.log(3, "Config: closeAllOffers.");

        Alert.alert("Confirm", "Are you sure you want to remove ALL Unsold and Sold offers?",
            [
                { text: 'Cancel', onPress: () => { Config.log(5, "Config: closeAllOffers: Cancelled.") }, style: 'cancel' },
                {
                    text: 'SUBMIT', onPress: () => {
                        this.setState({ refreshing: true, });

                        ApiConn.closeAllOffers(Config.formatISODate())  // Just use 'today' for now. Might have to use something else, if stores are open after midnight.
                            .then(() => {
                                Config.log(5, "Config: closeAllOffers: SUCCESS.");
                                ApiConn.getListOfOffers(new Date(), []);
                                Alert.alert("SUCCESS", "All offers removed from sale!");
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "Config: closeAllOffers: ERROR:", error);
                            });
                    }
                },
            ]);
    }


    renderUnderHeader() {
        Config.log(3, "AllOffers: renderUnderHeader.");

        // Create the date String to display in the header area.
        const dateString = monthNames[this.state.currentDate.getMonth()] + ' ' + this.state.currentDate.getDate() + ', ' + this.state.currentDate.getFullYear();

        // Create an array of <TouchableOpacity> items for each of the filter items.
        let allItems = [];
        for (let key in Config.itemStates) {
            // Config.log(5, "AllOffers: renderUnderHeader: key:", key);

            // Add the JSX snippets!
            allItems.push(
                <FilterButton key={key} value={Config.itemStates[key].toUpperCase()} enabled={(this.state.showingItems.indexOf(key) !== -1)} onPress={(inValue) => this.filterItemPressed(inValue)} />
            );
        }

        return (
            <View style={Styles.common.filterWrapper}>
                <View style={Styles.common.headerSeparator}></View>
                <TouchableOpacity style={styles.dateWrapper} onPress={() => this.datePressed()}>
                    <Text style={styles.dateText}>{dateString}</Text>
                    <Text style={styles.dateTextEditIcon}></Text>
                </TouchableOpacity>
                <View style={Styles.common.filterToggleWrapper}>
                    {allItems}
                </View>
            </View>
        );
    }

    renderList(inKey, listArr) {
        Config.log(3, "AllOffers: renderList: inKey:", inKey, "listArr:", listArr);

        return (
            <View style={Styles.common.outerListWrapper}>
                <View style={Styles.common.itemsListTitleWrapper}>
                    <Text style={Styles.common.itemsListTitle}>{Config.itemStates[inKey]}</Text>
                </View>
                <View style={Styles.common.itemsListWrapper}>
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
        let itemRightIcon = '\uf571';
        let itemRightHandler = () => this.showDetail(thisItem.item);
        let itemRightIconStyle = null;

        if (thisItem.item.offer_state === 'S') {
            itemStateStyle = styles.itemLeftMarginSold;
        }
        else if (thisItem.item.offer_state === 'U') {
            itemStateStyle = styles.itemLeftMarginUnsold;
            // itemRightIcon = '\uf044';
            itemRightIcon = thisItem.item.offer_qty;
            itemRightHandler = () => this.editAvailable(thisItem.item);
            itemRightIconStyle = { fontSize: 18, };
        }

        return (
            <View style={Styles.common.itemOuterView}>
                <View style={[Styles.common.itemSideMargin, itemStateStyle]}></View>
                <View style={Styles.common.itemInnerView}>
                    <TouchableOpacity style={Styles.common.itemTextLeft} onPress={itemRightHandler}>
                        {/* <Image style={Styles.common.itemPic} source={require(Config.getImage(thisItem.item.img_path))} /> */}
                        <Image style={Styles.common.itemPic}
                            source={Config.exists('image_path', thisItem.item) ? thisItem.item.image_path : Config.images.defaultFoodPicSmall} />
                        <View style={Styles.common.itemTextWrapper}>
                            <Text style={styles.itemTextTitle}>{thisItem.item.product_name}{(thisItem.item.product_type === "P") ? " (" + thisItem.item.unit + ")" : null}</Text>
                            <View style={styles.itemTextPrices}>
                                <Text style={styles.itemTextOriginalPrice}>{thisItem.item.original_price}{Config.currencySymbol}</Text>
                                <Text style={styles.itemTextSalePrice}>{thisItem.item.sale_price}{Config.currencySymbol}</Text>
                                <Text style={styles.itemTextDiscount}>( {thisItem.item.discount}% )</Text>
                            </View>
                            <Text style={styles.itemTextAvailableTimes}>{thisItem.item.pickup_start_time} - {thisItem.item.pickup_end_time}</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.itemTextRight} onPress={itemRightHandler}>
                        <Text style={[Styles.common.itemTextRightIcon, itemRightIconStyle]}>{itemRightIcon}</Text>
                    </TouchableOpacity>
                </View>
                <View style={Styles.common.itemSideMargin}></View>
            </View>
        );
    }

    render() {
        Config.log(3, "AllOffers: render.");
        Config.log(5, "AllOffers: render. this.state:", this.state);

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        let numItemsModal = null;
        if (this.state.numModalVisible) numItemsModal = (  // Don't render if not needed, else we have to rerender when we have an item.
            <NumberModal
                visible={this.state.numModalVisible}
                close={() => this.closeOfferNumModal()}
                submit={this.submitOfferNum}
                item={this.numModalItem}
                text={"How many TOTAL " + ((this.numModalItem !== null) ? this.numModalItem.product_name : "items") + " to offer? (1-99)"}
            />);

        // let loadingIcon = null;
        // if (this.state.refreshing) {
        //     loadingIcon = (<LoadingPopup />);
        // }

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText}
                    left="drawer"
                    title="My Uploads"
                    addUnderHeader={this.renderUnderHeader()}
                    // navigation={this.props.navigation}
                    right={{
                        icon: '\uf029',
                        onPress: () => this.cameraPressed(),
                    }}
                    filterFunction={() => Alert.alert("it calls, but no function yet,\n No modal for filter?(got deleted)")}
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
                        {(this.state.showingItems.length === 0) ? <View><Text> </Text></View> : null}
                    </View>
                </ScrollView>
                <Footer
                    active="offers"
                    onCloseAll={this.closeAllOffers}
                />
                {numItemsModal}
                {/* {loadingIcon} */}
            </View >
        )
    }
}

export default withNavigation(AllOffers);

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
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'blue',
    },
    dateTextEditIcon: {
        // marginTop: 10,
        marginHorizontal: 10,
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'green',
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
    },
    itemLeftMarginSold: { backgroundColor: Styles.colors.brightRed, },
    itemLeftMarginUnsold: { backgroundColor: Styles.colors.darkBlue1, },
    itemLeftMarginPickedup: { backgroundColor: Styles.colors.disabledGrey, },
    itemTextTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
    },
    itemTextPrices: {
        flexDirection: 'row',
    },
    itemTextOriginalPrice: {
        fontFamily: Styles.fonts.mainFontRegular,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        textDecorationColor: 'red',
    },
    itemTextSalePrice: {
        fontFamily: Styles.fonts.mainFontRegular,
        marginHorizontal: 10,
    },
    itemTextDiscount: {
        fontFamily: Styles.fonts.mainFontRegular,
    },
    itemTextAvailableTimes: {
        fontFamily: Styles.fonts.mainFontRegular,
    },
    itemTextRight: {
        justifyContent: 'center',
        paddingRight: 5,
    },
    itemTextAddOffer: {

    },
});