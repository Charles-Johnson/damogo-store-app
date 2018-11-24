import React from 'react';

import {
    View,
    ScrollView,
    Text,
    FlatList,
    Alert,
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
            refreshToggle: true,
            currentDate: new Date(),
            showingItems: ["U", "S"],
        }
    }

    componentWillMount() {
        // Set the date header to today's date.
        this.setState({ currentDate: new Date(), });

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

        // Get new list of uploads from the API server!
        ApiConn.getListOfUploads(this.state.currentDate, this.state.showingItems)
            .then((result) => {
                Config.log(5, "HomeStoreUploads: refreshList: getListOfUploads: result:", result);
                for (let i = 0; i < result.length; i++) {
                    if (result[i].offer_state === 'S') this.allSold.push(result[i]);
                    else if (result[i].offer_state === 'U') this.allUnsold.push(result[i]);
                    else if (result[i].offer_state === 'P') this.allPickedup.push(result[i]);
                    else Config.log(1, "HomeStoreUploads: refreshList: getListOfUploads: UNKNOWN RESULT ITEM:", result[i]);
                }
                this.setState({ refreshToggle: !this.state.refreshToggle, });
            })
            .catch((error) => {
                // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", JSON.stringify(error));
                else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
            });
    }

    renderList(listTitle, listArr) {
        Config.log(3, "HomeStoreUploads: renderList: listTitle:", listTitle, "listArr:", listArr);
        return (
            <View style={Styles.common.itemsListWrapper}>
                <View style={Styles.common.itemsListTitleWrapper}>
                    <Text style={Styles.common.itemsListTitle}>{listTitle}</Text>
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
        return (
            <View style={Styles.common.itemOuterView}>
                <View style={Styles.common.itemInnerView}>
                    <Text style={styles.itemText}>
                        {thisItem.item.product_name}
                    </Text>
                    <Text style={styles.itemText}>
                        {thisItem.item.offer_state}
                    </Text>
                </View>
            </View>
        );
    }

    render() {
        Config.log(3, "HomeStoreUploads: render.");

        // Create the date String to display in the header area.
        const dateString = monthNames[this.state.currentDate.getMonth() + 1] + ' ' + this.state.currentDate.getDate() + ', ' + this.state.currentDate.getFullYear();

        let allItems = [];
        let soldList = null;
        let unsoldList = null;
        let pickedupList = null;
        for (let i = 0; i < this.state.showingItems.length; i++) {
            // Create an array of <Text> items for each of the filter items.
            allItems.push(<Text style={styles.showingItem} key={i}>{Config.itemStates[this.state.showingItems[i]]}</Text>);

            // Build the lists, per the filters applied.
            if (this.state.showingItems[i] === "S") { soldList = this.renderList("Sold", this.allSold); }
            else if (this.state.showingItems[i] === "U") { unsoldList = this.renderList("Unsold", this.allUnsold); }
            else if (this.state.showingItems[i] === "P") { pickedupList = this.renderList("Picked Up", this.allPickedup); }
        }

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="My Uploads"></Header>
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth }}>
                    <View style={Styles.common.mainBody}>
                        <View style={styles.dateWrapper}>
                            <Text style={styles.dateText}>Today, {dateString}</Text>
                        </View>
                        <View style={styles.showingView}>
                            <Text style={styles.showingText}>Showing</Text>
                            <View style={styles.allShowingItemsView}>
                                {allItems}
                            </View>
                        </View>
                        {soldList}
                        {unsoldList}
                        {pickedupList}
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = {
    dateWrapper: {
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'lightgrey',
        // width: Dimensions.get('window').width - 10,
        width: '100%',
        paddingVertical: 5,
    },
    dateText: {
        marginLeft: 10,
        fontWeight: 'bold',
        color: 'black'
    },
    showingView: {
        flexDirection: 'row',
        width: '100%',
    },
    showingText: {
        paddingHorizontal: 4,
        paddingVertical: 3,
        marginLeft: 5,
        color: 'white'
    },
    allShowingItemsView: {
        flexDirection: 'row',
    },
    showingItem: {
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'cornflowerblue',
        paddingHorizontal: 4,
        paddingVertical: 3
    },
    itemText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 16,
    },
}