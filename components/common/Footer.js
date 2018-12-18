import React from 'react';
import {
    StyleSheet,
    View,
    TouchableOpacity,
} from 'react-native';

import { withNavigation } from 'react-navigation';

import Config from './Config';
import Styles from './Styles';
import DGText from './DGText';

class Footer extends React.Component {
    state = {
        numSold: Config.allSold.length,
        // numSold: 234,
        // numSold: 23,
        // numSold: 2,
        // numSold: 0,
    }

    componentDidMount() {
        Config.log(3, "Footer: componentDidMount.");

        // Listen for any changes in the offer list.
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);
    }

    componentWillUnmount() {
        Config.log(5, "Footer: componentWillUnmount.");
        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);
    }

    offersUpdatedHandler = () => {
        Config.log(5, "Footer: offersUpdatedHandler: handler: List updated.");
        this.setState({ numSold: Config.allSold.length, });  // Get the number sold from Config.allSold.
    }

    pressedClose() {
        Config.log(3, "Footer: pressedClose.");

        this.props.onCloseAll();  // Call the provided function!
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

        // Only show number sold badge, if more than 0.
        let numSoldBadge = null;
        if (this.state.numSold > 0) {
            numSoldBadge = (<DGText style={styles.numSoldText}>{this.state.numSold}</DGText>);
        }

        let closeButton = null;
        if (Config.exists('onCloseAll', this.props)) {
            closeButton = (
                <TouchableOpacity style={styles.iconTextWrapper} onPress={() => this.pressedClose()}>
                    <DGText style={[styles.iconText, (this.props.active === 'close') ? styles.iconTextEnabled : null]}>{'\uf52a'}</DGText>
                </TouchableOpacity>
            );
        }

        return (
            <View style={styles.footerWrapper}>
                {closeButton}
                <TouchableOpacity style={styles.iconTextWrapper} onPress={() => this.pressedOffers()}>
                    <DGText style={[styles.iconText, (this.props.active === 'offers') ? styles.iconTextEnabled : null]}>{'\uf015'}</DGText>
                    {numSoldBadge}
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconTextWrapper} onPress={() => this.pressedTemplates()}>
                    <DGText style={[styles.iconText, (this.props.active === 'templates') ? styles.iconTextEnabled : null]}>{'\uf067'}</DGText>
                </TouchableOpacity>
            </View>
        )
    }
}

export default withNavigation(Footer);

const styles = StyleSheet.create({
    footerWrapper: {
        position: 'relative',
        bottom: 0,
        width: '100%',
        height: 50,
        backgroundColor: Styles.colors.footerBackground,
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
        color: Styles.colors.footerText,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
    },
    iconTextEnabled: {
        color: Styles.colors.footerTextAccent,
        fontSize: 30,
    },
    numSoldText: {
        paddingHorizontal: 5,
        // paddingTop: 3,
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 15,
        color: Styles.colors.backgroundWhite,
        backgroundColor: Styles.colors.brightRed,
        position: 'absolute',
        // zIndex: '100',
        // width: 15,
        // lineHeight: 15,
        top: 5,
        // left: 10,
        textAlign: 'center',
        textAlignVertical: 'center',
        includeFontPadding: false,
        borderRadius: 20,
        borderWidth: 2, borderColor: Styles.colors.backgroundWhite,
    }
});