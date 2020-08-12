import React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Dimensions,
  Image,
  TouchableOpacity,
  Alert,
  BackHandler,
  ViewStyle,
  Modal
} from 'react-native'

import ImagePicker, {ImagePickerResponse} from 'react-native-image-picker'
import {CropView} from 'react-native-image-crop-tools'
import RNPickerSelect from 'react-native-picker-select'

import Config from '../config/Config'
import Styles from '../config/Styles'
import Header from '../components/Header'
import LoadingPopup from '../components/LoadingPopup'

import ApiConn from '../services/ApiConn'
import DGText from '../components/DGTextStore'
import DGTextInput from '../components/DGTextInput'
import {Template, ProductType} from '../damogo-models/Template'
import {Unit} from '../config/Lang'
import DateTimePickerIntl from '../components/DateTimePickerIntl'
import {StoreProfile} from '../damogo-models/StoreProfile'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {toStr} from '../utils/stringUtils'
import {CompositeNavigationProp, RouteProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

export type NewOrExistingTemplate = {product_type: ProductType} | Template

export type EditTemplateNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainStackParamList, 'EditTemplate'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: EditTemplateNav
  route: RouteProp<MainStackParamList, 'EditTemplate'>
}

const isExistingTemplate = (obj: NewOrExistingTemplate): obj is Template => {
  return !!(obj as Template).product_id
}

type State = {
  pickupStartTimePicker: boolean
  pickupEndTimePicker: boolean
  refreshing: boolean // For spinner while saving template.
  refreshToggle: boolean
  imageUri: string
}

export default class EditTemplate extends React.Component<Props, State> {
  type: ProductType
  id: number
  name: string
  description: string
  image_path: string
  unit_value: string
  original_price: string
  sale_price: string
  discount: string
  pickup_start_time: string
  pickup_end_time: string
  nameBackground: ViewStyle
  descBackground: ViewStyle
  originalPriceBackground: ViewStyle
  salePriceBackground: ViewStyle
  discountBackground: ViewStyle
  unitCustomBackground: ViewStyle
  unitOptions: {[s in Unit]: string}
  unit_custom_text: React.Ref<DGTextInput>
  cropViewRef: React.Ref<CropView>
  changesMade: boolean
  isDonor: boolean
  response: ImagePickerResponse | {}
  constructor(props: Props) {
    // Config.log(3, "EditTemplate: constructor.");
    super(props)
    const isDonor: boolean =
      !!Config.profile && Config.profile.store_type === 'SHAR'

    this.type = 'P'
    this.id = 0
    this.name = ''
    this.description = ''
    this.image_path = ''
    this.unit_value = 'NONE'
    this.original_price = ''
    this.sale_price = ''
    this.discount = ''
    this.pickup_start_time = Config.pickupStartTime
      ? Config.pickupStartTime
      : '18:00'
    this.pickup_end_time = Config.pickupEndTime ? Config.pickupEndTime : '22:00'

    // this.unit_custom_val = "NONE";

    this.nameBackground = {backgroundColor: Styles.colors.lightGrey}
    this.descBackground = {backgroundColor: Styles.colors.lightGrey}
    this.originalPriceBackground = {backgroundColor: Styles.colors.lightGrey}
    this.salePriceBackground = {backgroundColor: Styles.colors.lightGrey}
    this.discountBackground = {backgroundColor: Styles.colors.lightGrey}
    this.unitCustomBackground = {backgroundColor: Styles.colors.backgroundWhite}

    this.unitOptions = Config.i18nUnitOptions()
    this.unit_custom_text = React.createRef()
    this.cropViewRef = React.createRef()

    this.changesMade = false
    this.isDonor = isDonor
    this.response = {}
    this.state = {
      pickupStartTimePicker: false,
      pickupEndTimePicker: false,
      refreshing: false, // For spinner while saving template.
      refreshToggle: true,
      imageUri: ''
      // imageUri:
      //   'file:///Users/akramjonmamasoliev/Library/Developer/CoreSimulator/Devices/1765CE81-1CA0-40AB-B01C-BFDFA2BFA50D/data/Containers/Data/Application/52FDCEA8-71CC-4000-9548-18D8044E7FAE/Documents/damogo/6E9B9599-0DEC-4408-8B93-07416856723C.jpg'
    }
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)

    // Handle for when something is passed in.
    const thisItem = this.props.route.params.templateItem

