import React from 'react'
import {
  StyleSheet,
  // KeyboardAvoidingView,
  View,
  ScrollView,
  Text,
  // TextInput,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
  BackHandler
} from 'react-native'

import Config from '../config/Config'
import Styles from '../config/Styles'
import Header from '../components/Header'
import LoadingPopup from '../components/LoadingPopup'

import ApiConn from '../services/ApiConn'
import DGTextInput from '../components/DGTextInput'
import {StoreProfile} from '../damogo-models/StoreProfile'
import {ZeroToSix} from '../damogo-models/utils'
import DGButton from '../components/DGButton'
import {areSetsEqual} from '../utils/setUtils'
import {
  CompositeNavigationProp,
  RouteProp,
  CommonActions
} from '@react-navigation/native'
import {DrawerNavigationProp} from '@react-navigation/drawer'
import {MainDrawerParamList, MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

type StringKeys =
  | 'store_name'
  | 'postal_address'
  | 'description'
  | 'phone_num'
  | 'homepage'
  | 'image_path'

type Props = {
  navigation: CompositeNavigationProp<
    DrawerNavigationProp<MainDrawerParamList, 'ProfileSettings'>,
    StackNavigationProp<MainStackParamList>
  >
  route: RouteProp<MainDrawerParamList, 'ProfileSettings'>
}

export type ProfileToUpdate = {[k in StringKeys]: string} & {
  open_days: Set<ZeroToSix>
}

type State = {
  profile: ProfileToUpdate
  refreshing: boolean
}

const paddingHorizontal = 20
// Need to use Dimensions for the ScrollView crappiness.
const fullWidth = Dimensions.get('window').width //full width
export default class ProfileSettings extends React.Component<Props, State> {
  static navigationOptions = {header: null}
  changesMade: boolean
  constructor(props: Props) {
    super(props)
    this.state = {
      // Fill with values from Config.
      profile: (() => {
        const {
          store_name,
          postal_address,
          description,
          phone_num,
          homepage,
          open_days,
          image_path
        } = Config.profile as StoreProfile
        return {
          store_name,
          postal_address,
          description: description || '',
          phone_num,
          homepage,
          open_days: new Set(open_days), // to get shollow copy to avoid changing config open_days when state open_days are changed due to object reference
          image_path
        }
      })(),
      refreshing: false // For spinner while saving template.
    }

    this.changesMade = false
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
  }

  // When the user clicks on the image to change it.
  changeImage = () => {
    Config.log(3, 'ProfileSettings: changeImage.')

    // const options = {
    //     title: Config.i18n("selectImage"),
    //     // customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
    //     storageOptions: {
    //         skipBackup: true,
    //         path: 'damogo',
    //         waitUntilSaved: true,  // Without this, IOS pukes and doesn't send anything for POST or FILE.
    //         cameraRoll: true,  // Without this, IOS pukes and doesn't send anything for POST or FILE.
    //     },
    //     maxWidth: Config.UPLOAD_IMAGE_MAX_WIDTH,
    //     maxHeight: Config.UPLOAD_IMAGE_MAX_HEIGHT,
    //     quality: Config.UPLOAD_IMAGE_QUALITY,
    //     noData: true,
    // };

    // ImagePicker.showImagePicker(options, (response) => {
    //     // ImagePicker.launchImageLibrary(options, (response) => {
    //     Config.log(5, "ProfileSettings: changeImage: showImagePicker: response:", response);

    //     if (response.didCancel) {
    //         Config.log(5, "ProfileSettings: changeImage: showImagePicker: cancelled.");
    //     }
    //     else if (response.error) {
    //         Config.log(3, "ProfileSettings: changeImage: showImagePicker: Error: ", response.error);
    //     }
    //     else {
    //         // All went well -- the user chose or took a pic
    //         // const source = { uri: response.uri };

    //         // You can also display the image using data:
    //         // const source = { uri: 'data:image/jpeg;base64,' + response.data };
    //         this.changesMade = true;

    //         ApiConn.sendPic(response)
    //             .then((results) => {
    //                 Config.log(5, "ProfileSettings: changeImage: SUCCESS. New image URL: ", results[0]);

    //                 this.setState({
    //                     refreshing: false,
    //                     image_path: results[0],
    //                 });

    //                 // this.props.navigation.goBack();  // Go back to the template list!
    //                 // ApiConn.getListOfTemplates();  // Force new list of templates!
    //             })
    //             .catch((error) => {
    //                 // this.setState({ refreshing: false, });
    //                 Config.log(1, "ProfileSettings: changeImage: ERROR:", error);
    //             });
    //     }
    // });
  }

  saveProfilePressed = () => {
    const {profile} = this.state
    const openDaysPrev =
      (Config.profile && Config.profile.open_days) || new Set()

    const isSame = Object.keys(profile).every(key => {
      if (key === 'open_days') {
        return areSetsEqual(profile.open_days, openDaysPrev)
      }
      //@ts-ignore
      return profile[key] === Config.profile[key]
    })
    if (isSame) {
      return this.props.navigation.goBack()
    }

    Config.log(
      5,
      'ProfileSettings: saveProfilePressed: this.state:',
      this.state
    )

    if (this.state.profile.description.length > 200) {
      Alert.alert(
        Config.i18n('alertProfileDescTooLongTitle'),
        Config.i18n('alertProfileDescTooLongText')
      )
      return
    }

    this.setState({refreshing: true}) // Start the spinner!

    ApiConn.updateStoreProfile(this.state.profile)
      .then(() => {
        this.setState({refreshing: false}) // Stop the spinner!

        Alert.alert(
          Config.i18n('alertProfileSavedTitle'),
          Config.i18n('alertProfileSavedText')
        )

        this.props.navigation.dispatch(
          CommonActions.reset({index: 1, routes: [{name: 'Splash'}]})
        )
      })
      .catch(error => {
        Config.log(
          1,
          'ProfileSettings: saveProfilePressed: updateStoreProfile: CATCH: ERROR:',
          error
        )

        this.setState({refreshing: false})
        Alert.alert(
          Config.i18n('alertNoChangesTitle'),
          Config.i18n('alertNoChangesText')
        )
      })
  }
  goBack = () => {
    if (this.props.navigation.canGoBack()) {
      this.props.navigation.goBack()
    }
  }
  handleBackPress = () => {
    // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
    Config.log(3, 'ProfileSettings: backPressed.')

    Config.log(
      5,
      'ProfileSettings: backPressed: this.changesMade:',
      this.changesMade
    )
    if (this.changesMade) {
      Alert.alert(
        Config.i18n('alertChangesMadeTitle'),
        Config.i18n('alertChangesMadeText'),
        [
          {
            text: Config.i18n('alertDiscard'),
            onPress: () => {
              Config.log(5, 'ProfileSettings: handleBackPress: Cancelled.')
              this.goBack()
            },
            style: 'cancel'
          },
          {
            text: Config.i18n('alertSave'),
            onPress: async () => {
              Config.log(5, 'ProfileSettings: handleBackPress: Saving!')
              this.saveProfilePressed()
            }
          }
        ]
      )
    } else {
      this.goBack()
    }

    return true // Need this for the BackHandler to not propagate.
  }

  renderStandardInput(
    inLabel: string,
    inPlaceholder: string,
    inStateName: StringKeys,
    editable: boolean,
    maxLen: number,
    multiline: boolean = false
  ) {
    Config.log(
      5,
      'ProfileSettings: renderStandardInput: inLabel:',
      inLabel,
      'inStateName:',
      inStateName,
      'editable:',
      editable
    )

    return (
      <View style={[styles.inputRowWrapper, !editable && {opacity: 0.6}]}>
        <View style={styles.inputLabelWrapper}>
          <Text style={styles.inputLabel}>{inLabel}</Text>
        </View>
        <DGTextInput
          style={[styles.inputText]}
          placeholder={inPlaceholder}
          placeholderTextColor={Styles.colors.textInputPlaceholder}
          underlineColorAndroid="transparent"
          onChangeText={(inStr: string) => {
            this.changesMade = true
            this.setState({
              profile: {...this.state.profile, [inStateName]: inStr}
            })
          }}
          value={this.state.profile[inStateName]}
          editable={editable}
          maxLength={maxLen}
          multiline={multiline}
        />
      </View>
    )
  }

  renderOpenDaysSelector() {
    const open_days = this.state.profile.open_days
    const split_index = 4
    const first = Config.i18nArray('dayOfTheWeek').slice(0, split_index)
    const second = Config.i18nArray('dayOfTheWeek').slice(split_index)

    const renderDay = (text: string, index: number) => {
      const dayOfTheWeek = index as ZeroToSix
      const openDay = open_days.has(dayOfTheWeek)
      return (
        <DGButton
          key={text}
          style={[styles.openDaySelectionButton, !openDay && styles.dayOff]}
          text={text}
          onPress={() => {
            if (openDay) {
              open_days.delete(dayOfTheWeek)
            } else {
              open_days.add(dayOfTheWeek)
            }
            this.setState({
              profile: {
                ...this.state.profile,
                open_days
              }
            })
          }}
        />
      )
    }

    return (
      <View style={{marginVertical: 30}}>
        <View style={styles.openDayLabelWrapper}>
          <Text style={styles.inputLabel}>
            {Config.i18n('profileOpenDays')}
          </Text>
        </View>
        <View style={styles.inputRowWrapper}>{first.map(renderDay)}</View>
        <View style={styles.inputRowWrapper}>
          {second.map((text, index) => renderDay(text, index + split_index))}
        </View>
      </View>
    )
  }

  render() {
    Config.log(
      5,
      'ProfileSettings: render: Config:',
      Config,
      'this.state:',
      this.state
    )

    let loadingIcon = null
    if (this.state.refreshing) {
      loadingIcon = <LoadingPopup />
    }

    const thisName = this.props.route.params.name
    Config.log(5, 'ProfileSettings: render: thisName:', thisName)

    let thisPic = Config.images.noFoodPic
    if (this.state.profile.image_path !== '') {
      thisPic = {uri: Config.apiUrl + this.state.profile.image_path}
    } else if (Config.profile && Config.profile.image_path) {
      thisPic = {uri: Config.apiUrl + Config.profile.image_path}
    }
    Config.log(5, 'ProfileSettings: render: thisPic:', thisPic)

    return (
      // <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }} behavior="position">
      <View style={Styles.view.mainContainer}>
        <Header
          title={thisName}
          left={{icon: '\uf053', onPress: this.handleBackPress}}
        />
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={Styles.view.mainBody}>
            <TouchableOpacity
              style={styles.profilePicWrapper}
              onPress={this.changeImage}>
              <Image
                style={styles.profilePic}
                resizeMode="cover"
                source={thisPic}
              />
            </TouchableOpacity>
            <View style={styles.twoColumnInputs}>
              <View>
                {this.renderStandardInput(
                  Config.i18n('profileName'),
                  Config.i18n('profileNamePlaceholder'),
                  'store_name',
                  false,
                  45
                )}
                {this.renderStandardInput(
                  Config.i18n('profileAddress'),
                  Config.i18n('profileAddressPlaceholder'),
                  'postal_address',
                  false,
                  250
                )}
                {this.renderStandardInput(
                  Config.i18n('profileDesc'),
                  Config.i18n('profileDescPlaceholder'),
                  'description',
                  true,
                  200,
                  true
                )}
                {this.renderStandardInput(
                  Config.i18n('profilePhone'),
                  Config.i18n('profilePhonePlaceholder'),
                  'phone_num',
                  true,
                  20
                )}
                {this.renderStandardInput(
                  Config.i18n('profileHomepage'),
                  Config.i18n('profileHomepagePlaceholder'),
                  'homepage',
                  true,
                  255
                )}
              </View>
              {this.renderOpenDaysSelector()}
              <TouchableOpacity
                style={styles.buttonWrapper}
                onPress={this.saveProfilePressed}>
                <Text style={styles.buttonText}>
                  {Config.i18n('buttonSaveProfile')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
        {loadingIcon}
      </View>
      //</KeyboardAvoidingView>
    )
  }
}

const styles = StyleSheet.create({
  profilePicWrapper: {
    marginTop: 20,
    marginBottom: 10,
    width: 250,
    height: 150,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: Styles.colors.medBlue1,
    overflow: 'hidden',
    position: 'relative'
  },
  profilePic: {
    width: 250,
    height: 150
    // borderRadius: 5,
    // borderWidth: 2, borderColor: Styles.colors.darkGrey,
  },
  profilePicEditWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 5,
    paddingTop: 8,
    paddingRight: 5,
    paddingBottom: 7,
    paddingLeft: 10,
    backgroundColor: Styles.colors.medBlue1
  },
  profilePicEdit: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 18,
    color: Styles.colors.textWhite
  },
  twoColumnInputs: {
    width: '100%',
    paddingHorizontal
  },
  inputRowWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%'
    // justifyContent: 'space-between',
    // borderWidth: 1, borderColor: 'blue',
  },
  inputLabelWrapper: {
    // flex: 1,
    width: 70,
    paddingRight: 5,
    justifyContent: 'center',
    alignItems: 'flex-end'
    // borderWidth: 1, borderColor: 'red',
  },
  inputLabel: {},
  inputText: {
    width: 250,
    fontSize: 16
  },
  buttonWrapper: {
    marginTop: 10,
    width: 200,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.buttonBackground
    // borderWidth: 1, borderColor: "black",
  },
  buttonText: {
    fontFamily: Styles.fonts.mainFontBold,
    color: Styles.colors.buttonTextColor,
    fontSize: 14
  },
  openDaySelectionButton: {
    flex: 1,
    marginVertical: 12,
    width: (fullWidth - paddingHorizontal * 2) / 7
  },
  dayOff: {
    backgroundColor: Styles.colors.disabledGrey
  },
  openDayLabelWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  scroll: {flexGrow: 1, width: fullWidth}
})
