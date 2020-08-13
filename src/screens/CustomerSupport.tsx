import React from 'react'
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet
} from 'react-native'

import Header from '../components/Header'
import Config from '../config/Config'
import Styles from '../config/Styles'
import DGText from '../components/DGTextStore'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {MainDrawerParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
type Props = {
  route: RouteProp<MainDrawerParamList, 'CustomerSupport'>
}
export default class CustomerSupport extends React.Component<Props> {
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
    const thisName = this.props.route.params.name

    return (
      <View style={Styles.view.mainContainer}>
        <Header title={thisName} left="back" />
        <ScrollView>
          <View style={styles.body}>
            <DGText style={styles.text}>
              {Config.i18n('customerServiceText')}
            </DGText>
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                style={styles.mailLink}
                onPress={this.mailPressed}>
                <Text style={styles.mailText}>
                  {Config.customerServiceEmail}!
                </Text>
              </TouchableOpacity>
              <DGText style={styles.orStyle}>{Config.i18n('orDivider')}</DGText>
              <View style={styles.whatsappMeWrapper}>
                <DGText style={styles.itemIconText}>{'\uf232'}</DGText>
                <DGText> {Config.i18n('contactCSviaWS')} </DGText>
                <TouchableOpacity onPress={this.whatsAppMe}>
                  <DGText style={styles.linkStyle}>
                    {Config.i18n('hereLink')}
                  </DGText>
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
    marginTop: 15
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
  itemIconText: {
    fontFamily: Styles.fonts.awesomeBrands,
    fontSize: 20,
    color: Styles.colors.medBlue2
  },
  orStyle: {
    fontSize: 20,
    marginVertical: scaledSize(20, {maxDiff: 5})
  },
  whatsappMeWrapper: {flexDirection: 'row', alignItems: 'center'}
})
