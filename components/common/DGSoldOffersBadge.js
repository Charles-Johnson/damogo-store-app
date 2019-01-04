import React from 'react';
import {
    StyleSheet,
    Text,
} from 'react-native';

import { withNavigation } from 'react-navigation';

import Config from './Config';
import Styles from './Styles';

class DGSoldOffersBadge extends React.Component {

    state = {
        count: 0,
    }

    componentDidMount() {
        Config.log(3, "DGSoldOffersBadge: componentWillUnmount.");
        // this.focusListener = this.props.navigation.addListener('willFocus', () => this.fetchCountBadge());
        Config.addNewSoldUpdatedListener(this.fetchCountBadge);
    }

    componentWillUnmount() {
        Config.log(3, "DGSoldOffersBadge: componentWillUnmount.");

        // this.focusListener.remove();
        Config.removeNewSoldUpdatedListener(this.fetchCountBadge);
    }

    fetchCountBadge = () => {
        Config.log(3, "DGSoldOffersBadge: fetchCountBadge.");
        // Config.log(5, "DGSoldOffersBadge: fetchCoundBadge: numNewSold:", Config.numNewSold);

        this.setState({ count: Config.numNewSold, });

        // connectApi.item(URL)
        //     .then(number => {
        //         this.setState({ count: number })
        //     })
        //     .catch(error => {
        //         console.error(error)
        //     })
    }

    render() {
        const { count } = this.state;
        return (count > 0) ? (<Text style={styles.numSoldText}>{count}</Text>) : null;
    }
}

const styles = StyleSheet.create({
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
        top: -5,
        left: 20,
        // left: 10,
        textAlign: 'center',
        textAlignVertical: 'center',
        includeFontPadding: false,
        borderRadius: 20,
        // borderWidth: 2, borderColor: Styles.colors.backgroundWhite,
    }
});

export default withNavigation(DGSoldOffersBadge);