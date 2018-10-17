import React, { Component } from 'react';
import {Platform, StyleSheet, Text, View, AsyncStorage} from 'react-native';
import {DrawerNavigator, TabNavigator, createBottomTabNavigator} from 'react-navigation'


import SplashScreen from './SplashScreen';
import HomeStoreUploads from './HomeStoreUploads';
import StoreLogin from './Login';
import FirstLaunch from './FirstLaunch';
import Config from './services/config';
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
  constructor(){
    super();
    this.state = {
      view:"SplashScreen",
      firstLaunch:null
    }
  }

  componentDidMount(){

      var updateStatus = Config.updateStorage("alreadyLaunched", true)
      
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
    
      //await
    setTimeout(()=>{
      if(true){
        this.setState({
          view:"Home"
        })
      }
    }, 1000);
    
    
  }
  render() {

    return (
      this.state.view === "SplashScreen" ? <SplashScreen/> 
        : this.state.view === "Home" && this.state.firstLaunch == true ? <FirstLaunch/> 
          : this.state.view === "Home" && this.state.firstLaunch == false ? <MainDrawer/> 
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
  CustomerSupport:{
    screen: CustomerSupport,
  },
  HowToUse:{
    screen: HowToUse,
  },
  Faq:{
    screen: Faq
  },
  Disclaimer:{
    screen: Disclaimer
  },
  SignOut:{
    screen: SignOut,
  },
  Tab: {
    screen: TabsScreen
  }
}, {
  initialRouteName: 'Tab',
  order:['Settings', 'ReorderSupplies', 'SuppliesOrderHistory', 'CustomerSupport', 'HowToUse', 'Faq', 'Disclaimer', 'SignOut', 'Tab'],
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
