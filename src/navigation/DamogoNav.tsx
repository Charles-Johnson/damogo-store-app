import React from 'react'
import {Text, TextStyle} from 'react-native'

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Styles from 'src/config/Styles'

import AllOffers from 'src/screens/AllOffers'
import ScanQR from 'src/screens/ScanQR'
import AllTemplates from 'src/screens/AllTemplates'

import StoreListActive from 'assets/svgs/stores-list-fill.svg'
import StoreListInactive from 'assets/svgs/stores-list-line.svg'
import FavouriteActive from 'assets/svgs/heart-fill.svg'
import FavouriteInactive from 'assets/svgs/heart-line.svg'
import MapActive from 'assets/svgs//map-pin-fill.svg'
import MapInactive from 'assets/svgs/map-pin-line.svg'
import {StoreProfile} from 'src/damogo-models/StoreProfile'

export type DamogoTabNavParamList = {
  AllOffers: {profile: StoreProfile}
  ScanQR: {profile: StoreProfile}
  AllTemplates: {profile: StoreProfile}
}
const TabNav = createBottomTabNavigator<DamogoTabNavParamList>()

const DamogoNav = () => (
  <TabNav.Navigator
    tabBarOptions={{
      activeTintColor: Styles.colors.medBlue1,
      inactiveTintColor: Styles.colors.midGrey3,
      // inactiveTintColor: Styles.colors.midGrey4,
      showLabel: false,
      tabStyle: {
        justifyContent: 'center',
        alignItems: 'center'
      }
    }}
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color}): JSX.Element | undefined => {
        switch (route.name) {
          case 'AllOffers':
            return (
              <>
                {focused ? <StoreListActive /> : <StoreListInactive />}
                <Text style={getStyle(color)}>All Offers</Text>
                {/* <Text style={getStyle(color)}>{Config.i18n('listTab')}</Text> */}
              </>
            )
          case 'ScanQR':
            return (
              <>
                {focused ? <MapActive /> : <MapInactive />}
                <Text style={getStyle(color)}>Scan QR</Text>
                {/* <Text style={getStyle(color)}>{Config.i18n('mapTab')}</Text> */}
              </>
            )
          case 'AllTemplates':
            return (
              <>
                {focused ? <FavouriteActive /> : <FavouriteInactive />}
                <Text style={getStyle(color)}>All Templates</Text>
              </>
            )
        }
      }
    })}>
    <TabNav.Screen name="AllOffers" component={AllOffers} />
    <TabNav.Screen name="ScanQR" component={ScanQR} />
    <TabNav.Screen name="AllTemplates" component={AllTemplates} />
  </TabNav.Navigator>
)
export default DamogoNav

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
