import React from 'react';

import {
    View,
    ScrollView,
    Text,
    FlatList,
    TouchableOpacity,
    Alert,
    DatePickerAndroid,
    RefreshControl,
    Dimensions,
} from 'react-native';

// import { DrawerNavigator } from 'react-navigation'
// import SettingsScreen from './SettingsScreen'
// import {hamburgerIcon} from './../App'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default class HomeStoreUploads extends React.Component {

    constructor() {
        super();

        this.allSold = [];
        this.allUnsold = [];
        this.allPickedup = [];

        this.state = {
            refreshToggle: true,  // For refreshing on landscape/portrait rotations.
            refreshing: false,  // For refreshing on pull-down of ScrollView.
            currentDate: new Date(),
            showingItems: ["U", "S"],
        }
    }


    componentWillMount() {
        // Set the date header to today's date.
        // this.setState({ currentDate: new Date(), });

        // Get new list of items from the API Server.
        this.refreshList();

        // Event Listener for orientation changes, for the Scrollview crappiness.
        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });
    }


    // Should be refreshed on load, when hitting the refresh button or swipe up, or when notification comes in.
    refreshList() {
        Config.log(3, "HomeStoreUploads: refreshList.");

        this.setState({ refreshing: true, });

        // Get new list of uploads from the API server!
        ApiConn.getListOfUploads(this.state.currentDate, this.state.showingItems)
            .then((result) => {
                Config.log(5, "HomeStoreUploads: refreshList: getListOfUploads: result:", result);

                // First, empty out the existing lists.
                this.allSold = [];
                this.allUnsold = [];
                this.allPickedup = [];

                // Then, fill in the various lists.
                for (let i = 0; i < result.length; i++) {
                    if (result[i].offer_state === 'S') this.allSold.push(result[i]);
                    else if (result[i].offer_state === 'U') this.allUnsold.push(result[i]);
                    else if (result[i].offer_state === 'P') this.allPickedup.push(result[i]);
                    else Config.log(1, "HomeStoreUploads: refreshList: getListOfUploads: UNKNOWN RESULT ITEM:", result[i]);
                }

                this.setState({ refreshing: false, });  // Then we can reset the state.
            })
            .catch((error) => {
                // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", JSON.stringify(error));
                else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
            });
    }


    filterItemPressed(inKey) {
        Config.log(3, "HomeStoreUploads: filterItemPressed: inKey:", inKey);

        // Toggle the existence of a offer_state within the this.state.showingItems.
        const idxStatus = this.state.showingItems.indexOf(inKey);  // Check to see if the key is already in the status list.
        Config.log(5, "HomeStoreUploads: filterItemPressed: idxStatus:", idxStatus);

        let tempStatuses = this.state.showingItems;  // Have to use a temp, because splice and push changes in place and returns something else.
        if (idxStatus !== -1) { tempStatuses.splice(idxStatus, 1); }  // If it exists, remove it.
        else { tempStatuses.push(inKey); }  // Else, add it.

        this.setState({ showingItems: tempStatuses, });  // Reset the state.
    }


    async datePressed() {
        Config.log(3, "HomeStoreUploads: datePressed.");
        Config.log(5, "HomeStoreUploads: datePressed. this:", this);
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
            Config.log(1, 'HomeStoreUploads: datePressed: Cannot open date picker:', message);
        }
    }


    renderAllFilters() {
        Config.log(3, "HomeStoreUploads: renderAllFilters.");

        // Create the date String to display in the header area.
        const dateString = monthNames[this.state.currentDate.getMonth()] + ' ' + this.state.currentDate.getDate() + ', ' + this.state.currentDate.getFullYear();

        // Create an array of <TouchableOpacity> items for each of the filter items.
        let allItems = [];
        for (let key in Config.itemStates) {
            if (Config.itemStates.hasOwnProperty(key)) {
                Config.log(5, "HomeStoreUploads: renderAllFilters: key:", key);

                // Defaults.
                let enabledFilter = null;
                let enabledFilterClose = null;
                let closeIcon = "O";

                // If the current state processed is a displayed state.
                if (this.state.showingItems.indexOf(key) !== -1) {
                    enabledFilter = Styles.common.filterToggleEnabled;
                    enabledFilterClose = Styles.common.filterToggleEnabledClose;
                    closeIcon = "X";
                }

                // Add the JSX snippets!
                allItems.push(
                    <TouchableOpacity style={[Styles.common.filterToggle, enabledFilter]} key={key} onPress={() => this.filterItemPressed(key)}>
                        <Text style={[Styles.common.filterToggleClose, enabledFilterClose]}>{closeIcon}</Text>
                        <Text style={Styles.common.filterToggleText}>{Config.itemStates[key].toUpperCase()}</Text>
                    </TouchableOpacity>
                );
            }
        }

        return (
            <View style={styles.filterWrapper}>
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
        Config.log(3, "HomeStoreUploads: renderList: inKey:", inKey, "listArr:", listArr);

        return (
            <View style={Styles.common.outerListWrapper}>
                <View style={Styles.common.itemsListTitleWrapper}>
                    <Text style={Styles.common.itemsListTitle}>{Config.itemStates[inKey]}</Text>
                </View>
                <View style={Styles.common.itemsListWrapper}>
                    <FlatList
                        style={[Styles.common.itemsList, Styles.common.dropShadow]}
                        data={listArr}
                        renderItem={this.renderListItem}
                        keyExtractor={(item, index) => index.toString()}
                    />
                </View>
            </View>
        );
    }


    renderListItem(thisItem) {
        Config.log(3, "HomeStoreUploads: renderListItem: thisItem:", thisItem);

        // Set the color of the left band on the item.
        let itemStateStyle = styles.itemLeftMarginUnsold;
        if (thisItem.item.offer_state === 'S') itemStateStyle = styles.itemLeftMarginSold;
        else if (thisItem.item.offer_state === 'P') itemStateStyle = styles.itemLeftMarginPickedup;

        return (
            <View style={Styles.common.itemOuterView}>
                <View style={[Styles.common.itemSideMargin, itemStateStyle]}></View>
                <View style={Styles.common.itemInnerView}>
                    <Text style={styles.itemText}>
                        {thisItem.item.product_name}
                    </Text>
                    <Text style={styles.itemText}>
                        {thisItem.item.offer_state}
                    </Text>
                </View>
                <View style={Styles.common.itemSideMargin}></View>
            </View>
        );
    }

    render() {
        Config.log(3, "HomeStoreUploads: render.");
        Config.log(5, "HomeStoreUploads: render. this.state:", this.state);

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="My Uploads" addUnderHeader={this.renderAllFilters()}></Header>
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                    <RefreshControl refreshing={this.state.refreshing} onRefresh={() => this.refreshList()}></RefreshControl>
                }>
                    <View style={Styles.common.mainBody}>
                        {(this.state.showingItems.indexOf('S') !== -1) ? this.renderList("S", this.allSold) : null}
                        {(this.state.showingItems.indexOf('U') !== -1) ? this.renderList("U", this.allUnsold) : null}
                        {(this.state.showingItems.indexOf('P') !== -1) ? this.renderList("P", this.allPickedup) : null}
                        {(this.state.showingItems.length === 0) ? <View><Text> </Text></View> : null}
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = {
    filterWrapper: {
        width: '100%',
    },
    dateWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingTop: 5,
        // backgroundColor: 'yellow',
    },
    dateText: {
        fontFamily: fonts.mainFontRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'blue',
    },
    dateTextEditIcon: {
        marginTop: 10,
        marginHorizontal: 10,
        fontFamily: 'FontAwesome',
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'green',
    },
    itemLeftMarginSold: { backgroundColor: Styles.colors.brightRed, },
    itemLeftMarginUnsold: { backgroundColor: Styles.colors.darkBlue1, },
    itemLeftMarginPickedup: { backgroundColor: Styles.colors.disabledGrey, },
}