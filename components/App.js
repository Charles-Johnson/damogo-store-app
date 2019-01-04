import React, { Component } from 'react';
import {
    View,
    YellowBox,
} from 'react-native';

import { createDrawerNavigator, createStackNavigator, createBottomTabNavigator } from 'react-navigation'
// import firebase from 'react-native-firebase';

import Config from './common/Config';
import Styles from './common/Styles';

// For MainStack
import SplashScreen from './SplashScreen';
import Login from './Login';
import SlideShow from './Carousel';
import SideDrawer from './SideDrawer';
import EditTemplate from './EditTemplate';
import ScanQR from './ScanQR';
import OfferDetail from './OfferDetail';
import SuppliesConfirmation from './SuppliesConfirmation';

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
import CloseAll from './CloseAll';

import DGSoldOffersBadge from './common/DGSoldOffersBadge';
import DGText from './common/DGText';

import Notifications from './services/Notifications';


YellowBox.ignoreWarnings([
    "Remote debugger is in a background tab",  // This one is just annoying.
    "Warning: isMounted(...) is deprecated",  // This one might be a version thing within react-native and/or react-navigation.
    // "Possible Unhandled Promise Rejection"  // These should be fixed.
]);

export default class App extends Component {
    componentDidMount() {
        Notifications.startListeners();
    }

    componentWillUnmount() {
        Notifications.stopListeners();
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
const HomeStack = createBottomTabNavigator(
    {
        CloseAll: {
            screen: CloseAll,
            navigationOptions: {
                // tabBarLabel: '\uf067',
                tabBarIcon: ({ focused, tintColor }) => (
                    <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20, color: tintColor, }}>{'\uf067'}</DGText>
                ),
            }
        },
        AllOffers: {
            screen: AllOffers,
            navigationOptions: {
                // tabBarLabel: '\uf015',
                tabBarIcon: ({ focused, tintColor }) => (
                    <View>
                        <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20, color: tintColor, }}>{'\uf015'}</DGText>
                        <DGSoldOffersBadge />
                    </View>
                ),
            }
        },
        AllTemplates: {
            screen: AllTemplates,
            navigationOptions: {
                // tabBarLabel: '\uf067',
                tabBarIcon: ({ focused, tintColor }) => (
                    <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20, color: tintColor, }}>{'\uf067'}</DGText>
                ),
            }
        },
    }, {
        initialRouteName: "AllOffers",
        tabBarOptions: {
            activeTintColor: Styles.colors.darkBlue2,
            inactiveTintColor: Styles.colors.textWhite,
            showLabel: false,
            // showIcon: false,
            labelStyle: {
                fontFamily: Styles.fonts.awesomeSolid,
                fontSize: 20,
                // backgroundColor: 'green',
            },
            tabStyle: {
                justifyContent: 'center',
                alignItems: 'center',
                // width: 100,
                // backgroundColor: 'red',
            },
            style: {
                backgroundColor: Styles.colors.headerBackground,
            },
        },
        // You can create a fake Tab and Screen above (or use a random Component), and then use the tabBarOnPress to prevent
        // any navigation from going there.
        // navigationOptions: ({ navigation }) => ({
        //     tabBarOnPress: () => {
        //         // Config.log(5, "App: createBottomTabNavigator: navigationOptions: tabBarOnPress: navigation: ", navigation);
        //         if (navigation.state.routeName === "GoesNowhere") {
        //             // Do something?
        //         }
        //         else {
        //             navigation.navigate(navigation.state.routeName);
        //         }
        //     },
        // }),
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
        SplashScreen,
        SlideShow,
        Login,
        MainDrawer,

        EditTemplate,
        ScanQR,
        OfferDetail,
        SuppliesConfirmation,
    },
    {
        initialRouteName: "SplashScreen",
        headerMode: 'none',
    }
);
