import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'

// For MainStack
import Splash from 'src/screens/SplashScreen'
import Carousel from 'src/screens/Carousel'
import Login from 'src/screens/Login'
import EditTemplate from 'src/screens/EditTemplate'
import OfferDetail from 'src/screens/OfferDetail'

import MainDrawer from './MainDrawer' // MainDrawer

import {ProductType, Template} from 'src/damogo-models/Template'
import {OfferItem} from 'src/damogo-models/OfferItem'
import {StoreProfile} from 'src/damogo-models/StoreProfile'
import {Text, View} from 'react-native'

type NewOrExistingTemplate = {product_type: ProductType} | Template

export type MainStackParamList = {
  Splash: {}
  SlideShow: {}
  Login: {}
  EditTemplate: {templateItem: NewOrExistingTemplate}
  OfferDetail: {
    items: OfferItem[]
    profile: StoreProfile
  }
  MainDrawer: {}
}
const MainStack = createStackNavigator<MainStackParamList>()

const RootNavgation = () => {
  return (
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
  )
}
export default () => {
  return (
    <NavigationContainer>
      <RootNavgation />
    </NavigationContainer>
  )
}

export const Example = () => {
  return (
    <View>
      <Text>Hi man</Text>
    </View>
  )
}
