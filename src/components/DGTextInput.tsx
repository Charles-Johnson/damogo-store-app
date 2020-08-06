import React from 'react'
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextInputProps
} from 'react-native'

import Styles from '../config/Styles'
import {scaledSize} from '../damogo-ui/sizeUtils'

type Props = {
  icon?: string
  addLeftMargin?: (() => JSX.Element) | JSX.Element
  addRightMargin?: (() => JSX.Element) | JSX.Element
  styleWrapper?: StyleProp<ViewStyle>
  style?: StyleProp<ViewStyle>
} & TextInputProps

export default class DGTextInput extends React.Component<Props> {
  render() {
    let leftMarginWrapper = null
    if (this.props.icon) {
      leftMarginWrapper = (
        <View style={styles.iconWrapper}>
          <Text style={styles.icon}>{this.props.icon}</Text>
        </View>
      )
    }

    if (this.props.addLeftMargin) {
      if (typeof this.props.addLeftMargin === 'function') {
        leftMarginWrapper = this.props.addLeftMargin()
      } else {
        leftMarginWrapper = this.props.addLeftMargin
      }
    }

    let rightMarginWrapper = null
    if (this.props.addRightMargin) {
      if (typeof this.props.addRightMargin === 'function') {
        rightMarginWrapper = this.props.addRightMargin()
      } else {
        rightMarginWrapper = this.props.addRightMargin
      }
    }

    return (
      <View style={[styles.inputWrapper, this.props.styleWrapper]}>
        {leftMarginWrapper}
        <TextInput
          maxLength={50}
          placeholderTextColor={Styles.colors.textInputPlaceholder}
          underlineColorAndroid="transparent"
          {...this.props}
          style={[styles.textInput, this.props.style]} // This has to be after the catch-all, otherwise it will be overwritten.
        />
        {rightMarginWrapper}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'center',
    backgroundColor: Styles.colors.textInputBackground,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Styles.colors.textInputBorder,
    margin: 3
  },
  iconWrapper: {
    width: 35,
    paddingLeft: 10
  },
  icon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: scaledSize(16, {maxDiff: 4}),
    color: Styles.colors.textBlue
  },
  textInput: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {maxDiff: 4}),
    width: '100%',
    // width: 200,
    // borderRadius: 5,
    padding: scaledSize(7, {maxDiff: 2}),
    paddingVertical: scaledSize(7)
  }
})
