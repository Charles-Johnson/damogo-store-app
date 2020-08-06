import React from 'react'
import {TouchableOpacity, Text, StyleSheet} from 'react-native'

// import Config from './Config';
import Styles from '../config/Styles'
import {scaledSize} from '../damogo-ui/sizeUtils'

export default class DGButton extends React.Component {
  render() {
    return (
      <TouchableOpacity
        {...this.props}
        style={[styles.buttonWrapper, this.props.style]}
        onPress={this.props.onPress}>
        <Text style={[styles.text, this.props.textStyle]}>
          {this.props.text}
        </Text>
      </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
  buttonWrapper: {
    marginVertical: 20,
    width: 200,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: Styles.colors.buttonBackground
    // borderWidth: 1, borderColor: "black",
  },
  text: {
    fontFamily: Styles.fonts.mainFontBold,
    color: Styles.colors.buttonTextColor,
    fontSize: scaledSize(16, {maxDiff: 3})
  }
})
