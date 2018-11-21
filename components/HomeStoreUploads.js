import React from 'react';

import { Platform, StyleSheet, Text, View, FlatList, Dimensions, Image, TouchableOpacity, Alert } from 'react-native';

import { DrawerNavigator } from 'react-navigation'
import SettingsScreen from './SettingsScreen'
// import {hamburgerIcon} from './../App'

import Config from './services/config';
import apiConn from './services/apiConn';

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default class HomeStoreUploads extends React.Component {

    constructor() {
        super();

        this.allUploads = [];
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
    }

    // Should be refreshed on load, when hitting the refresh button or swipe up, or when notification comes in.
    refreshList() {
        // Get new list of uploads from the API server!
        apiConn.getListOfUploads(this.state.currentDate, this.state.showingItems)
            .then((result) => {
                Config.log(5, "HomeStoreUploads: refreshList: getListOfUploads: result:", result);
                this.allUploads = result;
                this.setState({ refreshToggle: !this.state.refreshToggle, });
            })
            .catch((error) => {
                // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", JSON.stringify(error));
                else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
            });
    }

    renderListItem(thisItem) {
        Config.log(5, "HomeStoreUploads: renderListItem: thisItem:", thisItem);
        return (
            <View style={styles.itemView}>
                <Text>
                    {thisItem.item.product_name}
                </Text>
                <Text style={styles.itemStateText}>
                    {thisItem.item.offer_state}
                </Text>
            </View>
        )
    }

    render() {
        Config.log(5, "HomeStoreUploads: render.");
        // Create the date String to display in the header area.
        const dateString = monthNames[this.state.currentDate.getMonth() + 1] + ' ' + this.state.currentDate.getDate() + ', ' + this.state.currentDate.getFullYear();

        // Create an array of <Text> items for each of the filter items.
        let allItems = [];
        for (let i = 0; i < this.state.showingItems.length; i++) {
            allItems.push(<Text style={styles.showingItem} key={i}>{Config.itemStates[this.state.showingItems[i]]}</Text>)
        }

        return (
            <View style={styles.mainContainer}>
                <Text style={styles.headerText}>MY UPLOADS</Text>
                <View style={styles.dateWrapper}>
                    <Text style={styles.dateText}>Today, {dateString}</Text>
                </View>
                <View style={styles.showingView}>
                    <Text style={styles.showingText}>Showing</Text>
                    <View style={styles.allShowingItemsView}>
                        {allItems}
                    </View>
                </View>
                <FlatList
                    style={styles.offerItemList}
                    data={this.allUploads}
                    renderItem={this.renderListItem}
                    keyExtractor={(item, index) => index.toString()}
                />
            </View>
        )
    }
}

const styles = {
    mainContainer: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: Config.colors.generalBackground,
    },
    headerText: {
        fontSize: 40,
        color: 'white',
    },
    dateWrapper: {
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'lightgrey',
        width: Dimensions.get('window').width - 10,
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
    showingItem: {
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'cornflowerblue',
        paddingHorizontal: 4,
        paddingVertical: 3
    },
    allShowingItemsView: {
        flexDirection: 'row',
    },
    offerItemList: {
        paddingHorizontal: 12,
    },
    itemView: {
        flexDirection: 'row',
        padding: 10,
        height: 44,
        marginLeft: 5,
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'white'
    },
    itemStateText: {
        marginLeft: 100,
        fontSize: 10
    }
}