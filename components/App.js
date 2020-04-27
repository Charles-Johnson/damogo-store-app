import React, { Component } from 'react';
import {
    View,
    YellowBox,
    Image,
    SafeAreaView,
    Platform,
    TouchableOpacity,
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
// import TermsConditions from './TermsConditions';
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
    static getDerivedStateFromError(error) {
        Config.log(3, "App: componentDidCatch: error:", error);
    }

    render() {
        Config.log(5, "App: render.");

        if (Platform.OS === 'ios') {
            return (
                <SafeAreaView style={{ flex: 1, }}>
                    <MainStack ref={(navigatorRef) => {
                        Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
                    }} />
                </SafeAreaView>
            );
        }
        else {
            return (
                <View style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }}>
                    <MainStack ref={(navigatorRef) => {
                        Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
                    }} />
                </View >
            );
        }
    }
}

// These Navigators need to be created in reverse order of appearance!
const HomeStack = createBottomTabNavigator(
    {
        // CloseAll: {
        //     screen: CloseAll,
        //     navigationOptions: {
        //         // tabBarLabel: '\uf067',
        //         tabBarIcon: ({ focused, tintColor }) => (
        //             <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20, color: tintColor, }}>{'\uf067'}</DGText>
        //         ),
        //     }
        // },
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
        ScanQR: {
            screen: ScanQR,
            navigationOptions: ({ navigation }) => {
                // tabBarLabel: '\uf029',
                return {
                    tabBarIcon: ({ focused, tintColor }) => (
                        <TouchableOpacity
                            style={{
                                backgroundColor: Styles.colors.lightBlue1,
                                width: 80,
                                height: 80,
                                borderRadius: 40,
                                borderWidth: 2,
                                borderColor: Styles.colors.backgroundWhite,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                            onPress={() => { if (typeof navigation !== 'undefined' && navigation !== null) navigation.navigate("ScanQR"); }}
                        >
                            <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 25, color: tintColor, }}>{'\uf029'}</DGText>
                        </TouchableOpacity>
                    ),
                }
            }
        },
        AllTemplates: {
            screen: AllTemplates,
            navigationOptions: {
                // tabBarLabel: '\uf067',
                // tabBarIcon: ({ focused, tintColor }) => (
                //     <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20, color: tintColor, }}>{'\uf067'}</DGText>
                // ),
                tabBarIcon: ({ focused, tintColor }) => {
                    let thisIcon = Config.images.tabBarMenuWhite;
                    if (focused) { thisIcon = Config.images.tabBarMenuBlack; }
                    return (<Image style={{ width: 30, height: 30, }} source={thisIcon} resizeMode='contain' />)
                }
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
                drawerLabel: "drawerItemOffersTabs",
            }
        },
        ProfileSettings: {
            screen: ProfileSettings,
            navigationOptions: {
                drawerLabel: "drawerItemProfile",
            }
        },
        Settings: {
            screen: SettingsScreen,
            navigationOptions: {
                drawerLabel: "drawerItemSettings",
            }
        },
        SuppliesReorder: {
            screen: SuppliesReorder,
            navigationOptions: {
                drawerLabel: "drawerItemSuppliesReorder",
            }
        },
        SuppliesOrderHistory: {
            screen: SuppliesOrderHistory,
            navigationOptions: {
                drawerLabel: "drawerItemSuppliesHistory",
            }
        },
        CustomerSupport: {
            screen: CustomerSupport,
            navigationOptions: {
                drawerLabel: "drawerItemCustomerSupport",
            }
        },
        HowToUse: {
            screen: HowToUse,
            navigationOptions: {
                drawerLabel: "drawerItemHowToUse",
            }
        },
        Faq: {
            screen: Faq,
            navigationOptions: {
                drawerLabel: "drawerItemFaq",
            }
        },
        // TermsConditions: {
        //     screen: TermsConditions,
        //     navigationOptions: {
        //         drawerLabel: "drawerItemTermsConditions",
        //     }
        // },
        CloseAll: {
            screen: CloseAll,
            navigationOptions: {
                drawerLabel: "drawerItemCloseAll",
            }
        },
        SignOut: {
            screen: SignOut,
            navigationOptions: {
                drawerLabel: "drawerItemSignOut",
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
        // ScanQR,
        OfferDetail,
        SuppliesConfirmation,
    },
    {
        initialRouteName: "SplashScreen",
        headerMode: 'none',
    }
);
