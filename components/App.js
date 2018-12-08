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
import SlideShow from './_Carousel';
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
        // Config.log(3, "App: componentDidMount: MainStack: ", MainStack);

        // Session Token for test.
        // Config.setToStorage("sessionToken", "4B6D1A79-74ED-4CC8-A91A-5465CA07E4B4");
        // try {
        //     const sessionToken = await Config.initializeConfig();

        //     // if (sessionToken === "") {
        //     // If the first time running, or the sessionToken is blank, send the user back to the login screen.
        //     // TODO: Also check the validity of the token and the expiration, against Google.
        //     if (this.sessionToken === '') {
        //         this.log(5, "Config: initializeConfig: No sessionToken. Sending back to Login.");
        //         const resetAction = NavigationActions.reset({
        //             index: 0,
        //             actions: [NavigationActions.navigate({ routeName: 'Login' })]
        //         });
        //         this.props.navigation.dispatch(resetAction);
        //     }
        //     }

        // if (Config.alreadyLaunched) {  // Check to see if this is the first launch.
        //     if (Config.sessionToken === "") {
        //         this.setState({ loggedIn: false, });
        //     }
        //     else {
        //         this.setState({ loggedIn: true, });
        //     }
        // }
        // else {
        //     this.setState({ SlideShow: true, view: "SplashScreen" });  // If first launch, then set view to "SplashScreen".
        // }

        // }
        // catch (err) {
        //     Config.log(1, "App: componentDidMount: INIT ERROR:", err);
        // }

        // Config.checkStorage('alreadyLaunched')
        //     .then((response) => {
        //         Config.log(5, "App: componentDidMount: checkStorage(alreadyLaunched): then: response:", response);

        //         if (response !== "ok" || response === null || response === undefined) {
        //             this.setState({ SlideShow: true, })
        //         }
        //         else if (response === "ok") {
        //             Config.checkStorage('sessionToken')
        //                 .then((sessionResponse) => {
        //                     Config.log(5, "App: componentDidMount: checkStorage(sessionToken): then: sessionResponse:", sessionResponse);

        //                     if (sessionResponse === "" || sessionResponse === null || sessionResponse === undefined) {
        //                         this.setState({ loggedIn: false, });
        //                     }
        //                     else {
        //                         this.setState({ loggedIn: true, });
        //                     }
        //                 })
        //             this.setState({ SlideShow: false, view: "SplashScreen" });
        //         }
        //         this.allDataComplete();  // Was going to load stuff beforehand, but having problems working out sync issues. So, whatev's.
        //     })
        //     .catch((err) => { console.log("App: Config.checkStorage: ERR: ", err) });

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

        // let currView = (<SplashScreen />);
        // if (SlideShow && dataLoaded) currView = (<FirstStack />);
        // else if (!SlideShow && dataLoaded && !loggedIn) currView = (<MainStack />);
        // else if (!SlideShow && dataLoaded && loggedIn) currView = (<StoreLoginStack />);

        return (
            <View style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }}>
                {/* {(SlideShow && !dataLoaded) ? <SplashScreen />
                    : this.state.view === "AllOffers" && this.state.SlideShow == true ? <FirstStack />
                        : this.state.view === "AllOffers" && this.state.SlideShow == false && this.state.loggedIn == true ? <MainStack />
                            : this.state.view === "AllOffers" && this.state.SlideShow == false && this.state.loggedIn == false ? <StoreLoginStack />
                                : <Error />} */}
                {/* {currView} */}
                <MainStack ref={(navigatorRef) => {
                    Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
                }} />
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
        contentOptions: { activeTintColor: Styles.colors.textBlue }
    });

// const MainStack = createStackNavigator({
//     MainDrawer: {
//         screen: MainDrawer,
//         navigationOptions: { header: null }
//     },
//     Login: {
//         screen: StoreLogin,
//         navigationOptions: { header: null }
//     }
// }, {
//         initialRouteName: 'MainDrawer'
//     });

const MainStack = createStackNavigator({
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
    });

// const StoreLoginStack = createStackNavigator({
//     Login: {
//         screen: StoreLogin,
//         navigationOptions: { header: null }
//     },
//     MainDrawer: {
//         screen: MainDrawer,
//         navigationOptions: { header: null }
//     },
// },
//     {
//         initialRouteName: 'Login'
//     });
