import {Platform} from 'react-native'

import firebase from 'react-native-firebase'

import Config from '../config/Config'

class Notifications {
  notificationDisplayedListener: () => void = () => {}
  notificationListener: () => void = () => {}
  notificationOpenedListener: () => void = () => {}
  async getDeviceToken() {
    Config.log(3, 'Notifications: getDeviceToken.')

    let newToken = null
    let enabled = false

    try {
      // Check for permissions.
      enabled = await firebase.messaging().hasPermission()
      Config.log(
        5,
        'Notifications: getDeviceToken hasPermission: enabled:',
        enabled
      )
    } catch (error) {
      Config.log(5, 'Notifications: getDeviceToken hasPermission: ERROR', error)
    }

    if (!enabled) {
      // If persmissions is still not accepted, ask for it.
      try {
        await firebase.messaging().requestPermission()
        Config.log(
          5,
          'Notifications: getDeviceToken requestPermission: ACCEPTED'
        )
      } catch (error) {
        // User has rejected permissions
        Config.log(
          1,
          'Notifications: getDeviceToken requestPermission: REJECTED',
          error
        )
      }
    }

    // Channel will be used by scheduled notifications. And maybe act as a default channel.
    if (Platform.OS === 'android') {
      const damogoChannel = new firebase.notifications.Android.Channel(
        'damogopartner-general',
        'Damogo Partner',
        firebase.notifications.Android.Importance.Max
      )
        .setDescription('Damogo partner general notifications.')
        .enableLights(true)
        .setLightColor('#0000FF') // Doesn't seem to work -- set on the Notification, instead.
        .enableVibration(true)
        .setVibrationPattern([0, 500, 1500]) // Doesn't seem to work -- set on the Notification, instead.
        .setSound('default')
        .setLockScreenVisibility(
          firebase.notifications.Android.Visibility.Public
        )
      Config.log(5, 'Notifications: getDeviceToken: Creating channel.')
      firebase.notifications().android.createChannel(damogoChannel)
    }

    // Retrieve a device token
    if (enabled) {
      try {
        newToken = await firebase.messaging().getToken()
        Config.log(
          5,
          'Notifications: getDeviceToken: Received token from messaging:',
          newToken
        )
        this.onTokenChanged(newToken)
        firebase
          .messaging()
          .onTokenRefresh(changedToken => this.onTokenChanged(changedToken))
      } catch (error) {
        Config.log(
          1,
          'Notifications: getDeviceToken: FCM token request failed',
          error
        )
      }
    }

    return newToken
  }

  onTokenChanged(newToken: string) {
    Config.deviceToken = newToken
  }
}

export default new Notifications()
