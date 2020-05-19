import React from 'react'
import {View, Text, Button} from 'react-native'
import {
  createStackNavigator,
  StackActions,
  NavigationActions
} from 'react-navigation' // Version can be specified in package.json
import Config from './components/common/Config'
import Styles from './components/common/Styles'
import DateTimePickerIntl from './components/common/DateTimePickerIntl'

class HomeScreen extends React.Component {
  render() {
    Config.log(5, 'Hey')
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: Styles.colors.backgroundWhite
        }}>
        <Text>Welcome to Home Screen</Text>
        <Button
          title="Go to Details"
          onPress={() => {
            this.props.navigation.dispatch(
              StackActions.reset({
                index: 0,
                actions: [NavigationActions.navigate({routeName: 'Details'})]
              })
            )
          }}
        />
      </View>
    )
  }
}

class DetailsScreen extends React.Component {
  render() {
    return (
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Text>Details Screen</Text>
      </View>
    )
  }
}

export default createStackNavigator(
  {
    Home: {
      screen: HomeScreen
    },
    Details: {
      screen: DetailsScreen
    }
  },
  {
    initialRouteName: 'Home'
  }
)
