import React from 'react'
import {StyleSheet, View} from 'react-native'

type Props = {
  children: JSX.Element
  visible: boolean
  onOutsideClick: () => void
}
// TODO: Test on android && check other solutions
const OutsideClickWrapper = ({
  onOutsideClick,
  visible,
  children
}: Props): JSX.Element => {
  return visible ? (
    <View
      style={[styles.wrapper]}
      onTouchEnd={() => onOutsideClick && onOutsideClick()}>
      {children}
    </View>
  ) : (
    children
  )
}

export default OutsideClickWrapper

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    right: 0,
    left: 0,
    top: 0,
    zIndex: 2,
    bottom: 0
  }
})
