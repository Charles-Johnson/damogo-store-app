import React, { Component } from 'react';
import { Platform, StyleSheet, Text, View, AsyncStorage, YellowBox, TouchableOpacity } from 'react-native';
import { createDrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

import SplashScreen from './SplashScreen';
import HomeStack from './HomeStack';
import AllOffers from './AllOffers';
import StoreLogin from './Login';
import FirstLaunch from './_Carousel';
import SignOut from './SignOut';
import FoodIsGone from './FoodIsGone';
import AllTemplates from './AllTemplates';
import EditTemplate from './EditTemplate';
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
    "Remote debugger is in a background tab",
    "Warning: isMounted(...) is deprecated",
    // "Possible Unhandled Promise Rejection"
]);


export default class App extends Component {
    constructor() {
        super();
        this.state = {
            view: "SplashScreen",
            firstLaunch: true,
        }

        this.offersReturned = false;
        this.templatesReturned = false;
        this.offersListener = 0;
        this.templatesListener = 0;
    }

    componentDidMount() {

        var updateStatus = Config.updateStorage("alreadyLaunched", true)

        if (updateStatus === 'created') { this.setState({ firstLaunch: true, }); }
        else { this.setState({ firstLaunch: false, }); }

        this.allDataComplete();  // Was going to load stuff beforehand, but having problems working out sync issues. So, whatev's.
    }

    // After all the data has loaded for the app.
    allDataComplete() {
        Config.log(3, "App: allDataComplete.");

        // this.setState({ view: "AllOffers", });  // Redirect the app to AllOffers.
        setTimeout(() => { this.setState({ view: "AllOffers" }); }, 500);
    }

    render() {
        return (
            <View style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }}>
                {this.state.view === "SplashScreen" ? <SplashScreen />
                    : this.state.view === "AllOffers" && this.state.firstLaunch == true ? <FirstLaunch />
                        : this.state.view === "AllOffers" && this.state.firstLaunch == false ? <MainDrawer />
                            : <Error />}
                {/* <AllOffers></AllOffers> */}
                {/* <SplashScreen></SplashScreen> */}
                {/* <EditTemplate /> */}
            </View >
        )
    }
}

const MainDrawer = createDrawerNavigator({
    OffersTabs: {
        screen: HomeStack,
        navigationOptions: {
            drawerLabel: "My Uploads",
        }
    },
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
        navigationOptions: {
            drawerLabel: "Sign Out",
        }
    },
}, {
        initialRouteName: 'OffersTabs',
        order: ['OffersTabs', 'Settings', 'ReorderSupplies', 'SuppliesOrderHistory', 'CustomerSupport', 'HowToUse', 'Faq', 'Disclaimer', 'SignOut'],
        drawerToggleRoute: 'DrawerToggle',
        contentOptions: {
            activeTintColor: '#e91e63',
        }
    });

