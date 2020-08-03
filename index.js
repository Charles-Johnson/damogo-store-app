import React from 'react'
import {AppRegistry} from 'react-native'
import App from './components/App'
import {name as appName} from './app.json'

import codePush from 'react-native-code-push'

import Config from './components/common/Config'
import {ApolloProvider} from '@apollo/client'
import client from './apollo/client'

const codePushOptions = {
  updateDialog: {
    appendReleaseDescription: false,
    descriptionPrefix: Config.i18n('updateDescriptionPrefix'),
    mandatoryContinueButtonLabel: Config.i18n(
      'updateMandatoryContinueButtonLabel'
    ),
    mandatoryUpdateMessage: Config.i18n('updateMandatoryUpdateMessage'),
    optionalIgnoreButtonLabel: Config.i18n('updateOptionalIgnoreButtonLabel'),
    optionalInstallButtonLabel: Config.i18n('updateOptionalInstallButtonLabel'),
    optionalUpdateMessage: Config.i18n('updateOptionalUpdateMessage'),
    title: Config.i18n('updateTitle')
  },
  checkFrequency: codePush.CheckFrequency.ON_APP_START, // Default is codePush.CheckFrequency.ON_APP_START
  installMode: codePush.InstallMode.IMMEDIATE, // Default is codePush.InstallMode.ON_NEXT_RESTART
  mandatoryInstallMode: codePush.InstallMode.IMMEDIATE // Default is codePush.InstallMode.IMMEDIATE
}

let MyApp = codePush(codePushOptions)(App)

const AppWithApollo = () => (
  <ApolloProvider client={client}>
    <MyApp />
  </ApolloProvider>
)

AppRegistry.registerComponent(appName, () => AppWithApollo)
