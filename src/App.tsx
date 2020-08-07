import React, {Component} from 'react'
import {
  View,
  YellowBox,
  Image,
  SafeAreaView,
  Platform,
  TouchableOpacity,
  StyleSheet,
  StatusBar
} from 'react-native'

import {
  // @ts-ignore
  createDrawerNavigator,
  // @ts-ignore
  createStackNavigator,
  // @ts-ignore
  createBottomTabNavigator
} from 'react-navigation'
// import firebase from 'react-native-firebase';

import Config from './config/Config'
import Styles from './config/Styles'

// For MainStack
import SplashScreen from './screens/SplashScreen'
import Login, {Navigation} from './screens/Login'
import SlideShow from './screens/Carousel'
import SideDrawer from './screens/SideDrawer'
import EditTemplate from './screens/EditTemplate'
import ScanQR from './screens/ScanQR'
import OfferDetail from './screens/OfferDetail'
import SuppliesConfirmation from './screens/SuppliesConfirmation'
// For SideDrawer
import ProfileSettings from './screens/ProfileSettings'
import SuppliesReorder from './screens/SuppliesReorder'
import SuppliesOrderHistory from './screens/SuppliesOrderHistory'
import SettingsScreen from './screens/SettingsScreen'
import CustomerSupport from './screens/CustomerSupport'
import HowToUse from './screens/HowToUse'
import Faq from './screens/Faq'
import TermsConditions from './screens/TermsConditions'
import SignOut from './screens/SignOut'

// For HomeStack
import AllOffers from './screens/AllOffers'
import AllTemplates from './screens/AllTemplates'
import CloseAll from './screens/CloseAll'

import DGSoldOffersBadge from './components/DGSoldOffersBadge'
import DGText from './components/DGTextStore'

import Notifications from './services/Notifications'
import {scaledSize} from './damogo-ui/sizeUtils'
import {StoreProfile} from './damogo-models/StoreProfile'

YellowBox.ignoreWarnings([
  'Remote debugger is in a background tab', // This one is just annoying.
  'Warning: isMounted(...) is deprecated' // This one might be a version thing within react-native and/or react-navigation.
  // "Possible Unhandled Promise Rejection"  // These should be fixed.
])
if (!__DEV__) {
  // override console logs in production
  console.log = (..._args: any) => {}
  console.error = (..._args: any) => {}
  console.info = (..._args: any) => {}
  console.warn = (..._args: any) => {}
}
export default class App extends Component {
  componentDidMount() {
    Notifications.startListeners()
  }

  componentWillUnmount() {
    Notifications.stopListeners()
  }

  // Trying to catch errors... not sure if this works?
  static getDerivedStateFromError(error: Error) {
    Config.log(3, 'App: componentDidCatch: error:', error)
  }

  render() {
    Config.log(5, 'App: render.')

    if (Platform.OS === 'ios') {
      return (
        <SafeAreaView style={{flex: 1}}>
          <StatusBar
            backgroundColor={Styles.colors.medBlue1}
            barStyle={'dark-content'}
          />
          <MainStack
            ref={(navigatorRef: null | {_navigation: Navigation<{}>}) => {
              Config.mainNavigation = navigatorRef && navigatorRef._navigation // So we can get the top level navigator from deeply nested Stacks.
            }}
          />
        </SafeAreaView>
      )
    } else {
      return (
        <View style={styles.androidWrapper}>
          <MainStack
            ref={(navigatorRef: null | {_navigation: Navigation<{}>}) => {
              Config.mainNavigation = navigatorRef && navigatorRef._navigation // So we can get the top level navigator from deeply nested Stacks.
            }}
          />
        </View>
      )
    }
  }
}

// Only renders the screen if the user is logged in and therefore has a profile
// in Config. The store profile can be accessed through the navigation prop
// instead of directly through Config where it may be undefined
const withProfile = (
  screen: (props: {
    navigation: Navigation<{profile: StoreProfile}>
  }) => JSX.Element
): ((props: {navigation: Navigation<{}>}) => JSX.Element | null) => {
  return props => {
    const {profile} = Config
    if (profile) {
      // pretend navigation already has a profile param
      const navigation = props.navigation as Navigation<{profile: StoreProfile}>
      // Now it actually has - back to type safety please!
      navigation.state.params = {profile}
      return screen({navigation})
    } else {
      return null
    }
  }
}

