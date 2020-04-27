import React from 'react'
import {
  StyleSheet,
  Image,
  View,
  Text,
  // TextInput,
  Alert,
  Linking,
  Platform,
  KeyboardAvoidingView,
  Dimensions,
  ScrollView
} from 'react-native'
const fullWidth = Dimensions.get('window').width //full width

import firebase from 'react-native-firebase'

import Config from './common/Config'
import Styles from './common/Styles'
import LoadingPopup from './common/LoadingPopup'
import DGButton from './common/DGButton'
import DGLanguageToggle from './common/DGLanguageToggle'

import ApiConn from './services/ApiConn'

import {StackActions, NavigationActions, Action} from 'react-navigation'
import DGTextInput from './common/DGTextInput'
import {trackEvent} from 'appcenter-analytics'
import {DrawerIconKeys} from './SideDrawer'
import Disclaimer from './damogo-ui/Disclaimer'
import ActionSheet from './common/ActionSheet'
import {scaledSize} from './damogo-ui/sizeUtils'

export type Listener = {remove: () => void}
export type Navigation<T> = {
  state: {
    params: T
  }
  navigate: (route: Route, params?: object) => void
  addListener: (
    event: 'willFocus' | 'didFocus' | 'willBlur' | 'didBlur',
    callBack: () => void
  ) => Listener
  goBack: () => void
  openDrawer: () => void
  reset<U>(
    actions: {type: 'Navigation/NAVIGATE'; routeName: string; params?: U}[],
    key: number
  ): void
  dispatch<U>(action: Action<U>): void
}

type Route =
  | DrawerIconKeys
  | 'ProfileSettings'
  | 'OfferDetail'
  | 'AllTemplates'
  | 'EditTemplate'
  | 'ScanQR'

type Props = {
  navigation: Navigation<{}>
}
type DialogeType = 'PP' | 'TC' | ''
type State = {
  toggleRefresh: boolean
  requestLoading: boolean
  email: string
  pass: string
  visibleDialogType: DialogeType
}

