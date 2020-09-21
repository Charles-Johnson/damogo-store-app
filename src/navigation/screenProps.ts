import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DrawerNavigationProp} from '@react-navigation/drawer'
import {RouteProp, CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {HomeTabNavStackParamList} from './HomeTabNavStack'
import {MainDrawerParamList} from './MainDrawer'
import {MainStackParamList} from './RootNavigation'

export type MainStackRoute =
  | 'Splash'
  | 'SlideShow'
  | 'Login'
  | 'EditTemplate'
  | 'OfferDetail'
  | 'MainDrawer'

export type MainDrawerkRoute =
  | 'HomeTabNavStack'
  | 'ProfileSettings'
  | 'Settings'
  | 'CustomerSupport'
  | 'HowToUse'
  | 'TermsConditions'
  | 'CloseAll'
  | 'SignOut'

export type HomeTabNavStackRoute = 'AllOffers' | 'ScanQR' | 'AllTemplates'

export interface MainStackScreenProps<R extends MainStackRoute> {
  navigation: StackNavigationProp<MainStackParamList, R>
  route: RouteProp<MainStackParamList, R>
}

export interface MainDrawerScreenProps<R extends MainDrawerkRoute> {
  navigation: CompositeNavigationProp<
    DrawerNavigationProp<MainDrawerParamList, R>,
    StackNavigationProp<MainStackParamList>
  >
  route: RouteProp<MainDrawerParamList, R>
}

export interface HomeTabNavStackSceenProps<R extends HomeTabNavStackRoute> {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<HomeTabNavStackParamList, R>,
    CompositeNavigationProp<
      DrawerNavigationProp<MainDrawerParamList>,
      StackNavigationProp<MainStackParamList>
    >
  >
  route: RouteProp<HomeTabNavStackParamList, R>
}