    Config.log(5, 'EditTemplate: componentDidMount: thisItem:', thisItem)
    if (isExistingTemplate(thisItem)) {
      this.type = thisItem.product_type
      this.id = thisItem.product_id
      this.name = thisItem.product_name
      if (this.name !== '') {
        this.nameBackground = {backgroundColor: Styles.colors.backgroundWhite}
      }
      this.description = thisItem.description
      if (this.description) {
        this.descBackground = {backgroundColor: Styles.colors.backgroundWhite}
      }
      this.image_path = thisItem.image_path
      this.unit_value = thisItem.unit
      this.original_price = thisItem.original_price.toString()
      if (this.original_price !== '') {
        this.originalPriceBackground = {
          backgroundColor: Styles.colors.backgroundWhite
        }
      }
      this.sale_price = thisItem.sale_price.toString()
      if (this.sale_price !== '') {
        this.salePriceBackground = {
          backgroundColor: Styles.colors.backgroundWhite
        }
      }
      this.discount = thisItem.discount.toString()
      if (this.discount !== '') {
        this.discountBackground = {
          backgroundColor: Styles.colors.backgroundWhite
        }
      }
      this.pickup_start_time = thisItem.pickup_start_time.toSQLTimeString()
      this.pickup_end_time = thisItem.pickup_end_time.toSQLTimeString()
    }

