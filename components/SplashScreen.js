import React from 'react';
import {
    View,
    Text,
    Image,
} from 'react-native'

import Config from './common/Config';
import Styles from './common/Styles';

export default class SplashScreen extends React.Component {
    render() {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#ffffff'
                }}>
                <View
                    style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                    <Image
                        style={{
                            height: 60,
                            width: 200,
                            // borderWidth: 1, borderColor: 'red',
                        }}
                        resizeMode='contain'
                        source={Config.images.damogoLogo} />
                    <Text
                        style={{
                            fontFamily: Styles.fonts.mainFontRegular,
                            color: Styles.colors.darkGrey,
                            fontSize: 16,
                            // marginTop: 10
                        }}>
                        Save on food. Stop waste.
                        </Text>
                </View>
            </View>
        )
    }
}