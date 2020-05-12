import React from 'react'
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Image,
  Platform
} from 'react-native'

import Header from './common/Header'
import Config from './common/Config'
import Styles from './common/Styles'
import DGText from './common/DGTextStore'

export default class CustomerSupport extends React.Component {
  static navigationOptions = {header: null}

  mailPressed = () => {
    Config.log(5, 'CustomerSupport: mailPressed.')
    Linking.openURL(
      `mailto:${
        Config.customerServiceEmail
      }?subject=Store App - Support Request`
    )
  }
  whatsAppMe = () => {
    const url = 'https://wa.me/6281317561379'
    Linking.canOpenURL(url)
      .then(supported => {
        if (!supported) {
          Config.log(1, 'CustomerSupport: whatsAppMe: Can not open wa.me link!')
        } else {
          return Linking.openURL(url)
        }
      })
      .catch(error => {
        Config.log(1, 'CustomerSupport: whatsAppMe: ERROR:', error)
      })
  }

  render() {
    Config.log(3, 'CustomerSupport: render.')
    // Config.log(5, "CustomerSupport: render: this.props:", this.props);

    // const thisName = "Customer Support";
    const thisName = this.props.navigation.state.params.name

    return (
      <View style={Styles.view.mainContainer}>
        <Header style={styles.headerText} title={thisName} left="back" />
        <ScrollView>
          <View style={styles.body}>
            <DGText style={styles.text}>
              {Config.i18n('customerServiceText')}
            </DGText>
            <TouchableOpacity
              style={styles.mailLink}
              onPress={this.mailPressed}>
              <Text style={styles.mailText}>
                {Config.customerServiceEmail}!
              </Text>
            </TouchableOpacity>
            <View>
              <View style={{flexDirection: 'row'}}>
                <Image
                  source={Config.images.whatsappIcon}
                  style={styles.imageStyle}
                />
                <DGText> WhatsApp our CS team by clicking </DGText>
                <TouchableOpacity onPress={this.whatsAppMe}>
                  <DGText style={styles.linkStyle}>here</DGText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    margin: 20
  },
  text: {
    fontSize: 20
  },
  mailLink: {
    margin: 20
  },
  mailText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 24,
    color: Styles.colors.textBlue,
    textAlign: 'center'
  },
  linkStyle: {
    textDecorationLine: 'underline',
    color: Styles.colors.medBlue2
  },
  imageStyle: {width: 20, height: 20, alignItems: 'center'}
})