    this.setState({refreshToggle: !this.state.refreshToggle}) // Force refresh after setting all the values.
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
  }

  handleBackPress = () => {
    // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
    Config.log(3, 'EditTemplate: backPressed.')

    Config.log(
      5,
      'EditTemplate: backPressed: this.changesMade:',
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
              Config.log(5, 'EditTemplate: handleBackPress: Cancelled.')
              this.props.navigation.goBack()
            },
            style: 'cancel'
          },
          {
            text: Config.i18n('alertSave'),
            onPress: async () => {
              Config.log(5, 'EditTemplate: handleBackPress: Saving!')
              this.saveTemplate()
            }
          }
        ]
      )
    } else {
      this.props.navigation.goBack()
    }

    return true // Need this for the BackHandler to not propagate.
  }

  // When the user clicks on the image to change it.
  changeImage = () => {
    Config.log(3, 'EditTemplate: changeImage.')

    const options = {
      title: Config.i18n('selectImage'),
      cancelButtonTitle: Config.i18n('alertCancel'),
      takePhotoButtonTitle: Config.i18n('takePhotoButtonTitle'),
      chooseFromLibraryButtonTitle: Config.i18n('chooseFromLibraryButtonTitle'),
      // customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
      storageOptions: {
        skipBackup: true,
        path: 'damogo',
        waitUntilSaved: true, // Without this, IOS pukes and doesn't send anything for POST or FILE.
        cameraRoll: true // Without this, IOS pukes and doesn't send anything for POST or FILE.
      },
      maxWidth: Config.UPLOAD_IMAGE_MAX_WIDTH,
      maxHeight: Config.UPLOAD_IMAGE_MAX_HEIGHT,
      quality: Config.UPLOAD_IMAGE_QUALITY,
      noData: true
    }

    ImagePicker.showImagePicker(options, response => {
      this.response = response
      // ImagePicker.launchImageLibrary(options, (response) => {
      Config.log(
        3,
        'EditTemplate: changeImage: showImagePicker: response:',
        response
      )

      if (response.didCancel) {
        Config.log(3, 'EditTemplate: changeImage: showImagePicker: cancelled.')
      } else if (response.error) {
        Config.log(
          3,
          'EditTemplate: changeImage: showImagePicker: Error: ',
          response.error
        )
      } else {
        this.changesMade = true
        //after upgrading RN to 60+, we are getting fileName as null in ios and API is failing
        if (!response.fileName) {
          response.fileName = toStr(response.uri)
            .split('/')
            .pop()
        }
        this.setState({imageUri: response.uri})
        console.log('imageUri ', response.uri)

        // All went well -- the user chose or took a pic
        // const source = { uri: response.uri };
      }
    })
  }
  onImageCrop = (uri: string) => {
    // You can also display the image using data:
    // const source = { uri: 'data:image/jpeg;base64,' + response.data };
    ApiConn.sendPic({...this.response, uri})
      .then(results => {
        Config.log(
          5,
          'EditTemplate: changeImage: SUCCESS. New image URL: ',
          results[0]
        )

        this.image_path = results[0]
        this.setState({refreshing: false, imageUri: ''})

        // this.props.navigation.goBack();  // Go back to the template list!
        // ApiConn.getListOfTemplates();  // Force new list of templates!
      })
      .catch((error: any) => {
        // this.setState({ refreshing: false, });
        Config.log(1, 'EditTemplate: changeImage: ERROR:', error)
      })
  }

  // Change background color, depending on the status of the input.
  validateInputString(
    inStr: string,
    allowedRe: RegExp,
    whichBack:
      | 'nameBackground'
      | 'descBackground'
      | 'originalPriceBackground'
      | 'salePriceBackground'
      | 'discountBackground'
  ) {
    // Config.log(3, "EditTemplate: validateInputString: inStr", inStr);

    this.changesMade = true

    if (inStr.length > 0) {
      if (inStr.match(allowedRe)) {
        // All things going peachy if we got in here...
        // Check numeric fields. Not the best way to detect which input we're checking, but does the business.
        if (
          whichBack === 'salePriceBackground' ||
          whichBack === 'originalPriceBackground' ||
          whichBack === 'discountBackground'
        ) {
          const numberfiedString = Number(inStr)
          if (!isNaN(numberfiedString)) {
            this[whichBack] = {backgroundColor: Styles.colors.backgroundWhite} // All good. Change background.

            // Then, do some automatic calculations.
            const currOrig = parseInt(this.original_price, 10)
            if (whichBack === 'salePriceBackground') {
              this.discountBackground = {
                backgroundColor: Styles.colors.backgroundWhite
              } // Also change background of discount field.
              console.log(
                'currOrig:',
                currOrig,
                'this.sale_price:',
                numberfiedString
              )
              if (!isNaN(currOrig) && currOrig > 0) {
                const discount = Math.round(
                  (1 - numberfiedString / currOrig) * 100
                ) // Set the discount price.
                this.discount = discount < 0 ? '0' : discount.toString()
              }
            } else if (whichBack === 'discountBackground') {
              this.salePriceBackground = {
                backgroundColor: Styles.colors.backgroundWhite
              } // Also change background of sale field.
              if (!isNaN(currOrig) && currOrig > 0) {
                const sale_price = Math.round(
                  currOrig * ((100 - numberfiedString) / 100)
                ) // Set the sale price.
                this.sale_price = sale_price < 0 ? '0' : sale_price.toString()
              }
            } else if (whichBack === 'originalPriceBackground') {
              if (this.discount !== '' && this.sale_price !== '') {
                const numberfiedDiscount = Number(this.discount)
                if (
                  !isNaN(currOrig) &&
                  !isNaN(numberfiedDiscount) &&
                  currOrig > 0
                ) {
                  const sale_price = Math.round(
                    currOrig * ((100 - numberfiedDiscount) / 100)
                  ) // Set the sale price.
                  this.sale_price = sale_price < 0 ? '0' : sale_price.toString()
                }
              }
            }
          } else {
            this[whichBack] = {backgroundColor: Styles.colors.textInputInvalid}
          } // Not a number!
        } else {
          this[whichBack] = {backgroundColor: Styles.colors.backgroundWhite}
        }
      } else {
        this[whichBack] = {backgroundColor: Styles.colors.textInputInvalid}
      }
    } else {
      this[whichBack] = {backgroundColor: Styles.colors.lightGrey}

      // Allow the set value fields to return to blank, if they delete everything.
      if (
        whichBack === 'salePriceBackground' ||
        whichBack === 'discountBackground'
      ) {
        this.sale_price = ''
        this.discount = ''
        if (whichBack === 'salePriceBackground') {
          this.discountBackground = {backgroundColor: Styles.colors.lightGrey}
        }
        // Also change background of discount field.
        else {
          this.salePriceBackground = {backgroundColor: Styles.colors.lightGrey}
        } // Also change background of sale field.
      }
    }

    // Config.log(5, "EditTemplate: validateInputString: this:", this);
    // if (Object.keys(this).length > 0) { this.setState(this); }  // Update state if we changed anything.
    this.setState({refreshToggle: !this.state.refreshToggle})
  }

  deletePressed = () => {
    Config.log(3, 'EditTemplate: deletePressed.')

    Alert.alert(
      Config.i18n('alertDeleteTemplateTitle'),
      Config.i18n('alertDeleteTemplateText'),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            Config.log(5, 'EditTemplate: deletePressed: Cancelled.')
          },
          style: 'cancel'
        },
        {
          text: Config.i18n('alertDelete'),
          onPress: () => {
            Config.log(5, 'EditTemplate: deletePressed: Delete selected.')

            this.setState({refreshing: true})
            ApiConn.deleteTemplate(this.id as number)
              .then(() => {
                Config.log(5, 'EditTemplate: deletePressed: SUCCESS.')

                this.setState({refreshing: false})

                this.props.navigation.goBack() // Go back to the template list!
                ApiConn.getListOfTemplates() // Force new list of templates!
              })
              .catch(error => {
                this.setState({refreshing: false})
                Config.log(1, 'EditTemplate: deletePressed: ERROR:', error)
              })
          }
        }
      ]
    )
    // TODO: Tie in delete with API.
  }

  saveTemplate = async () => {
    Config.log(3, 'EditTemplate: saveTemplate.')
    const noPreviousDefault = !Config.pickupStartTime || !Config.pickupEndTime

    if (noPreviousDefault && !this.isDonor) {
      // Anytime the pickup times is undefined, write it into Config/AsyncStorage. (eg. first time)
      try {
        await this.promptNewPickupTimes()
      } catch (err) {
        Config.log(5, 'EditTemplate: saveTemplate: ERROR: ', err)
      }
    }
    const minDisc = (Config.profile as StoreProfile).minimumPercentageDiscount()
    const maxDisc = (Config.profile as StoreProfile).maximumPercentageDiscount()
    const {backgroundWhite} = Styles.colors

    // Validation -- using hokey and fragile background colors, but does the business for now.
    const nameInputInvalid =
      this.nameBackground.backgroundColor !== backgroundWhite

    const priceInputInvalid =
      this.originalPriceBackground.backgroundColor !== backgroundWhite ||
      this.salePriceBackground.backgroundColor !== backgroundWhite ||
      this.discountBackground.backgroundColor !== backgroundWhite

    if (nameInputInvalid || (!this.isDonor && priceInputInvalid)) {
      Config.log(5, 'EditTemplate: saveTemplate: Bad inputs.')
      Alert.alert(
        Config.i18n('alertCheckInputsTitle'),
        Config.i18n('alertCheckInputsText')
      )
    } else if (!this.isDonor && parseInt(this.discount, 10) < minDisc) {
      Config.log(5, 'EditTemplate: saveTemplate: Insufficient Discount.')
      Alert.alert(
        Config.i18n('alertMoreDiscountTitle'),
        Config.i18n('alertMoreDiscountText', [minDisc.toString()])
      )
    } else if (!this.isDonor && parseInt(this.discount, 10) > maxDisc) {
      Config.log(5, 'EditTemplate: saveTemplate: Excessive Discount.')
      Alert.alert(
        Config.i18n('alertMoreDiscountTitle'),
        Config.i18n('alertLessDiscountText', [maxDisc.toString()])
      )
    } else {
      let tempObj = {
        product_id: this.id,
        product_name: this.name,
        description: this.description,
        product_type: this.type,
        // product_unit: (this.unit_value === "custom") ? this.unit_custom_val : this.unit_value,
        // product_unit: (this.unit_value !== "NONE" && this.unit_value !== "") ? this.unit_value : Object.keys(this.unitOptions)[0],  // If never assigned a value, just take the first one in the list.
        product_unit: this.unit_value === 'NONE' ? '' : this.unit_value, // If never assigned a value, just take the first one in the list.
        original_price: this.isDonor ? 0 : Number(this.original_price),
        sale_price: this.isDonor ? 0 : Number(this.sale_price),
        discount: this.isDonor ? 100 : Number(this.discount),
        pickup_start_time: this.pickup_start_time,
        pickup_end_time: this.pickup_end_time,
        image_path: this.image_path
      }

      this.setState({refreshing: true})

      Config.log(
        5,
        'EditTemplate: saveTemplate: saveTemplate: tempObj:',
        tempObj
      )
      ApiConn.saveTemplate(tempObj)
        .then(() => {
          ApiConn.getListOfOffers(new Date(), ['P', 'R', 'S', 'U'])
          Config.log(5, 'EditTemplate: saveTemplate: SUCCESS.')

          this.setState({refreshing: false})

          this.props.navigation.goBack() // Go back to the template list!
          ApiConn.getListOfTemplates() // Force new list of templates!
        })
        .catch((error: any) => {
          this.setState({refreshing: false})
          Config.log(1, 'EditTemplate: saveTemplate: ERROR:', error)
        })
    }

    // Alert.alert("Add Offer", "Are you sure you want to add an offer?");
    // TODO: Tie in add/edit with API.
  }

  promptNewPickupTimes() {
    Config.log(3, 'EditTemplate: promptNewPickupTimes.')
    return new Promise((resolve, reject) => {
      Config.setToStorage('pickupStartTime', this.pickup_start_time) // Write to Config/Async one at a time...
        .then(() => {
          Config.setToStorage('pickupEndTime', this.pickup_end_time)
            .then(() => {
              resolve()
            })
            .catch(error => {
              Config.log(
                5,
                'EditTemplate: promptNewPickupTimes: save pickup times: saving pickupEndTime: ERROR:',
                error
              )
              reject(error)
            })
        })
        .catch(error => {
          Config.log(
            5,
            'EditTemplate: promptNewPickupTimes: save pickup times: saving pickupStartTime: ERROR:',
            error
          )
          reject(error)
        })
      // Alert.alert(
      //   Config.i18n('alertNewPickupTitle'),
      //   Config.i18n('alertNewPickupText'),
      //   [
      //     {
      //       text: Config.i18n('alertCancel'),
      //       onPress: () => {
      //         Config.log(
      //           5,
      //           'EditTemplate: saveTemplate: save pickup times: Cancelled.'
      //         )
      //         resolve()
      //       },
      //       style: 'cancel'
      //     },
      //     {
      //       text: Config.i18n('alertSubmit'),
      //       onPress: () => {
      //         // Config.log(5, "EditTemplate: promptNewPickupTimes: save pickup times: pickup_start_time:", this.pickup_start_time, "pickup_end_time:", this.pickup_end_time);
      //         Config.setToStorage('pickupStartTime', this.pickup_start_time) // Write to Config/Async one at a time...
      //           .then(() => {
      //             Config.setToStorage('pickupEndTime', this.pickup_end_time)
      //               .then(() => {
      //                 resolve()
      //               })
      //               .catch(error => {
      //                 Config.log(
      //                   5,
      //                   'EditTemplate: promptNewPickupTimes: save pickup times: saving pickupEndTime: ERROR:',
      //                   error
      //                 )
      //                 reject(error)
      //               })
      //           })
      //           .catch(error => {
      //             Config.log(
      //               5,
      //               'EditTemplate: promptNewPickupTimes: save pickup times: saving pickupStartTime: ERROR:',
      //               error
      //             )
      //             reject(error)
      //           })
      //       }
      //     }
      //   ]
      // )
    })
  }

  // async timePressed(inTime) {
  //     Config.log(3, "EditTemplate: timePressed.");

  //     this.changesMade = true;
  //     try {
  //         const timeArr = this[inTime].split(":");
  //         const { action, hour, minute } = await TimePickerAndroid.open({
  //             hour: parseInt(timeArr[0]),
  //             minute: parseInt(timeArr[1]),
  //             is24Hour: false, // Will display '2 PM'
  //         });
  //         Config.log(5, "EditTemplate: timePressed: open: hour:", hour, "minute:", minute, "action:", action);
  //         if (action !== TimePickerAndroid.dismissedAction) {
  //             this[inTime] = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
  //             this.setState({ refreshToggle: !this.state.refreshToggle, });  // Force refresh to show new time.
  //         }
  //     } catch ({ code, message }) {
  //         Config.log(1, "EditTemplate: datePressed: Cannot open time picker:", message);
  //     }
  // }
  isSelectInput = () => {
    return (
      this.unit_value === 'NONE' ||
      (this.unit_value !== 'custom' &&
        this.unitOptions.hasOwnProperty(this.unit_value))
    )
  }
  renderPickerItems() {
    Config.log(
      3,
      'EditTemplate: renderPickerItems. this.unitOptions:',
      this.unitOptions
    )
    if (this.isSelectInput()) {
      let allUnits = []
      for (const thisKey in this.unitOptions) {
        allUnits.push({
          label: this.unitOptions[thisKey as Unit],
          value: thisKey,
          color: 'black'
        })
      }
      return (
        <RNPickerSelect
          placeholder={{
            label: Config.i18n('editTemplatePickerPlaceholder'),
            value: null,
            color: '#9EA0A4'
          }}
          value={this.unit_value}
          items={allUnits}
          style={pickerSelectStyles}
          onValueChange={itemValue => {
            this.unit_value = itemValue
            this.setState({refreshToggle: !this.state.refreshToggle})
          }}
        />
      )
    } else {
      let openedByPicker = false // To control the autoFocus of this textinput.
      if (this.unit_value === 'custom') {
        openedByPicker = true
      }

      if (this.unit_value === 'NONE' || this.unit_value === 'custom') {
        this.unit_value = ''
      } // Reset, for when choosing 'custom' or typing in 'custom'.

      return (
        // <View style={[Styles.view.textInputWrapper, this.unitCustomBackground]}>
        <DGTextInput
          ref={this.unit_custom_text}
          styleWrapper={styles.dgTextInputWrapper}
          style={[Styles.text.textInput, styles.dgTextInputStyle]}
          // label="Portion Name"
          placeholder={Config.i18n('editTemplatesCustomPlaceholder')}
          placeholderTextColor={Styles.colors.textInputPlaceholder}
          underlineColorAndroid="transparent"
          onChangeText={(inStr: string) => {
            this.unit_value = inStr
            this.changesMade = true
            this.setState({refreshToggle: !this.state.refreshToggle})
          }}
          onEndEditing={(evt: {nativeEvent: {text: string}}) => {
            this.unit_value = evt.nativeEvent.text
            if (this.unit_value === '') {
              this.unit_value = 'NONE'
            }
            this.setState({refreshToggle: !this.state.refreshToggle})
          }}
          // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
          value={this.unit_value}
          autoFocus={openedByPicker}
          maxLength={45}
        />
        // </View>
      )
    }
    // return null;
  }

  render() {
    // Config.log(3, "EditTemplate: render: this:", this);

    let unitComponent = null
    if (this.type === 'P') {
      unitComponent = (
        <View
          style={[
            Styles.view.textInputWrapper,
            styles.inputPickerWrapper,
            this.unitCustomBackground
            // !this.isSelectInput() && {borderWidth: 0}
          ]}>
          {this.renderPickerItems()}
        </View>
      )
    }

    let loadingIcon = null
    if (this.state.refreshing) {
      loadingIcon = <LoadingPopup />
    }

    let templatePic = Config.images.noFoodPic
    if (this.image_path !== '') {
      templatePic = {uri: Config.apiUrl + this.image_path}
    }

    // Need to use Dimensions for the ScrollView crappiness.
    const fullWidth = Dimensions.get('window').width //full width

    let rightPercent = (
      <View style={styles.inputRightMarginWrapper}>
        <DGText style={styles.inputRightMargin}>%</DGText>
      </View>
    )

    // To make the KeyboardAvoidingView work, you need to remove flex from any child Views. Also, it will mess up the width of direct children, so move
    // any displaying Views into a parent non-displaying wrapper, or wrap the entire normal View with the KeyboardAvoidingView. It will also shorten the
    // height of the Component (without flex: 1), so instead, put it on the parent Component and give it the same backgroundColor to avoid seeing the
    // bottom margins.

    return (
      // <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }} behavior="position">
      <View style={[Styles.view.mainContainer, styles.mainContainer]}>
        <Header
          style={styles.headerText}
          left={{icon: '\uf053', onPress: this.handleBackPress}}
          title={
            this.name === ''
              ? Config.i18n('editTemplatesTitleNew')
              : Config.i18n('editTemplatesTitleEdit')
          }
          right={
            this.id
              ? {
                  icon: '\uf2ed',
                  onPress: this.deletePressed
                }
              : null
          }
        />
        <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
          {this.state.imageUri ? (
            <Modal
              visible={!!this.state.imageUri}
              // onRequestClose={() => this.closeSuccessModal()}
              animationType="fade"
              transparent={false}>
              <View style={styles.modalContent}>
                <CropView
                  sourceUrl={this.state.imageUri}
                  style={styles.cropView}
                  ref={this.cropViewRef}
                  onImageCrop={res => {
                    this.onImageCrop(res.uri)
                  }}
                  keepAspectRatio={true}
                  aspectRatio={{width: 16, height: 9}}
                />
                <View style={{alignItems: 'center', marginTop: 30}}>
                  <TouchableOpacity
                    style={styles.cropDoneButton}
                    onPress={() => {
                      //@ts-ignore
                      this.cropViewRef && this.cropViewRef.current.saveImage()
                    }}>
                    <DGText style={styles.cropDoneText}>Done</DGText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => this.setState({imageUri: ''})}>
                    <DGText style={styles.cancelText}>Cancel</DGText>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          ) : null}
          <View style={[Styles.view.mainBody, styles.mainBody]}>
            <TouchableOpacity
              style={styles.templatePicWrapper}
              onPress={this.changeImage}>
              <Image
                style={styles.templatePic}
                resizeMode="cover"
                source={templatePic}
              />
              <View style={styles.templatePicEditWrapper}>
                <DGText style={styles.templatePicEdit}>{'\uf044'}</DGText>
              </View>
            </TouchableOpacity>
            <DGTextInput
              style={styles.inputName}
              styleWrapper={[
                styles.inputWrapper,
                styles.inputNameWrapper,
                this.nameBackground
              ]}
              // label="Portion Name"
              placeholder={Config.i18n('editTemplatesNamePlaceholder')}
              placeholderTextColor={Styles.colors.textInputPlaceholder}
              // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
              onChangeText={(inStr: string) => {
                this.name = inStr
                this.validateInputString(
                  inStr,
                  Config.allowedChars,
                  'nameBackground'
                )
              }}
              onEndEditing={(evt: {nativeEvent: {text: string}}) =>
                (this.name = evt.nativeEvent.text)
              }
              // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
              value={this.name}
              maxLength={255}
            />
            <DGTextInput
              style={styles.inputDesc}
              styleWrapper={[styles.inputWrapper, this.descBackground]}
              placeholder={Config.i18n('editTemplatesDescPlaceholder')}
              placeholderTextColor={Styles.colors.textInputPlaceholder}
              onChangeText={(inStr: string) => {
                this.description = inStr
                this.validateInputString(
                  inStr,
                  Config.allowedChars,
                  'descBackground'
                )
              }}
              onEndEditing={(evt: {nativeEvent: {text: string}}) =>
                (this.description = evt.nativeEvent.text)
              }
              value={this.description}
              maxLength={255}
              multiline
            />
            {unitComponent}
            {!this.isDonor && (
              <>
                <View style={styles.inputPriceWrapper}>
                  <DGTextInput
                    styleWrapper={[
                      styles.inputWrapper,
                      styles.inputPrice,
                      this.originalPriceBackground
                    ]}
                    // label="Portion Name"
                    placeholder={Config.i18n(
                      'editTemplatesOriginalPlaceholder'
                    )}
                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                    onChangeText={(inStr: string) => {
                      this.original_price = inStr
                      this.validateInputString(
                        inStr,
                        Config.allowedNums,
                        'originalPriceBackground'
                      )
                    }}
                    onEndEditing={(evt: {nativeEvent: {text: string}}) =>
                      (this.original_price = evt.nativeEvent.text)
                    }
                    keyboardType="numeric"
                    value={'' + this.original_price}
                    maxLength={10}
                  />
                  <View style={styles.inputPriceWrapperRow}>
                    <DGTextInput
                      styleWrapper={[
                        styles.inputWrapper,
                        styles.inputPrice,
                        this.salePriceBackground
                      ]}
                      // label="Portion Name"
                      placeholder={Config.i18n('editTemplatesSalePlaceholder')}
                      placeholderTextColor={Styles.colors.textInputPlaceholder}
                      onChangeText={(inStr: string) => {
                        this.sale_price = inStr
                        this.validateInputString(
                          inStr,
                          Config.allowedNums,
                          'salePriceBackground'
                        )
                      }}
                      onEndEditing={(evt: {nativeEvent: {text: string}}) =>
                        (this.sale_price = evt.nativeEvent.text)
                      }
                      keyboardType="numeric"
                      value={'' + this.sale_price}
                      maxLength={10}
                    />
                    <DGTextInput
                      styleWrapper={[
                        styles.inputWrapper,
                        styles.inputPrice,
                        this.discountBackground
                      ]}
                      // style={[Styles.text.textInput, styles.inputPrice]}
                      // label="Portion Name"
                      placeholder={Config.i18n(
                        'editTemplatesDiscountPlaceholder'
                      )}
                      placeholderTextColor={Styles.colors.textInputPlaceholder}
                      onChangeText={(inStr: string) => {
                        this.discount = inStr
                        this.validateInputString(
                          inStr,
                          Config.allowedNums,
                          'discountBackground'
                        )
                      }}
                      onEndEditing={(evt: {nativeEvent: {text: string}}) =>
                        (this.discount = evt.nativeEvent.text)
                      }
                      keyboardType="numeric"
                      value={'' + this.discount}
                      maxLength={4}
                      addRightMargin={rightPercent}
                    />
                  </View>
                </View>
                <View style={styles.inputTimeTitleWrapper}>
                  <DGText style={styles.inputTimeTitle}>
                    {Config.i18n('editTemplatesPickupTimes')}
                  </DGText>
                </View>
                <View style={styles.inputPickupTimeWrapper}>
                  <TouchableOpacity
                    style={Styles.view.textInputWrapper}
                    onPress={() => {
                      this.setState({pickupStartTimePicker: true})
                    }}>
                    <DGText
                      style={[Styles.text.textInput, styles.inputPickupTime]}>
                      {Config.i18nTime(this.pickup_start_time)}
                    </DGText>
                  </TouchableOpacity>
                  <DateTimePickerIntl
                    isVisible={this.state.pickupStartTimePicker}
                    onConfirm={newDate => {
                      const hour = newDate.getHours()
                      const minute = newDate.getMinutes()
                      this.pickup_start_time =
                        (hour < 10 ? '0' + hour : hour) +
                        ':' +
                        (minute < 10 ? '0' + minute : minute) // Format as two digit hour and minutes.
                      this.setState({pickupStartTimePicker: false})
                    }}
                    onCancel={() => {
                      this.setState({pickupStartTimePicker: false})
                    }}
                    mode={'time'}
                    is24Hour={false}
                    date={Config.getDateWithTime(this.pickup_start_time)}
                  />
                  <DGText> - </DGText>
                  <TouchableOpacity
                    style={Styles.view.textInputWrapper}
                    onPress={() => {
                      this.setState({pickupEndTimePicker: true})
                    }}>
                    <DGText
                      style={[Styles.text.textInput, styles.inputPickupTime]}>
                      {Config.i18nTime(this.pickup_end_time)}
                    </DGText>
                  </TouchableOpacity>
                  <DateTimePickerIntl
                    isVisible={this.state.pickupEndTimePicker}
                    onConfirm={newDate => {
                      const hour = newDate.getHours()
                      const minute = newDate.getMinutes()
                      this.pickup_end_time =
                        (hour < 10 ? '0' + hour : hour) +
                        ':' +
                        (minute < 10 ? '0' + minute : minute) // Format as two digit hour and minutes.
                      this.setState({pickupEndTimePicker: false})
                    }}
                    onCancel={() => {
                      this.setState({pickupEndTimePicker: false})
                    }}
                    mode={'time'}
                    is24Hour={false}
                    date={Config.getDateWithTime(this.pickup_end_time)}
                  />
                </View>
              </>
            )}
            <TouchableOpacity
              style={styles.submitButton}
              onPress={this.saveTemplate}>
              <DGText style={styles.submitButtonText}>
                {Config.i18n('editTemplatesSaveButton')}
              </DGText>
            </TouchableOpacity>
          </View>
          {loadingIcon}
        </ScrollView>
      </View>
      // </KeyboardAvoidingView>
    )
  }
}

