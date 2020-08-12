import React from 'react'
import {createDrawerNavigator} from '@react-navigation/drawer'

import SideDrawer from 'src/screens/SideDrawer' // MainDrawer
import ProfileSettings from 'src/screens/ProfileSettings'
import SettingsScreen from 'src/screens/SettingsScreen'
import CustomerSupport from 'src/screens/CustomerSupport'
import HowToUse from 'src/screens/HowToUse'
import FaqScreen from 'src/screens/Faq'
import SignOut from 'src/screens/SignOut'
import SuppliesOrderHistory from 'src/screens/SuppliesOrderHistory'
import SuppliesReorder from 'src/screens/SuppliesReorder'
import TermsConditions from 'src/screens/TermsConditions'
import CloseAll from 'src/screens/CloseAll'
import HomeTabNavStack from './HomeTabNavStack'

export type MainDrawerParamList = {
  HomeTabNavStack: {}
  ProfileSettings: {name: string}
  Settings: {name: string}
  SuppliesReorder: {name: string}
  SuppliesOrderHistory: {name: string}
  CustomerSupport: {name: string}
  HowToUse: {name: string}
  Faq: {name: string}
  TermsConditions: {name: string}
  CloseAll: {}
  SignOut: {}
}
const Drawer = createDrawerNavigator<MainDrawerParamList>()

const MainDrawer = () => {
  return (
    <Drawer.Navigator
      drawerStyle={{
        backgroundColor: '#c6cbef',
        width: 240
      }}
      drawerContent={props => <SideDrawer {...props} />}>
      <Drawer.Screen name="HomeTabNavStack" component={HomeTabNavStack} />
      <Drawer.Screen name="ProfileSettings" component={ProfileSettings} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name="SuppliesReorder" component={SuppliesReorder} />
      <Drawer.Screen
        name="SuppliesOrderHistory"
        component={SuppliesOrderHistory}
      />
      <Drawer.Screen name="CustomerSupport" component={CustomerSupport} />
      <Drawer.Screen name="HowToUse" component={HowToUse} />
      <Drawer.Screen name="Faq" component={FaqScreen} />
      <Drawer.Screen name="TermsConditions" component={TermsConditions} />
      <Drawer.Screen name="CloseAll" component={CloseAll} />
      <Drawer.Screen name="SignOut" component={SignOut} />
    </Drawer.Navigator>
  )
}
export default MainDrawer
