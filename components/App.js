import React, { Component } from 'react';
import {
    View,
    YellowBox,
} from 'react-native';

import { createDrawerNavigator, createStackNavigator } from 'react-navigation'
// import firebase from 'react-native-firebase';

import Config from './common/Config';
import Styles from './common/Styles';

import SplashScreen from './SplashScreen';
import HomeStack from './HomeStack';
import StoreLogin from './Login';
import FirstLaunch from './_Carousel';
import SignOut from './SignOut';
import { SettingsScreenStackNav } from './SettingsScreen';
import { ReorderSuppliesStackNav } from './ReorderSupplies';
import { SuppliesOrderHistoryStackNav } from './SuppliesOrderHistory';
import { CustomerSupportStackNav } from './CustomerSupport';
import { HowToUseStackNav } from './HowToUse';
import { FaqStackNav } from './Faq';
import { DisclaimerStackNav } from './Disclaimer';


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
            view: "SplashScreen",
            firstLaunch: true,
            loginStatus: false
        }

        this.offersReturned = false;
        this.templatesReturned = false;
        this.offersListener = 0;
        this.templatesListener = 0;
    }

    // This is async to make this function wait until intitializeConfig completes reading and loading variables.
    // This keeps other Components and screens that are using Config sure that the Config variables are properly set.
    async componentDidMount() {
        // Session Token for test.
        // Config.setToStorage("sessionToken", "4B6D1A79-74ED-4CC8-A91A-5465CA07E4B4");
        console.log("YOOOOOOOOSH THIS.PROPS.NAV at ApP: ", MainStack)
        try {
            await Config.initializeConfig();
        }
        catch (err) {
            console.log(err)
        }
        Config.checkStorage('alreadyLaunched')
            .then((response) => {
                console.log("DEEEEEBUUUUUUUUUGGGGGG App:checkstorage:response: ", response)
                if (response !== "ok" || response === null || response === undefined) {
                    this.setState({ firstLaunch: true, view: "SplashScreen" })
                }
                else if (response === "ok") {
                    Config.checkStorage('sessionToken')
                        .then((sessionResponse) => {
                            console.log("DEEEEEBUUUUUUUUUGGGGGG App:checkstorage:sessionResponse: ", sessionResponse)

                            if (sessionResponse === "" || sessionResponse === null || sessionResponse === undefined) {
                                this.setState({ loginStatus: false })
                            }
                            else {
                                this.setState({ loginStatus: true })
                            }
                        })
                    this.setState({ firstLaunch: false, view: "SplashScreen" });
                }
                this.allDataComplete();  // Was going to load stuff beforehand, but having problems working out sync issues. So, whatev's.
            })
            .catch((err) => { console.log("App: Config.checkStorage: ERR: ", err) });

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
        setTimeout(() => { this.setState({ view: "AllOffers" }); }, 500);
    }

    componentDidCatch(error, info) {
        Config.log(3, "App: componentDidCatch: error:", error, "info:", info);

    }

    render() {
        console.log("4")

        return (
            <View style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }}>
                {this.state.view === "SplashScreen" ? <SplashScreen />
                    : this.state.view === "AllOffers" && this.state.firstLaunch == true ? <FirstStack />
                        : this.state.view === "AllOffers" && this.state.firstLaunch == false && this.state.loginStatus == true ? <MainStack />
                            : this.state.view === "AllOffers" && this.state.firstLaunch == false && this.state.loginStatus == false ? <StoreLoginStack />
                                : <Error />}
                {/* <SplashScreen></SplashScreen> */}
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
        navigationOptions: {
            drawerLabel: "Reorder Supplies",
        }
    },
    Settings: {
        screen: SettingsScreenStackNav
    },
    SuppliesOrderHistory: {
        screen: SuppliesOrderHistoryStackNav,
        navigationOptions: {
            drawerLabel: "Order History",
        }
    },
    CustomerSupport: {
        screen: CustomerSupportStackNav,
        navigationOptions: {
            drawerLabel: "Customer Support",
        }
    },
    HowToUse: {
        screen: HowToUseStackNav,
        navigationOptions: {
            drawerLabel: "How to use",
        }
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
        contentOptions: { activeTintColor: '#e91e63' }
    });

const MainStack = createStackNavigator({
    MainDrawer: {
        screen: MainDrawer,
        navigationOptions: { header: null }
    },
    Login: {
        screen: StoreLogin,
        navigationOptions: { header: null }
    }
}, {
        initialRouteName: 'MainDrawer'
    });

const FirstStack = createStackNavigator({
    FirstLaunch: {
        screen: FirstLaunch,
        navigationOptions: { header: null }
    },
    MainDrawer: {
        screen: MainDrawer,
        navigationOptions: { header: null }
    },
    Login: {
        screen: StoreLogin,
        navigationOptions: { header: null }
    }
},
    {
        initialRouteName: "FirstLaunch"
    });

const StoreLoginStack = createStackNavigator({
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
        initialRouteName: 'Login'
    });
