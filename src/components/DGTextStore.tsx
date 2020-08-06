import React from 'react'
import {StyleSheet} from 'react-native'
import DGText, {DGTextProps} from '../damogo-ui/DGText'

export default (props: DGTextProps) => (
  <DGText {...props} style={[styles.textStyleStore, props.style]} />
)

const styles = StyleSheet.create({
  textStyleStore: {
    fontFamily: 'NotoSans-Regular'
  }
})
