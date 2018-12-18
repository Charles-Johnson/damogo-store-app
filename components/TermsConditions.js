import React from 'react';
import {
    View,
    ScrollView,
    Text,
    StyleSheet
} from 'react-native'

import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';

export default class TermsConditions extends React.Component {
    static navigationOptions = { header: null, }

    render() {
        Config.log(3, "TermsConditions: render.");
        // Config.log(5, "TermsConditions: render: this.props:", this.props);

        // const thisName = "Terms & Conditions";
        const thisName = this.props.navigation.state.params.name;

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView>
                    <View style={styles.body}>
                        <Text style={styles.text}>
                            {Config.i18n("termsAndConditionsText")}
                        </Text>
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    body: {
        margin: 20,
    },
    text: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 15
    }
});