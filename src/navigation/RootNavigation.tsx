import React, {useEffect} from 'react'
import {NavigationContainer, RouteProp} from '@react-navigation/native'
import {
  createStackNavigator,
  StackNavigationProp
} from '@react-navigation/stack'

import Splash from 'src/screens/SplashScreen'
import Carousel from 'src/screens/Carousel'
import Login from 'src/screens/Login'
import EditTemplate, {NewOrExistingTemplate} from 'src/screens/EditTemplate'
import OfferDetail from 'src/screens/OfferDetail'

import MainDrawer from './MainDrawer' // MainDrawer

import {OfferItem} from 'src/damogo-models/OfferItem'
import {StoreProfile} from 'src/damogo-models/StoreProfile'
import Notifications from 'src/services/Notifications'

export type MainStackParamList = {
  Splash: undefined
  SlideShow: undefined
  Login: undefined
  EditTemplate: {templateItem: NewOrExistingTemplate}
  OfferDetail: {
    items: OfferItem[]
    profile: StoreProfile
    refreshList?: () => void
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
        <MainStack.Screen
          name="MainDrawer"
          component={withNotifications(MainDrawer)}
        />
      </MainStack.Navigator>
    </NavigationContainer>
  )
}

export default RootNavgation
type MainStackRoute =
  | 'Splash'
  | 'SlideShow'
  | 'Login'
  | 'EditTemplate'
  | 'OfferDetail'
  | 'MainDrawer'

interface StackScreenProps<R extends MainStackRoute> {
  navigation: StackNavigationProp<MainStackParamList, R>
  route: RouteProp<MainStackParamList, R>
}

const withNotifications = <R extends MainStackRoute>(
  component: (props: StackScreenProps<R>) => JSX.Element
) => (props: StackScreenProps<R>) => {
  useEffect(() => {
    //@ts-ignore
    Notifications.startListeners(props.navigation)
    return () => {
      Notifications.stopListeners()
    }
  }, []) // replaces componentDidMount and componentWillUnmount
  return component(props)
}
