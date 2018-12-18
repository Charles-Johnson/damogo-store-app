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
import SideDrawer from './SideDrawer';

// For SideDrawer
import ProfileSettings from './ProfileSettings'
import SuppliesReorder from './SuppliesReorder';
import SuppliesOrderHistory from './SuppliesOrderHistory';
import SettingsScreen from './SettingsScreen';
import CustomerSupport from './CustomerSupport';
import HowToUse from './HowToUse';
import Faq from './Faq';
import TermsConditions from './TermsConditions';
import SignOut from './SignOut';

// For HomeStack
import AllOffers from './AllOffers';
import AllTemplates from './AllTemplates';
import EditTemplate from './EditTemplate';
import ScanQR from './ScanQR';
import OfferDetail from './OfferDetail';
import SuppliesConfirmation from './SuppliesConfirmation';


YellowBox.ignoreWarnings([
    "Remote debugger is in a background tab",  // This one is just annoying.
    "Warning: isMounted(...) is deprecated",  // This one might be a version thing within react-native and/or react-navigation.
    // "Possible Unhandled Promise Rejection"  // These should be fixed.
]);

export default class App extends Component {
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
        OfferDetail,
        SuppliesConfirmation,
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
                drawerLabel: Config.i18n("drawerItemOffersTabs"),
            }
        },
        ProfileSettings: {
            screen: ProfileSettings,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemProfile"),
            }
        },
        Settings: {
            screen: SettingsScreen,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemSettings"),
            }
        },
        SuppliesReorder: {
            screen: SuppliesReorder,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemSuppliesReorder"),
            }
        },
        SuppliesOrderHistory: {
            screen: SuppliesOrderHistory,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemSuppliesHistory"),
            }
        },
        CustomerSupport: {
            screen: CustomerSupport,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemCustomerSupport"),
            }
        },
        HowToUse: {
            screen: HowToUse,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemHowToUse"),
            }
        },
        Faq: {
            screen: Faq,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemFaq"),
            }
        },
        TermsConditions: {
            screen: TermsConditions,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemTermsConditions"),
            }
        },
        SignOut: {
            screen: SignOut,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemSignOut"),
            }
        },
    }, {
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
