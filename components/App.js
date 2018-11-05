import React, { Component } from 'react';
import {Platform, StyleSheet, Text, View, AsyncStorage, YellowBox, TouchableOpacity} from 'react-native';
import {createDrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'


import SplashScreen from './SplashScreen';
import HomeStoreUploads from './HomeStoreUploads';
import StoreLogin from './Login';
import FirstLaunch from './_Carousel';
import Config from './services/config';
import SignOut from './SignOut';
import FoodIsGone from './FoodIsGone';
import OfferPage from './OfferPage';
import SoldNotifications from './SoldNotifications';
import {SettingsScreenStackNav} from './SettingsScreen';
import {ReorderSuppliesStackNav} from './ReorderSupplies';
import {SuppliesOrderHistoryStackNav} from './SuppliesOrderHistory';
import {CustomerSupportStackNav} from './CustomerSupport';
import {HowToUseStackNav} from './HowToUse';
import {FaqStackNav} from './Faq';
import {DisclaimerStackNav} from './Disclaimer';

YellowBox.ignoreWarnings([
  "Warning: isMounted(...) is deprecated",
  "Possible Unhandled Promise Rejection"
]);


export default class App extends Component {
  constructor(props){
    super(props);
    this.state = {
      view:"SplashScreen",
      firstLaunch:null,
      userStatus:false
    }
  }

  componentDidMount(){

      var updateStatus = Config.updateStorage("alreadyLaunched", true)
      var userStatusVar = Config.signedIn()
      this.setState({
        view:"SplashScreen"
      });
      if (updateStatus === 'created'){
        this.setState({
          firstLaunch:true
        });
      }
      else{
        this.setState({
          firstLaunch:false
        });
      }
      
        this.setState({
          userStatus:userStatusVar
        });
      // console.log('status: ', this.state.userStatus);
      // console.log('statusVar: ', userStatusVar);

      
      //await
    setTimeout(()=>{
      if(true){
        this.setState({
          view:"Home"
        })
      }
    }, 100);
    
    
  }

  render() {

    return (
      this.state.view === "SplashScreen" ? <SplashScreen/> 
        : this.state.view === "Home" && this.state.firstLaunch == true ? <FirstLaunch/> 
          : this.state.view === "Home" && this.state.firstLaunch == false ? <MainDrawer />
          // : this.state.view === "Home" && this.state.firstLaunch == false && this.state.userStatus == true ? <MainDrawer />
            // : this.state.view === "Home" && this.state.firstLaunch == false  ? <StoreLogin /> 
              : <Error/>
      
    )
  }
}

const TabsScreen = createBottomTabNavigator({
  FoodIsGone: {
    screen: FoodIsGone
  },
  Home: {
    screen: HomeStoreUploads
  },
  OfferPage: {
    screen: OfferPage
  },
  SoldNotifications: {
    screen: SoldNotifications
  }
}, {
  initialRouteName: 'Home',
  order:['FoodIsGone', 'Home', 'OfferPage', 'SoldNotifications'],
  contentOptions: {
    activeTintColor: '#e91e63',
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
  CustomerSupport:{
    screen: CustomerSupportStackNav,
  },
  HowToUse:{
    screen: HowToUseStackNav,
  },
  Faq:{
    screen: FaqStackNav
  },
  Disclaimer:{
    screen: DisclaimerStackNav
  },
  SignOut:{
    screen: SignOut,
  },
  Tab: {
    screen: TabsScreen,
  }
}, {
  initialRouteName: 'Tab',
  order:['Settings', 'ReorderSupplies', 'SuppliesOrderHistory', 'CustomerSupport', 'HowToUse', 'Faq', 'Disclaimer', 'SignOut', 'Tab'],
  drawerToggleRoute:'DrawerToggle',
  contentOptions: {
    activeTintColor: '#e91e63',
  }
});

