import React from 'react';
import { StyleSheet } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

import MainDrawer from './App.js'
import Config from './services/config';

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 320,
  }
});

const slides = [
  {
    key: 'carouselOne',
    title: 'INCREASE REVENUE\n \ and save on costs!',
    text: 'Sell food you would otherwise\nthrown away at the end of the\nday and reduce costs!',
    image: Config.images.generalFirstLaunch1,
    imageStyle: styles.image,
    backgroundColor: '#59b2ab',
  },
  {
    key: 'carouselTwo',
    title: 'REACH NEW CUSTOMERS',
    text: 'Increase exporsure to new and\nlocal customers thru our platform',
    image: Config.images.generalFirstLaunch2,
    imageStyle: styles.image,
    backgroundColor: '#febe29',
  },
  {
    key: 'carouselThree',
    title: 'FREE MARKETING',
    text: 'Get promoted thru our sns, press\nreleases, and emails.\n\nIn addition, show that you care\n about the planet and benefit from\nbeing an socially responsible\n business. Do good for the planet\n while doing business.',
    image: Config.images.generalFirstLaunch3,
    imageStyle: styles.image,
    backgroundColor: '#22bcb5',
  },
  {
    key: 'carouselFour',
    title: 'COMPLETELY RISK-FREE',
    text: 'Free sign up, no monthly charges, no\nminimum terms, and you can cancel\n anytime',
    image: Config.images.generalFirstLaunch3,
    imageStyle: styles.image,
    backgroundColor: 'cornflowerblue',
  }
];

export default class FirstLaunch extends React.Component {
  
    constructor(){
        super();
        this.state = {
            showRealApp: false
          }
      }
    
  _onDone = () => {
    this.setState({ showRealApp: true });
  }
  render() {
    if (this.state.showRealApp) {
      return <MainDrawer />;
    } else {
      return <AppIntroSlider slides={slides} onDone={this._onDone} showSkipButton={true} onSkip={this._onDone}/>;
    }
  }
}