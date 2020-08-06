import React from 'react'
import {
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  StyleSheet
} from 'react-native'

import Styles from '../config/Styles'
import {scaledSize} from '../damogo-ui/sizeUtils'

type Props<T> = {
  enabled: boolean
  value: T
  onPress: (value: T) => void
  custStyle?: StyleProp<ViewStyle>
  textStyle?: StyleProp<ViewStyle>
}

// Display component for generating filter toggle buttons.
export default class FilterButton<T> extends React.Component<Props<T>> {
  render() {
    // Config.log(3, "FilterButton: render.", this.props.custStyle);
    // Defaults.
    let enabledFilter = null
    let closeIcon = '\uf0c8'

    // If the current state processed is a displayed state.
    if (this.props.enabled) {
      enabledFilter = styles.filterToggleEnabled
      closeIcon = '\uf14a'
    }

    // return the JSX snippet!
    return (
      <TouchableOpacity
        style={[styles.filterToggle, this.props.custStyle, enabledFilter]}
        onPress={() => this.props.onPress(this.props.value)}>
        <Text style={[styles.filterToggleClose, this.props.textStyle]}>
          {closeIcon}
        </Text>
        <Text style={[styles.filterToggleText, this.props.textStyle]}>
          {this.props.value}
        </Text>
      </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
  filterToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 30,
    backgroundColor: Styles.colors.disabledGrey,
    borderRadius: 20
  },
  filterToggleClose: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: scaledSize(12, {maxDiff: 2}),
    color: Styles.colors.disabledGreyClose,
    marginHorizontal: scaledSize(6, {maxDiff: 2})
  },
  filterToggleText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(12, {maxDiff: 2}),
    color: Styles.colors.textWhite,
    marginHorizontal: scaledSize(6, {maxDiff: 2})
  },
  filterToggleEnabled: {
    backgroundColor: Styles.colors.enabledBlue
  }
})
