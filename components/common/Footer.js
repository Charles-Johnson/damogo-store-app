import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import { withNavigation } from 'react-navigation';

import Config from './Config';
import Styles from './Styles';

class Footer extends React.Component {
    pressedClose() {
        Config.log(3, "Footer: pressedClose.");
    }

    pressedOffers() {
        Config.log(3, "Footer: pressedOffers.");
        this.props.navigation.navigate('AllOffers');
    }

    pressedTemplates() {
        Config.log(3, "Footer: pressedTemplates.");
        this.props.navigation.navigate('AllTemplates');
    }

    render() {
        return (
            <View style={styles.footerWrapper}>
                <TouchableOpacity style={styles.iconTextWrapper} onPress={() => this.pressedClose()}>
                    <Text style={[styles.iconText, (this.props.active === 'close') ? styles.iconTextEnabled : null]}>{'\uf52a'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconTextWrapper} onPress={() => this.pressedOffers()}>
                    <Text style={[styles.iconText, (this.props.active === 'offers') ? styles.iconTextEnabled : null]}>{'\uf015'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconTextWrapper} onPress={() => this.pressedTemplates()}>
                    <Text style={[styles.iconText, (this.props.active === 'templates') ? styles.iconTextEnabled : null]}>{'\uf067'}</Text>
                </TouchableOpacity>
            </View>
        )
    }
}

export default withNavigation(Footer);

const styles = {
    footerWrapper: {
        position: 'relative',
        bottom: 0,
        width: '100%',
        height: 50,
        backgroundColor: Styles.colors.backgroundWhite,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: Styles.colors.disabledGrey,
    },
    iconTextWrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 50,
        // paddingVertical: 10,
        // paddingHorizontal: 30,
        // borderWidth: 1, borderColor: 'red',
    },
    iconText: {
        color: Styles.colors.disabledGrey,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
    },
    iconTextEnabled: {
        color: Styles.colors.enabledBlue,
        fontSize: 30,
    }
}