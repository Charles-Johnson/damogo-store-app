import React from 'react'
import {View, Image, TouchableOpacity, StyleSheet} from 'react-native'

import Styles from '../config/Styles'
import DGText from './DGTextStore'
import {useSafeArea} from 'react-native-safe-area-context'
import {useNavigation} from '@react-navigation/native'

class HeaderClass extends React.Component {
  renderNavIcon(inIcon, iconClickHandler, right) {
    let thisIcon = null
    if (typeof inIcon === 'string') {
      thisIcon = <DGText style={styles.navIconText}>{inIcon}</DGText>
    } else {
      thisIcon = (
        <Image style={styles.navIconImg} resizeMode="contain" source={inIcon} />
      )
    }

    // Determine what side to put the icon on.
    let side = {left: 0}
    if (typeof right !== 'undefined' && right !== null && right) {
      side = {right: 0}
    } // If on right.

    return (
      <TouchableOpacity
        onPress={iconClickHandler}
        style={[styles.navIconBtn, side]}>
        {thisIcon}
      </TouchableOpacity>
    )
  }

  render() {
    // Icon on the left side.
    let leftIcon = null
    if (this.props.left) {
      // Then see if one was requested.
      if (typeof this.props.left === 'string') {
        if (this.props.left === 'back') {
          leftIcon = this.renderNavIcon('\uf053', () => {
            console.log('navigation', this.props.navigation)
            if (this.props.navigation.canGoBack()) {
              this.props.navigation.goBack()
            }
          })
        } // For some reason, the goBack needs to be called explicitly.
        else if (this.props.left === 'drawer') {
          leftIcon = this.renderNavIcon(
            '\uf0c9',
            this.props.navigation.openDrawer
          )
        }
      } else {
        leftIcon = this.renderNavIcon(
          this.props.left.icon,
          this.props.left.onPress
        )
      }
    } else if (this.props.right) {
      //if right icon exists, allocate width for left icon so that title is centered
      leftIcon = this.renderNavIcon('', () => {}, true)
    }
    // }
    // else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");

    // Icon on the right side.
    let rightIcon = null
    if (this.props.right) {
      // Then see if one was requested.
      rightIcon = this.renderNavIcon(
        this.props.right.icon,
        this.props.right.onPress,
        true
      )
    } else if (this.props.left) {
      //if left icon exists, allocate width for right icon so that title is centered
      rightIcon = this.renderNavIcon('', () => {}, true)
    }

    let centerTitle = null
    if (this.props.title) {
      if (typeof this.props.title === 'string') {
        centerTitle = (
          <DGText
            style={[styles.headerTitle, this.props.titleStyle]}
            numberOfLines={1}>
            {this.props.title}
          </DGText>
        )
      } else {
        centerTitle = this.props.title
      }
    }

    return (
      <View style={[styles.mainWrapper, {paddingTop: this.props.paddingTop}]}>
        <View style={[styles.mainContent, this.props.mainContentStyles]}>
          {leftIcon}
          {centerTitle}
          {rightIcon}
        </View>
        {this.props.addUnderHeader || null}
      </View>
    )
  }
}

const Header = props => {
  const navigation = useNavigation()
  const {top: paddingTop} = useSafeArea()
  return (
    <HeaderClass {...props} paddingTop={paddingTop} navigation={navigation} />
  )
}
export default Header

const styles = StyleSheet.create({
  mainWrapper: {
    width: '100%',
    backgroundColor: Styles.colors.headerBackground,
    justifyContent: 'center',
    alignItems: 'center',
    ...Styles.view.dropShadow
  },
  mainContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: '100%',
    position: 'relative'
  },
  navIconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25,
    color: Styles.colors.headerText
  },
  navIconImg: {width: 20},
  navIconBtn: {
    height: '100%',
    width: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerTitle: {
    color: Styles.colors.headerText,
    fontSize: 20,
    flex: 1,
    textAlign: 'center'
  }
})
