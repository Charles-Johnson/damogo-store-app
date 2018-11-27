import React, { Component } from 'react';
import { Platform, StyleSheet, Text, View, AsyncStorage, YellowBox, TouchableOpacity } from 'react-native';
import { createDrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

import SplashScreen from './SplashScreen';
import HomeStoreUploads from './HomeStoreUploads';
import StoreLogin from './Login';
import FirstLaunch from './_Carousel';
import SignOut from './SignOut';
import FoodIsGone from './FoodIsGone';
import OfferPage from './OfferPage';
import SoldNotifications from './SoldNotifications';
import { SettingsScreenStackNav } from './SettingsScreen';
import { ReorderSuppliesStackNav } from './ReorderSupplies';
import { SuppliesOrderHistoryStackNav } from './SuppliesOrderHistory';
import { CustomerSupportStackNav } from './CustomerSupport';
import { HowToUseStackNav } from './HowToUse';
import { FaqStackNav } from './Faq';
import { DisclaimerStackNav } from './Disclaimer';


// TODO: Figure these out.
YellowBox.ignoreWarnings([
    "Warning: isMounted(...) is deprecated",
    "Possible Unhandled Promise Rejection"
]);


export default class App extends Component {
    constructor() {
        super();
        this.state = {
            view: "SplashScreen",
            firstLaunch: null
        }
    }

    componentDidMount() {

        var updateStatus = Config.updateStorage("alreadyLaunched", true)

        if (updateStatus === 'created') { this.setState({ firstLaunch: true, view: "SplashScreen" }); }
        else { this.setState({ firstLaunch: false, view: "SplashScreen" }); }

        // Get uploads data from API server for today.
        // ApiConn.getListOfUploads(new Date(), Object.keys(Config.itemStates));
        ApiConn.getListOfUploads(new Date(2018, 10, 3), Object.keys(Config.itemStates));

        // Assign to the Config a reference to the drawer navigator.
        // Config.drawerNavigator = this.refs.mainDrawer;
        Config.drawerNavigator = MainDrawer.navigationOptions;

        // await
        setTimeout(() => {
            this.setState({ view: "Home" });
        }, 1000);
    }

    render() {
        return (
            this.state.view === "SplashScreen" ? <SplashScreen />
                : this.state.view === "Home" && this.state.firstLaunch == true ? <FirstLaunch />
                    : this.state.view === "Home" && this.state.firstLaunch == false ? <MainDrawer ref="mainDrawer" />
                        : <Error />
            // <HomeStoreUploads></HomeStoreUploads>
        )
    }
}

const TabsScreen = createBottomTabNavigator({
    FoodIsGone: {
        screen: FoodIsGone,
        navigationOptions: () => ({
            tabBarIcon: ({ tintColor }) => {
                return (<Text style={{ fontFamily: "Font Awesome 5 Free Solid", fontSize: 24, color: tintColor, }}></Text>);
            }
        }),
    },
    Home: {
        screen: HomeStoreUploads,
        navigationOptions: () => ({
            tabBarIcon: ({ tintColor }) => {
                return (<Text style={{ fontFamily: "Font Awesome 5 Free Solid", fontSize: 24, color: tintColor, }}></Text>);
            }
        }),
    },
    OfferPage: {
        screen: OfferPage,
        navigationOptions: () => ({
            tabBarIcon: ({ tintColor }) => {
                return (<Text style={{ fontFamily: "Font Awesome 5 Free Solid", fontSize: 24, color: tintColor, }}></Text>);
            }
        }),
    },
    // SoldNotifications: {
    //     screen: SoldNotifications,
    //     navigationOptions: () => ({
    //         tabBarIcon: ({ tintColor }) => {
    //             return (<Text style={{ fontFamily: "Font Awesome 5 Free Solid", fontSize: 24, color: tintColor, }}></Text>);
    //         }
    //     }),
    // }
}, {
        initialRouteName: 'Home',
        order: [
            'FoodIsGone',
            'Home',
            'OfferPage',
            // 'SoldNotifications'
        ],
        tabBarOptions: {
            activeTintColor: Styles.colors.enabledBlue,
            showLabel: false,
        }
    });

const MainDrawer = createDrawerNavigator({
    ReorderSupplies: {
        screen: ReorderSuppliesStackNav,
    },
    Settings: {
        screen: SettingsScreenStackNav,
    },
    SuppliesOrderHistory: {
        screen: SuppliesOrderHistoryStackNav,
    },
    CustomerSupport: {
        screen: CustomerSupportStackNav,
    },
    HowToUse: {
        screen: HowToUseStackNav,
    },
    Faq: {
        screen: FaqStackNav
    },
    Disclaimer: {
        screen: DisclaimerStackNav
    },
    SignOut: {
        screen: SignOut,
    },
    Tab: {
        screen: TabsScreen,
    }
}, {
        initialRouteName: 'Tab',
        order: ['Settings', 'ReorderSupplies', 'SuppliesOrderHistory', 'CustomerSupport', 'HowToUse', 'Faq', 'Disclaimer', 'SignOut', 'Tab'],
        drawerToggleRoute: 'DrawerToggle',
        contentOptions: {
            activeTintColor: '#e91e63',
        }
    });

