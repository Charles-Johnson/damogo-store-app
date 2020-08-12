import React from 'react'
import {Image, View, StyleSheet, TouchableOpacity} from 'react-native'

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Styles from 'src/config/Styles'

import AllOffers from 'src/screens/AllOffers'
import ScanQR from 'src/screens/ScanQR'
import AllTemplates from 'src/screens/AllTemplates'
import {StoreProfile} from 'src/damogo-models/StoreProfile'
import Config from 'src/config/Config'
import DGText from 'src/damogo-ui/DGText'
import DGSoldOffersBadge from 'src/components/DGSoldOffersBadge'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import {useNavigation, CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from '.'
import {MainDrawerParamList} from './MainDrawer'
import {DrawerNavigationProp} from '@react-navigation/drawer'

export type HomeTabNavStackParentParams = CompositeNavigationProp<
  StackNavigationProp<MainStackParamList>,
  DrawerNavigationProp<MainDrawerParamList>
>

export type HomeTabNavStackParamList = {
  AllOffers: {profile: StoreProfile}
  ScanQR: {profile: StoreProfile}
  AllTemplates: {profile: StoreProfile}
}
const TabNav = createBottomTabNavigator<HomeTabNavStackParamList>()

const HomeTabNavStack = () => {
  const navigation = useNavigation()
  return (
    <TabNav.Navigator
      tabBarOptions={{
        activeTintColor: Styles.colors.darkBlue2,
        inactiveTintColor: Styles.colors.textWhite,
        showLabel: false,
        // safeAreaInset: {bottom: 'never', top: 'never'},
        labelStyle: {
          fontFamily: Styles.fonts.awesomeSolid,
          fontSize: 20
        },
        tabStyle: {
          justifyContent: 'center',
          alignItems: 'center'
        },
        style: {
          height: scaledSize(55, {maxDiff: 6}),
          backgroundColor: Styles.colors.headerBackground
        }
      }}
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color}): JSX.Element | undefined => {
          switch (route.name) {
            case 'AllOffers':
              return (
                <View
                  style={{
                    marginBottom: -10
                  }}>
                  <DGText style={[styles.allOffers, {color}]}>
                    {'\uf015'}
                  </DGText>
                  <DGSoldOffersBadge />
                </View>
              )
            case 'ScanQR':
              return (
                <TouchableOpacity
                  style={styles.scanButton}
                  onPress={() => {
                    const {profile} = Config
                    profile && navigation.navigate('ScanQR', {profile})
                  }}>
                  <DGText style={[styles.scanButtonText, {color}]}>
                    {'\uf029'}
                  </DGText>
                </TouchableOpacity>
              )
            case 'AllTemplates':
              return (
                <TouchableOpacity
                  style={{marginBottom: -10}}
                  onPress={() => {
                    const {profile} = Config
                    profile && navigation.navigate('AllTemplates', {profile})
                  }}>
                  <Image
                    style={styles.allTemplatesImg}
                    source={
                      focused
                        ? Config.images.tabBarMenuBlack
                        : Config.images.tabBarMenuWhite
                    }
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              )
          }
        }
      })}>
      <TabNav.Screen
        name="AllOffers"
        component={AllOffers}
        initialParams={{profile: Config.profile}}
      />
      <TabNav.Screen
        name="ScanQR"
        component={ScanQR}
        initialParams={{profile: Config.profile}}
      />
      <TabNav.Screen
        name="AllTemplates"
        component={AllTemplates}
        initialParams={{profile: Config.profile}}
      />
    </TabNav.Navigator>
  )
}

export default HomeTabNavStack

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