// These Navigators need to be created in reverse order of appearance!
const HomeStack = createBottomTabNavigator(
  {
    AllOffers: {
      screen: withProfile(AllOffers),
      navigationOptions: {
        // tabBarLabel: '\uf015',
        tabBarIcon: ({tintColor}: {tintColor: string}) => (
          <View>
            <DGText style={[styles.allOffers, {color: tintColor}]}>
              {'\uf015'}
            </DGText>
            <DGSoldOffersBadge />
          </View>
        )
      }
    },
    ScanQR: {
      screen: withProfile(ScanQR),
      navigationOptions: ({
        navigation
      }: {
        navigation: Navigation<{}> | null | undefined
      }) => {
        // tabBarLabel: '\uf029',
        return {
          tabBarIcon: ({tintColor}: {tintColor: string}) => (
            <TouchableOpacity
              style={styles.scanButton}
              onPress={() => {
                const {profile} = Config
                navigation &&
                  profile &&
                  navigation.navigate('ScanQR', {profile})
              }}>
              <DGText style={[styles.scanButtonText, {color: tintColor}]}>
                {'\uf029'}
              </DGText>
            </TouchableOpacity>
          )
        }
      }
    },
    AllTemplates: {
      screen: withProfile(AllTemplates),
      navigationOptions: ({
        navigation
      }: {
        navigation: Navigation<{}> | null | undefined
      }) => ({
        tabBarIcon: ({focused}: {focused: boolean}) => {
          let thisIcon = Config.images.tabBarMenuWhite
          if (focused) {
            thisIcon = Config.images.tabBarMenuBlack
          }
          return (
            <TouchableOpacity
              onPress={() => {
                const {profile} = Config
                navigation &&
                  profile &&
                  navigation.navigate('AllTemplates', {profile})
              }}>
              <Image
                style={styles.allTemplatesImg}
                source={thisIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )
        }
      })
    }
  },
  {
    initialRouteName: 'AllOffers',
    tabBarOptions: {
      activeTintColor: Styles.colors.darkBlue2,
      inactiveTintColor: Styles.colors.textWhite,
      showLabel: false,
      safeAreaInset: {bottom: 'never', top: 'never'},
      // showIcon: false,
      labelStyle: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20
        // backgroundColor: 'green',
      },
      tabStyle: {
        justifyContent: 'center',
        alignItems: 'center'
        // width: 100,
        // backgroundColor: 'red',
      },
      style: {
        height: scaledSize(55, {maxDiff: 6}),
        backgroundColor: Styles.colors.headerBackground
      }
    }
    // You can create a fake Tab and Screen above (or use a random Component), and then use the tabBarOnPress to prevent
    // any navigation from going there.
    // navigationOptions: ({ navigation }) => ({
    //     tabBarOnPress: () => {
    //         // Config.log(5, "App: createBottomTabNavigator: navigationOptions: tabBarOnPress: navigation: ", navigation);
    //         if (navigation.state.routeName === "GoesNowhere") {
    //             // Do something?
    //         }
    //         else {
    //             navigation.navigate(navigation.state.routeName);
    //         }
    //     },
    // }),
  }
)

const MainDrawer = createDrawerNavigator(
  {
    OffersTabs: {
      screen: HomeStack,
      navigationOptions: {
        drawerLabel: 'drawerItemOffersTabs'
      }
    },
    ProfileSettings: {
      screen: ProfileSettings,
      navigationOptions: {
        drawerLabel: 'drawerItemProfile'
      }
    },
    Settings: {
      screen: SettingsScreen,
      navigationOptions: {
        drawerLabel: 'drawerItemSettings'
      }
    },
    SuppliesReorder: {
      screen: SuppliesReorder,
      navigationOptions: {
        drawerLabel: 'drawerItemSuppliesReorder'
      }
    },
    SuppliesOrderHistory: {
      screen: SuppliesOrderHistory,
      navigationOptions: {
        drawerLabel: 'drawerItemSuppliesHistory'
      }
    },
    CustomerSupport: {
      screen: CustomerSupport,
      navigationOptions: {
        drawerLabel: 'drawerItemCustomerSupport'
      }
    },
    HowToUse: {
      screen: HowToUse,
      navigationOptions: {
        drawerLabel: 'drawerItemHowToUse'
      }
    },
    Faq: {
      screen: Faq,
      navigationOptions: {
        drawerLabel: 'drawerItemFaq'
      }
    },
    TermsConditions: {
      screen: TermsConditions,
      navigationOptions: {
        drawerLabel: 'drawerItemTermsConditions'
      }
    },
    CloseAll: {
      screen: CloseAll,
      navigationOptions: {
        drawerLabel: 'drawerItemCloseAll'
      }
    },
    SignOut: {
      screen: SignOut,
      navigationOptions: {
        drawerLabel: 'drawerItemSignOut'
      }
    }
  },
  {
    contentComponent: SideDrawer
  }
)

const MainStack = createStackNavigator(
  {
    SplashScreen,
    SlideShow,
    Login,
    MainDrawer,
    EditTemplate,
    // ScanQR,
    OfferDetail,
    SuppliesConfirmation
  },
  {
    initialRouteName: 'SplashScreen',
    headerMode: 'none'
  }
)
const styles = StyleSheet.create({
  androidWrapper: {flex: 1, backgroundColor: Styles.colors.backgroundWhite},
  allOffers: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20
  },
  scanButton: {
    backgroundColor: Styles.colors.lightBlue1,
    width: scaledSize(80, {maxDiff: 6}),
    height: scaledSize(80, {maxDiff: 6}),
    borderRadius: scaledSize(40, {maxDiff: 3}),
    borderWidth: 2,
    // transform: [{translateY: -10}],
    borderColor: Styles.colors.backgroundWhite,
    justifyContent: 'center',
    alignItems: 'center'
  },
  scanButtonText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25
  },
  allTemplatesImg: {
    width: scaledSize(30, {maxDiff: 4}),
    height: scaledSize(30, {maxDiff: 4})
  }
})
