import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'

import Splash from 'src/screens/SplashScreen'
import Carousel from 'src/screens/Carousel'
import Login from 'src/screens/Login'
import EditTemplate, {NewOrExistingTemplate} from 'src/screens/EditTemplate'
import OfferDetail from 'src/screens/OfferDetail'

import MainDrawer from './MainDrawer' // MainDrawer

import {OfferItem} from 'src/damogo-models/OfferItem'
import {StoreProfile} from 'src/damogo-models/StoreProfile'

export type MainStackParamList = {
  Splash: undefined
  SlideShow: undefined
  Login: undefined
  EditTemplate: {templateItem: NewOrExistingTemplate}
  OfferDetail: {
    items: OfferItem[]
    profile: StoreProfile
  }
  MainDrawer: undefined
}
const MainStack = createStackNavigator<MainStackParamList>()

const RootNavgation = () => {
  return (
    <NavigationContainer>
      <MainStack.Navigator
        initialRouteName="Splash"
        screenOptions={{headerShown: false}}>
        <MainStack.Screen name="Splash" component={Splash} />
        <MainStack.Screen name="SlideShow" component={Carousel} />
        <MainStack.Screen name="Login" component={Login} />
        <MainStack.Screen name="EditTemplate" component={EditTemplate} />
        <MainStack.Screen name="OfferDetail" component={OfferDetail} />
        <MainStack.Screen name="MainDrawer" component={MainDrawer} />
      </MainStack.Navigator>
    </NavigationContainer>
  )
}

export default RootNavgation
