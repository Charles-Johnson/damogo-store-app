import React from 'react';
import { StyleSheet } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

import Config from './common/Config';


export default class SlideShow extends React.Component {
  _onDone = () => {
    this.props.navigation.navigate("Login");
  }

  render() {
    return <AppIntroSlider slides={slides} onDone={this._onDone} showSkipButton={true} onSkip={this._onDone} />;
  }
}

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
    image: Config.images.generalSlideShow1,
    imageStyle: styles.image,
    backgroundColor: '#86cef0',
  },
  {
    key: 'carouselTwo',
    title: 'REACH NEW CUSTOMERS',
    text: 'Increase exporsure to new and\nlocal customers thru our platform',
    image: Config.images.generalSlideShow2,
    imageStyle: styles.image,
    backgroundColor: '#0093d7',
  },
  {
    key: 'carouselThree',
    title: 'FREE MARKETING',
    text: 'Get promoted thru our sns, press\nreleases, and emails.\n\nIn addition, show that you care\n about the planet and benefit from\nbeing an socially responsible\n business. Do good for the planet\n while doing business.',
    image: Config.images.generalSlideShow3,
    imageStyle: styles.image,
    backgroundColor: '#032e4a',
  },
  {
    key: 'carouselFour',
    title: 'COMPLETELY RISK-FREE',
    text: 'Free sign up, no monthly charges, no\nminimum terms, and you can cancel\n anytime',
    image: Config.images.generalSlideShow3,
    imageStyle: styles.image,
    backgroundColor: 'cornflowerblue',
  }
];