import React from 'react'
import {View, ScrollView, StyleSheet} from 'react-native'

import Header from '../components/Header'
import Config from '../config/Config'
import Styles from '../config/Styles'
import DGText from '../components/DGTextStore'
import {RouteProp} from '@react-navigation/native'
import {MainDrawerParamList} from 'src/navigation'

type Props = {
  route: RouteProp<MainDrawerParamList, 'HowToUse'>
}

export default class HowToUse extends React.Component<Props> {
  render() {
    Config.log(3, 'HowToUse: render.')
    const thisName = this.props.route.params.name
    let List = Config.i18nHowToUseArray('howToUseArray').map(obj => (
      <View style={styles.qanda} key={obj.answer}>
        <DGText style={styles.question}>{obj.question}</DGText>
        <DGText style={styles.answer}>{obj.answer}</DGText>
      </View>
    ))

    return (
      <View style={Styles.view.mainContainer}>
        <Header title={thisName} left="back" />
        <ScrollView>
          <View style={styles.body}>{List}</View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    margin: 20
  },
  qanda: {
    marginBottom: 25
  },
  question: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 18,
    color: Styles.colors.textBlue
  },
  answer: {
    marginTop: 10,
    marginLeft: 10
  }
})
