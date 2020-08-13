import React from 'react'
import {View, ScrollView, StyleSheet} from 'react-native'

import Header from '../components/Header'
import Config from '../config/Config'
import Styles from '../config/Styles'
import DGText from '../components/DGTextStore'
import {RouteProp} from '@react-navigation/native'
import {MainDrawerParamList} from 'src/navigation'
import {StringKey} from 'src/config/Lang'

type Props = {
  route: RouteProp<MainDrawerParamList, 'HowToUse'>
}

export default class HowToUse extends React.Component<Props> {
  // static navigationOptions = {header: null}

  render() {
    Config.log(3, 'HowToUse: render.')
    // Config.log(5, "HowToUse: render: this.props:", this.props);

    // const thisName = "How to Use";
    const thisName = this.props.route.params.name
    const renderList = [1, 2, 3, 4, 5]
    let List = []
    for (let i = 0; i < renderList.length; i++) {
      const quesKey = 'howToUseQuestion' + renderList[i]
      const ansKey = 'howToUseAnswer' + renderList[i]
      List.push(
        <View style={styles.qanda} key={i}>
          <DGText style={styles.question}>
            {Config.i18n(quesKey as StringKey)}
          </DGText>
          <DGText style={styles.answer}>
            {Config.i18n(ansKey as StringKey)}
          </DGText>
        </View>
      )
    }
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
