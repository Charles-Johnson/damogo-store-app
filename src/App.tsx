import React from 'react'
import {YellowBox, StatusBar} from 'react-native'
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context'

import RootNavigation from './navigation/RootNavigation'
import Config from './config/Config'
import Styles from './config/Styles'

YellowBox.ignoreWarnings([
  'Remote debugger is in a background tab' // This one is just annoying.
])

export default () => {
  Config.log(5, 'App: render.')
  return (
    <SafeAreaProvider>
      <StatusBar
        backgroundColor={Styles.colors.medBlue1}
        barStyle={'light-content'}
      />
      <RootNavigation />
    </SafeAreaProvider>
  )
}