const styles = StyleSheet.create({
  mainContainer: {flex: 1}, // Flex values screw up KeyboardAvoidingViews.
  mainBody: {flex: 1}, // Flex values screw up KeyboardAvoidingViews.
  headerText: {},
  templatePicWrapper: {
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
  templatePic: {
    width: 250,
    height: 150
    // borderRadius: 5,
    // borderWidth: 2, borderColor: Styles.colors.darkGrey,
  },
  templatePicEditWrapper: {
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
  templatePicEdit: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 18,
    color: Styles.colors.textWhite
  },
  inputWrapper: {
    margin: 0
  },
  inputNameWrapper: {
    marginBottom: 5
  },
  dgTextInputWrapper: {
    borderWidth: 0,
    margin: 0
  },
  dgTextInputStyle: {
    fontSize: scaledSize(16),
    width: 299 //its wrapper has 1 pixel border so 300 -1 = 299
  },
  inputName: {
    width: 300
  },
  inputDesc: {
    width: 300
  },
  inputPriceWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'cyan',
  },
  inputPriceWrapperRow: {
    flexDirection: 'row'
  },
  inputPickerWrapper: {
    // borderWidth: 2, borderColor: 'green',
    // width: 300,
    height: 43,
    backgroundColor: Styles.colors.backgroundWhite
  },
  inputPicker: {
    width: 300
  },
  inputPrice: {
    width: 125,
    margin: 3
    // marginHorizontal: 5,
    // backgroundColor: 'pink',
  },
  inputLeftMargin: {
    marginLeft: 10
  },
  inputRightMarginWrapper: {
    width: 35,
    paddingLeft: 10
  },
  inputRightMargin: {
    marginRight: 10
  },
  inputTimeTitleWrapper: {
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center'
    // borderWidth: 1, borderColor: 'red',
  },
  inputTimeTitle: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 18
  },
  inputPickupTimeWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  inputPickupTime: {
    width: 100,
    textAlign: 'center',
    backgroundColor: Styles.colors.backgroundWhite
  },
  submitButton: {
    marginTop: 15,
    width: 200,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.buttonBackground
  },
  submitButtonText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 14,
    color: Styles.colors.buttonTextColor
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center'
  },
  cropView: {
    height: Dimensions.get('screen').height / 3,
    marginHorizontal: 20,
    justifyContent: 'center'
  },
  cropDoneButton: {
    marginTop: 10,
    width: scaledSize(202),
    height: scaledSize(42),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.buttonBackground
  },
  cropDoneText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20),
    color: Styles.colors.buttonTextColor
  },
  cancelButton: {
    marginTop: 15,
    width: scaledSize(200),
    height: scaledSize(40),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.backgroundWhite,
    borderWidth: 1,
    borderColor: Styles.colors.backgroundBlue
  },
  cancelText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20),
    color: Styles.colors.textBlue
  }
})

const pickerSelectStyles = StyleSheet.create({
  underline: {
    borderTopWidth: 0
    // borderTopColor: '#888988',
    // marginHorizontal: 4,
    // backgroundColor: 'pink',
  },
  inputAndroid: {
    width: 300,
    height: 43,
    margin: 0
    // backgroundColor: 'pink',
  },
  inputIOS: {
    width: 300,
    height: 43,
    margin: 0,
    paddingLeft: 10,
    color: Styles.colors.textBlack
  },
  viewContainer: {
    margin: 0
    // backgroundColor: 'pink',
  }
})
