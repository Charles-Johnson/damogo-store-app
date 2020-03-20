import React from 'react'
import {View, Text} from 'react-native'

export default class SoldNotifications extends React.Component {
  static navigationOptions = {
    drawerLabel: 'Sold Items'
  }

  render() {
    return (
      <View
        style={{
          flex: 1,
          paddingTop: 100,
          alignItems: 'center',
          backgroundColor: '#34495e'
        }}>
        <Text style={{color: 'white', fontSize: 15}}>Sold Notifications</Text>
      </View>
    )
  }
}
