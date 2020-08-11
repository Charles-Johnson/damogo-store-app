import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'

// For MainStack
import Splash from 'src/screens/SplashScreen'
import Carousel from 'src/screens/Carousel'
import Login from 'src/screens/Login'
import EditTemplate from 'src/screens/EditTemplate'
import OfferDetail from 'src/screens/OfferDetail'

// For MainDrawer
import SideDrawer from 'src/screens/SideDrawer' // MainDrawer
import ProfileSettings from 'src/screens/ProfileSettings'
import SettingsScreen from 'src/screens/SettingsScreen'
import CustomerSupport from 'src/screens/CustomerSupport'
import HowToUse from 'src/screens/HowToUse'
import Faq from 'src/screens/Faq'
import SignOut from 'src/screens/SignOut'

import DamogoNav from './DamogoNav'
import {ProductType, Template} from 'src/damogo-models/Template'
import {OfferItem} from 'src/damogo-models/OfferItem'
import {StoreProfile} from 'src/damogo-models/StoreProfile'

export type TabNavRoute = 'AllStoresList' | 'StoresMap' | 'AllFavorites'

type NewOrExistingTemplate = {product_type: ProductType} | Template

export type MainStackParamList = {
  Splash: {}
  Carousel: {}
  Login: {}
  Signup: {}
  DamogoNav: {screen: TabNavRoute}
  EditTemplate: {templateItem: NewOrExistingTemplate}
  OfferDetail: {
    items: OfferItem[]
    profile: StoreProfile
  }
  SideDrawer: {}
  ProfileSettings: {name: string}
  SettingsScreen: {name: string}
  CustomerSupport: {name: string}
  HowToUse: {name: string}
  Faq: {name: string}
  SignOut: {forceLogOut?: boolean}
}
const MainStack = createStackNavigator<MainStackParamList>()

const RootNavgation = () => {
  return (
    <MainStack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <MainStack.Screen name="Splash" component={Splash} />
      <MainStack.Screen name="Carousel" component={Carousel} />
      <MainStack.Screen name="Login" component={Login} />
      <MainStack.Screen name="DamogoNav" component={DamogoNav} />
      <MainStack.Screen name="EditTemplate" component={EditTemplate} />
      <MainStack.Screen name="OfferDetail" component={OfferDetail} />
      <MainStack.Screen name="SideDrawer" component={SideDrawer} />
      <MainStack.Screen name="ProfileSettings" component={ProfileSettings} />
      <MainStack.Screen name="SettingsScreen" component={SettingsScreen} />
      <MainStack.Screen name="CustomerSupport" component={CustomerSupport} />
      <MainStack.Screen name="HowToUse" component={HowToUse} />
      <MainStack.Screen name="Faq" component={Faq} />
      <MainStack.Screen name="SignOut" component={SignOut} />
    </MainStack.Navigator>
  )
}
export default () => {
  return (
    <NavigationContainer>
      <RootNavgation />
    </NavigationContainer>
  )
}
