import React, { Component } from 'react';
import {
    View,
    YellowBox,
} from 'react-native';

import { createDrawerNavigator, createStackNavigator } from 'react-navigation'
// import firebase from 'react-native-firebase';

import Config from './common/Config';
import Styles from './common/Styles';

// For MainStack
import SplashScreen from './SplashScreen';
import StoreLogin from './Login';
import SlideShow from './_Carousel';
import SignOut from './SignOut';

// For Main Drawer
import ProfileSettings from './ProfileSettings'
import { ReorderSuppliesStackNav } from './ReorderSupplies';
import { SuppliesOrderHistoryStackNav } from './SuppliesOrderHistory';
import SettingsScreen from './SettingsScreen';
import CustomerSupport from './CustomerSupport';
import HowToUse from './HowToUse';
import Faq from './Faq';
import TermsConditions from './TermsConditions';
import SideDrawer from './SideDrawer';

// For HomeStack
import AllOffers from './AllOffers';
import AllTemplates from './AllTemplates';
import EditTemplate from './EditTemplate';
import ScanQR from './ScanQR';
import CameraPic from './CameraPic';
import OfferDetail from './OfferDetail';

YellowBox.ignoreWarnings([
    "Remote debugger is in a background tab",  // This one is just annoying.
    "Warning: isMounted(...) is deprecated",  // This one might be a version thing within react-native and/or react-navigation.
    // "Possible Unhandled Promise Rejection"  // These should be fixed.
]);

// TODO
// all Config functions instead of asyncStorage.getItem get it from config if exists
export default class App extends Component {
    constructor() {
        super();
        this.state = {
            SlideShow: true,
            loggedIn: false,
            dataLoaded: false,
        }

        this.offersReturned = false;
        this.templatesReturned = false;
        this.offersListener = 0;
        this.templatesListener = 0;
    }

    // This is async to make this function wait until intitializeConfig completes reading and loading variables.
    // This keeps other Components and screens that are using Config sure that the Config variables are properly set.
    async componentDidMount() {
        Config.log(3, "App: componentDidMount.");

        // Promise Warning Tracking
        // if (__DEV__) {
        //     const old87 = Promise._87
        //     const new87 = (promise, err) => {
        //         // console.tron.reportError(err)
        //         console.log("ERRRRRRRRRROOORRRR:", promise, err);
        //         old87(promise, err)
        //     }
        //     Promise._87 = new87
        // }
    }

    // After all the data has loaded for the app.
    allDataComplete() {
        Config.log(3, "App: allDataComplete.");

        // this.setState({ view: "AllOffers", });  // Redirect the app to AllOffers.
        setTimeout(() => { this.setState({ dataLoaded: true, }); }, 500);
    }

    // Trying to catch errors... not sure if this works?
    componentDidCatch(error, info) {
        Config.log(3, "App: componentDidCatch: error:", error, "info:", info);
    }

    render() {
        Config.log(5, "App: render.");

        return (
            <View style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }}>
                <MainStack ref={(navigatorRef) => {
                    Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
                }} />
            </View >
        )
    }
}

// These Navigators need to be created in reverse order of appearance!
const HomeStack = createStackNavigator(
    {
        AllOffers,
        AllTemplates,
        EditTemplate,
        ScanQR,
        CameraPic,
        OfferDetail,
    }, {
        initialRouteName: 'AllOffers',
        mode: 'card',
        headerMode: 'none',
        // cardOverlayEnabled: true,
    }
);

const MainDrawer = createDrawerNavigator(
    {
        OffersTabs: {
            screen: HomeStack,
            navigationOptions: {
                drawerLabel: "My Uploads",
            }
        },
        ProfileSettings: {
            screen: ProfileSettings,
            navigationOptions: {
                drawerLabel: "Profile",
            }
        },
        Settings: {
            screen: SettingsScreen,
            navigationOptions: {
                drawerLabel: "Settings",
            }
        },
        ReorderSupplies: {
            screen: ReorderSuppliesStackNav,
            navigationOptions: {
                drawerLabel: "Reorder Supplies",
            }
        },
        SuppliesOrderHistory: {
            screen: SuppliesOrderHistoryStackNav,
            navigationOptions: {
                drawerLabel: "Order History",
            }
        },
        CustomerSupport: {
            screen: CustomerSupport,
            navigationOptions: {
                drawerLabel: "Customer Support",
            }
        },
        HowToUse: {
            screen: HowToUse,
            navigationOptions: {
                drawerLabel: "How to Use",
            }
        },
        Faq: {
            screen: Faq,
            navigationOptions: {
                drawerLabel: "FAQ",
            }
        },
        TermsConditions: {
            screen: TermsConditions,
            navigationOptions: {
                drawerLabel: "Terms & Conditions",
            }
        },
        SignOut: {
            screen: SignOut,
            navigationOptions: {
                drawerLabel: "Sign Out",
            }
        },
    }, {
        // initialRouteName: 'OffersTabs',
        // order: ['OffersTabs', 'Settings', 'ReorderSupplies', 'SuppliesOrderHistory', 'CustomerSupport', 'HowToUse', 'Faq', 'TermsConditions', 'SignOut'],
        // drawerToggleRoute: 'DrawerToggle',
        // contentOptions: { activeTintColor: Styles.colors.textBlue },
        contentComponent: SideDrawer,
    }
);

const MainStack = createStackNavigator(
    {
        SplashScreen: {
            screen: SplashScreen,
            navigationOptions: { header: null }
        },
        SlideShow: {
            screen: SlideShow,
            navigationOptions: { header: null }
        },
        Login: {
            screen: StoreLogin,
            navigationOptions: { header: null }
        },
        MainDrawer: {
            screen: MainDrawer,
            navigationOptions: { header: null }
        },
    },
    {
        initialRouteName: "SplashScreen"
    }
);