export default class StoreLogin extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)

    this.state = {
      toggleRefresh: false,
      requestLoading: false, // Loading spinner.
      email: '',
      pass: '',
      visibleDialogType: ''
      // email: "smilingkis@gmail.com",  // TODO: Remove. Hard-coded for testing.
      // pass: "qwe123",  // TODO: Remove. Hard-coded for testing.
    }
  }
  getCountry = () => {
    let country = 'Indonesia'
    if (Config.profile && Config.profile.cca2 === 'KR') {
      country = 'Korea'
    }
    return country
  }
  onLogin = async () => {
    Config.log(3, 'Login: onLogin.')

    const trimmedEmail = this.state.email.trim()
    const trimmedPass = this.state.pass.trim()

    if (trimmedEmail === '' || trimmedPass === '') {
      Alert.alert(
        Config.i18n('alertBadLoginTitle'),
        Config.i18n('alertBadLoginText')
      )
      return
    }

    this.setState({requestLoading: true})

    try {
      var userCredential = await firebase
        .auth()
        .signInWithEmailAndPassword(trimmedEmail, trimmedPass) // Try to sign in with FB.
      Config.log(5, 'Login: onLogin: userCredential:', userCredential)

      var idTokenResult = await userCredential.user.getIdTokenResult() // Get idTokenResult so we can check claim. Otherwise, idToken is fine.
      Config.log(5, 'Login: onLogin: claims:', idTokenResult.claims)

      // Use the API to get the sessionToken!
      var sessionReceived = await ApiConn.loginRequest(idTokenResult.token)
      Config.log(5, 'Login: onLogin: sessionReceived:', sessionReceived)

      if (sessionReceived !== null && sessionReceived.session_id) {
        // Assume successful login.
        await Config.setToStorage('sessionToken', sessionReceived.session_id) // Save the session_id to use later.

        var profileData = await ApiConn.checkinAndGetStoreProfile()
        if (profileData.store_name) {
          Config.log(
            5,
            'Login: onLogin: profileData.store_name:',
            profileData.store_name
          )

          await Config.setArrayToStorage(
            ['storeName', 'notification_enable'],
            [profileData.store_name, profileData.notification_enable.toString()]
          )

          Config.profile = profileData // Set the store data into Config.

          this.setState({requestLoading: false}) // Always close this box after doing our work.
          const resetAction = StackActions.reset({
            // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({routeName: 'MainDrawer'})]
          })
          this.props.navigation.dispatch(resetAction)

          return
        } else {
          this.setState({requestLoading: false}) // Always close this box after doing our work.
          throw new Error('Could not determine store name.')
        }
      } else {
        // User exists, but the login already exists?
        this.setState({requestLoading: false}) // Always close this box after doing our work.
        Alert.alert(
          Config.i18n('alertAlreadyRegisteredTitle'),
          Config.i18n('alertAlreadyRegisteredText', [sessionReceived.message])
        )
      }
    } catch (err) {
      Config.log(1, 'Login: onLogin: CATCH: err:', err)

      this.setState({requestLoading: false}) // Always close this box after doing our work.

      if (
        err.message &&
        (err.message.indexOf('email') !== -1 ||
          err.message.indexOf('user') !== -1)
      ) {
        Alert.alert(
          Config.i18n('alertBadLoginTitle'),
          Config.i18n('alertBadLoginText')
        )
      } else {
        Alert.alert(
          Config.i18n('alertLoginErrorTitle'),
          Config.i18n('alertLoginErrorText')
        )
      }
    }

    // this.setState({ requestLoading: false });  // Always close this box after doing our work.
  }

  showLegalDocument(inLink: string, type: DialogeType) {
    this.setState({visibleDialogType: type})
  }
  onSelect = (index: number) => {
    let country = 'Indonesia'
    if (index === 0) {
      country = 'Korea'
    }
    const key =
      this.state.visibleDialogType === 'PP'
        ? 'PrivacyPolicyLink'
        : 'termsAndConditionsLink'

    Linking.openURL(Config.apiUrl + Config.i18n(key, [country]))
      .then(() => {
        this.setState({visibleDialogType: ''})
      })
      .catch(error => {
        this.setState({visibleDialogType: ''})
        trackEvent('ERROR: Login: showLegalDocument', {message: error.message})
      })
  }

  render() {
    const options: Array<string> = [
      Config.i18n('korea'),
      Config.i18n('indonesia')
    ]

    if (this.state.requestLoading) {
      return <LoadingPopup />
    } else {
      const keyboardAvoid = Platform.OS === 'ios' ? true : false

      return (
        <View style={[Styles.view.mainContainer, styles.mainContainer]}>
          <ScrollView style={{flex: 1, width: fullWidth}}>
            <DGLanguageToggle
              style={{margin: 20, zIndex: 2}}
              textStyle={{
                color: Styles.colors.textBlue,
                borderColor: Styles.colors.textBlue
              }}
              onToggle={() => {
                this.setState({toggleRefresh: !this.state.toggleRefresh})
              }}
            />
            <KeyboardAvoidingView
              style={styles.loginSection}
              behavior="padding"
              enabled={keyboardAvoid}>
              <View style={styles.logoBannerWrapper}>
                <Image
                  style={styles.logoImg}
                  resizeMode="contain"
                  source={Config.images.damogoLogo}
                />
                <Text>{Config.i18n('logoTagLine')}</Text>
              </View>
              <DGTextInput
                style={styles.inputEmail}
                // label="Portion Name"
                placeholder={Config.i18n('placeholderId')}
                placeholderTextColor={Styles.colors.textInputPlaceholder}
                underlineColorAndroid="transparent"
                maxLength={50}
                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                onChangeText={(inStr: string) => {
                  this.setState({email: inStr.replace(/\s/g, '')})
                }}
                // onEndEditing={(evt) => this.email = evt.nativeEvent.text}
                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                value={this.state.email}
                autoCapitalize="none"
              />
              <DGTextInput
                style={styles.inputPass}
                styleWrapper={{marginVertical: 10}}
                // label="Portion Name"
                placeholder={Config.i18n('placeholderPassword')}
                placeholderTextColor={Styles.colors.textInputPlaceholder}
                underlineColorAndroid="transparent"
                maxLength={36}
                secureTextEntry={true} // Obscures the letters (*'s).
                textContentType="password" // Allows autoentry of password from iOS keychain.
                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                onChangeText={(inStr: string) => {
                  this.setState({pass: inStr.trim()})
                }}
                // onEndEditing={(evt) => this.pass = evt.nativeEvent.text}
                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                value={this.state.pass}
                autoCapitalize="none"
              />
              <DGButton
                style={styles.loginButton}
                text={Config.i18n('buttonSignin')}
                onPress={() => {
                  this.onLogin().catch(err => {
                    Config.log(1, 'Login: loginButton: CATCH: err:', err)
                  })
                }}
              />
              <DGButton
                style={[styles.loginButton, {marginTop: 0}]}
                text={Config.i18n('signup')}
                onPress={() =>
                  Linking.openURL(
                    'https://docs.google.com/forms/d/e/1FAIpQLSe0rdtLe2YMZf9eYKEWnyLnPV4rnOIWGQX7ZwoBQ-YQMs0BlQ/viewform'
                  )
                }
              />
              <Disclaimer
                localizedDisclaimer={Config.i18n('disclaimer')}
                privacyHandler={() => this.setState({visibleDialogType: 'PP'})}
                termsHandler={() => this.setState({visibleDialogType: 'TC'})}
                textStyle={{fontFamily: Styles.fonts.mainFontRegular}}
              />
              <ActionSheet
                visible={!!this.state.visibleDialogType}
                options={options}
                onCancel={() => this.setState({visibleDialogType: ''})}
                onSelect={this.onSelect}
                title={Config.i18n('chooseYourRegion')}
              />
            </KeyboardAvoidingView>
          </ScrollView>
        </View>
      )
    }
  }
}

const styles = StyleSheet.create({
  mainContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  logoBannerWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25
  },
  logoImg: {
    // height: 100,
    height: (fullWidth / 10) * 6.5,
    width: (fullWidth / 10) * 6.5,
    marginBottom: 10
  },
  loginSection: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 20
  },
  inputEmail: {
    width: 275
  },
  inputPass: {
    width: 275
  },
  privacyLink: {
    color: Styles.colors.medBlue1,
    fontSize: 14,
    // marginHorizontal: 50,
    textAlign: 'center'
  },
  privacyWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap'
    // width: 300
  },

  // logoText: {
  //     fontFamily: Styles.fonts.mainFontRegular,
  //     color: Styles.colors.darkGrey,
  //     fontSize: 16,
  // },
  // loginSection: {

  // },
  // textInputs: {
  //     backgroundColor: "white",
  //     width: 250,
  // },
  // marginForInput: {
  //     marginTop: 50
  // },
  loginButton: {
    marginTop: scaledSize(20),
    width: 200,
    height: scaledSize(40, {maxDiff: 5}),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.buttonBackground
    // borderWidth: 1, borderColor: "black",
  },
  loginButtonText: {
    fontFamily: Styles.fonts.mainFontBold,
    color: Styles.colors.buttonTextColor,
    fontSize: scaledSize(16, {maxDiff: 4})
  },
  privacyText: {
    fontSize: scaledSize(14, {maxDiff: 2}),
    // marginHorizontal: 50,
    textAlign: 'center'
  }
})
