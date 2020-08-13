import React from 'react'
import {
  View,
  Text,
  Image,
  Platform,
  StyleSheet,
  ImageSourcePropType
} from 'react-native'

import AppIntroSlider from 'react-native-app-intro-slider'

import Config from '../config/Config'
import Styles from '../config/Styles'
import DGText from '../components/DGTextStore'
import DGLanguageToggle from '../components/DGLanguageToggle'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'SlideShow'>
  backgroundColor?: string
}
export default class Carousel extends React.Component<Props> {
  state = {
    toggleRefresh: false
  }

  _onDone = () => {
    this.props.navigation.navigate('Login')
  }

  _renderItem = (props: {
    icon: string | ImageSourcePropType
    backgroundColor: string
    width: number | string
    title: string
    text: string
  }) => {
    let thisIcon = null
    if (typeof props.icon === 'string') {
      thisIcon = <Text style={styles.iconText}>{props.icon}</Text>
    } else {
      thisIcon = (
        <Image
          style={styles.iconImg}
          resizeMode="contain"
          source={props.icon}
        />
      )
    }
    return (
      <View
        style={[
          styles.itemWrapper,
          {backgroundColor: props.backgroundColor, width: props.width}
        ]}>
        <DGLanguageToggle
          style={{margin: 20}}
          // textStyle={{
          //   color: Styles.colors.textBlue,
          //   borderColor: Styles.colors.textBlue
          // }}
          onToggle={() => {
            this.setState({toggleRefresh: !this.state.toggleRefresh})
          }}
        />
        <View style={styles.thisIcon}>{thisIcon}</View>
        <View style={styles.textSection}>
          <Text style={styles.titleText}>{props.title}</Text>
          <DGText style={styles.infoText}>{props.text}</DGText>
        </View>
      </View>
    )
  }

  render() {
    const slides = [
      {
        key: 'carouselOne',
        title: Config.i18n('slideOneTitle'),
        text: Config.i18n('slideOneText'),
        icon: Config.images.carouselIcon1,
        backgroundColor: Styles.colors.carouselSlide1Background
      },
      {
        key: 'carouselTwo',
        title: Config.i18n('slideTwoTitle'),
        text: Config.i18n('slideTwoText'),
        icon: Config.images.carouselIcon2,
        backgroundColor: Styles.colors.carouselSlide2Background
      },
      {
        key: 'carouselThree',
        title: Config.i18n('slideThreeTitle'),
        text: Config.i18n('slideThreeText'),
        icon: Config.images.carouselIcon3,
        backgroundColor: Styles.colors.carouselSlide3Background
      },
      {
        key: 'carouselFour',
        title: Config.i18n('slideFourTitle'),
        text: Config.i18n('slideFourText'),
        icon: Config.images.carouselIcon4,
        backgroundColor: Styles.colors.carouselSlide4Background
      }
    ]
    return (
      <AppIntroSlider
        slides={slides}
        renderItem={this._renderItem}
        onDone={this._onDone}
        // hideNextButton={true}
        showSkipButton={true}
        onSkip={this._onDone}
        bottomButton={true}
        renderSkipButton={() => (
          <Text style={styles.skipText}>{Config.i18n('slideSkip')}</Text>
        )}
        renderDoneButton={() => (
          <Text style={styles.doneText}>{Config.i18n('slideDone')}</Text>
        )}
      />
    )
  }
}
const styles = StyleSheet.create({
  itemWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: scaledSize(100),
    color: Styles.colors.textBlue
  },
  iconImg: {
    height: scaledSize(200)
  },
  thisIcon: {
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  textSection: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginHorizontal: 10
  },
  titleText: {
    fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'Helvetica',
    fontSize: scaledSize(35),
    fontWeight: '900',
    color: Styles.colors.textBlue,
    marginBottom: scaledSize(15),
    textAlign: 'center'
  },
  infoText: {
    color: Styles.colors.darkBlue2,
    fontSize: scaledSize(16, {minSize: 13}),
    lineHeight: scaledSize(20, {minSize: 17}),
    textAlign: 'center'
  },
  skipText: {
    fontSize: 14,
    textAlign: 'center',
    color: Styles.colors.textBlue
  },
  doneText: {
    fontSize: 14,
    textAlign: 'center',
    marginHorizontal: scaledSize(30, {maxDiff: 5}),
    paddingVertical: 10,
    borderRadius: 10,
    color: Styles.colors.textWhite,
    backgroundColor: Styles.colors.backgroundBlue
  }
})
