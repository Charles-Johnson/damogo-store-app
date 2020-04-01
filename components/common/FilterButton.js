import React from 'react'
import {Text, TouchableOpacity} from 'react-native'

import Styles from './Styles'

// Display component for generating filter toggle buttons.
export default class FilterButton extends React.Component {
  render() {
    // Config.log(3, "FilterButton: render.", this.props.custStyle);
    // Defaults.
    let enabledFilter = null
    let closeIcon = '\uf0c8'

    // If the current state processed is a displayed state.
    if (this.props.enabled) {
      enabledFilter = Styles.view.filterToggleEnabled
      closeIcon = '\uf14a'
    }

    // return the JSX snippet!
    return (
      <TouchableOpacity
        style={[Styles.view.filterToggle, this.props.custStyle, enabledFilter]}
        onPress={() => this.props.onPress(this.props.value)}>
        <Text style={[Styles.text.filterToggleClose, this.props.textStyle]}>
          {closeIcon}
        </Text>
        <Text style={[Styles.text.filterToggleText, this.props.textStyle]}>
          {this.props.value}
        </Text>
      </TouchableOpacity>
    )
  }
}
