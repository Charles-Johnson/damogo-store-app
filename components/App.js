import React, { Component } from 'react';
import { Platform, StyleSheet, Text, View, AsyncStorage } from 'react-native';
import { DrawerNavigator, TabNavigator, createBottomTabNavigator } from 'react-navigation'

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

import SplashScreen from './SplashScreen';
import HomeStoreUploads from './HomeStoreUploads';
import StoreLogin from './Login';
import FirstLaunch from './FirstLaunch';
import SettingsScreen from './SettingsScreen';
import ReorderSupplies from './ReorderSupplies';
import SuppliesOrderHistory from './SuppliesOrderHistory';
import CustomerSupport from './CustomerSupport';
import Faq from './Faq';
import Disclaimer from './Disclaimer';
import SignOut from './SignOut';
import HowToUse from './HowToUse';
import FoodIsGone from './FoodIsGone';
import OfferPage from './OfferPage';
import SoldNotifications from './SoldNotifications'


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
        ApiConn.getListOfUploads(new Date(), Object.keys(Config.itemStates));

        // await
        setTimeout(() => {
            this.setState({ view: "Home" });
        }, 1000);
    }

    render() {
        return (
            this.state.view === "SplashScreen" ? <SplashScreen />
                : this.state.view === "Home" && this.state.firstLaunch == true ? <FirstLaunch />
                    : this.state.view === "Home" && this.state.firstLaunch == false ? <MainDrawer />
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

const MainDrawer = DrawerNavigator({
    ReorderSupplies: {
        screen: ReorderSupplies
    },
    Settings: {
        screen: SettingsScreen,
    },
    SuppliesOrderHistory: {
        screen: SuppliesOrderHistory,
    },
    CustomerSupport: {
        screen: CustomerSupport,
    },
    HowToUse: {
        screen: HowToUse,
    },
    Faq: {
        screen: Faq
    },
    Disclaimer: {
        screen: Disclaimer
    },
    SignOut: {
        screen: SignOut,
    },
    Tab: {
        screen: TabsScreen
    }
}, {
        initialRouteName: 'Tab',
        order: ['Settings', 'ReorderSupplies', 'SuppliesOrderHistory', 'CustomerSupport', 'HowToUse', 'Faq', 'Disclaimer', 'SignOut', 'Tab'],
        contentOptions: {
            activeTintColor: '#e91e63',
        }
    });













// const hamburgerIcon = ({ navigation }) => ({
//   headerLeft:
//       <TouchableOpacity
//           onPress={() => navigation.navigate('DrawerToggle')}
//           style={{
//               height: '100%',
//               width: 60,
//               // marginLeft: 10,
//               justifyContent: 'center',
//               alignItems: 'center',
//               // borderWidth: 1, borderColor: 'red',
//           }}
//       >
//           <Text style={{ fontFamily: 'FontAwesome', fontSize: 25, }} ></Text>
//       </TouchableOpacity>
// });
