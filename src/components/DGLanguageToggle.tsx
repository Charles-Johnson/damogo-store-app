import React from 'react'
import {StyleSheet, TouchableOpacity, View, Text, ViewStyle} from 'react-native'
import Analytics from 'appcenter-analytics'

import Config from '../config/Config'
import Styles from '../config/Styles'
import DGText from './DGTextStore'
import OutsideClickWrapper from './OutsideClickWrapper'
import {SupportedLanguage} from '../config/Lang'

const languages = {
  id: 'Bahasa Indonesia',
  en: 'English',
  ko: '한국어'
}

type Props = {onToggle: () => void; style: ViewStyle}

type State = {dropped: boolean}

export default class DGLanguageToggle extends React.Component<Props, State> {
  state = {
    dropped: false
  }

  toggleLanguage(l: SupportedLanguage) {
    this.setState({dropped: false})
    Config.log(5, 'DGLanguageToggle: toggleLanguage.')

    Config.setToStorage('lang', l)
      .then(() => {
        if (this.props.onToggle) {
          this.props.onToggle()
        }
      })
      .catch(error => {
        Analytics.trackEvent('ERROR', {toggleLanguage: JSON.stringify(error)})
        Config.log(5, 'Config: toggleLanguage: error:', error)
      })
  }

  render() {
    const {medBlue2, midGrey2} = Styles.colors

    return (
      <OutsideClickWrapper
        visible={this.state.dropped}
        onOutsideClick={() => this.setState({dropped: false})}>
        <View style={[styles.langWrapper, this.props.style]}>
          <TouchableOpacity
            onPress={() =>
              this.setState(({dropped: prev}) => ({dropped: !prev}))
            }>
            <Text style={[styles.selectedLangWrapper]}>
              <DGText style={styles.selectedLang}>
                {languages[Config.lang]}
              </DGText>
              <DGText
                style={{
                  fontFamily: Styles.fonts.awesomeSolid,
                  color: medBlue2
                }}>
                {' \uf0dd'}
              </DGText>
            </Text>
          </TouchableOpacity>
          {/* {this.state.dropped && ( */}
          <View
            style={[
              styles.droppedWrapper,
              !this.state.dropped && {opacity: 0, height: 0}
            ]}>
            {(Object.keys(languages) as SupportedLanguage[]).map(key => {
              const color = Config.lang === key ? medBlue2 : midGrey2
              return (
                <TouchableOpacity
                  key={key}
                  onPress={() => this.toggleLanguage(key)}>
                  <Text style={[styles.langText, {color}]}>
                    {languages[key]}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </View>
          {/* )} */}
        </View>
      </OutsideClickWrapper>
    )
  }
}

const styles = StyleSheet.create({
  langWrapper: {
    position: 'absolute',
    top: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  selectedLangWrapper: {
    textAlign: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 80,
    padding: 8,
    borderColor: Styles.colors.medBlue2,
    borderWidth: 1,
    borderRadius: 15
  },
  selectedLang: {
    fontSize: 14,
    color: Styles.colors.medBlue2,
    width: '100%'
  },
  droppedWrapper: {
    marginVertical: 10,
    minWidth: 80,
    paddingVertical: 4,
    minHeight: 0,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    // paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5
  },
  langText: {
    fontSize: 11,
    paddingHorizontal: 10,
    textAlign: 'center',
    paddingVertical: 8,
    fontWeight: '600',
    width: '100%'
  }
})
