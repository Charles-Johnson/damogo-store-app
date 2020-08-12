import React from 'react'
import {StyleSheet, Text} from 'react-native'

import Config from '../config/Config'
import Styles from '../config/Styles'
import {useNavigation} from '@react-navigation/native'

class DGSoldOffersBadgeClass extends React.Component {
  state = {
    count: 0
  }

  componentDidMount() {
    Config.log(3, 'DGSoldOffersBadge: componentWillUnmount.')
    // this.focusListener = this.props.navigation.addListener('willFocus', () => this.fetchCountBadge());
    Config.addNewSoldUpdatedListener(this.fetchCountBadge)
  }

  componentWillUnmount() {
    Config.log(3, 'DGSoldOffersBadge: componentWillUnmount.')

    // this.focusListener.remove();
    Config.removeNewSoldUpdatedListener(this.fetchCountBadge)
  }

  fetchCountBadge = () => {
    Config.log(3, 'DGSoldOffersBadge: fetchCountBadge.')
    // Config.log(5, "DGSoldOffersBadge: fetchCoundBadge: numNewSold:", Config.numNewSold);
    if (Config.profile) {
      this.setState({
        count: Config.profile.pilot ? Config.reservedCount : Config.numNewSold
      })
    }
  }

  render() {
    const {count} = this.state
    return count > 0 ? <Text style={styles.numSoldText}>{count}</Text> : null
  }
}

const styles = StyleSheet.create({
  numSoldText: {
    paddingHorizontal: 5,
    // paddingTop: 3,
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 15,
    color: Styles.colors.backgroundWhite,
    backgroundColor: Styles.colors.brightRed,
    position: 'absolute',
    // zIndex: '100',
    // width: 15,
    // lineHeight: 15,
    top: -5,
    left: 20,
    // left: 10,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
    borderRadius: 20
    // borderWidth: 2, borderColor: Styles.colors.backgroundWhite,
  }
})

const DGSoldOffersBadge = props => {
  const navigation = useNavigation()
  return <DGSoldOffersBadgeClass {...props} navigation={navigation} />
}
export default DGSoldOffersBadge
