import React from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';

export default class DGTextInput extends React.Component {
    render() {
        let leftMarginWrapper = null;
        if (Config.exists("icon", this.props)) {
            leftMarginWrapper = (
                <View style={styles.iconWrapper}>
                    <Text style={styles.icon}>{this.props.icon}</Text>
                </View>
            );
        }

        if (Config.exists("addLeftMargin", this.props)) {
            if (typeof this.props.addLeftMargin === 'function') leftMarginWrapper = this.props.addLeftMargin();
            else leftMarginWrapper = this.props.addLeftMargin;
        }

        let rightMarginWrapper = null;
        if (Config.exists("addRightMargin", this.props)) {
            if (typeof this.props.rightMarginWrapper === 'function') rightMarginWrapper = this.props.addRightMargin();
            else rightMarginWrapper = this.props.addRightMargin;
        }

        return (
            <View style={[styles.inputWrapper, this.props.styleWrapper]}>
                {leftMarginWrapper}
                <TextInput
                    maxLength={50}
                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                    underlineColorAndroid="transparent"
                    {...this.props}
                    style={[styles.textInput, this.props.style]}  // This has to be after the catch-all, otherwise it will be overwritten.
                />
                {rightMarginWrapper}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        backgroundColor: Styles.colors.textInputBackground,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Styles.colors.textInputBorder,
        margin: 3,
    },
    iconWrapper: {
        width: 35,
        paddingLeft: 10,
    },
    icon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textBlue,
    },
    textInput: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 18,
        width: '100%',
        // width: 200,
        // borderRadius: 5,
        padding: 7,
        // backgroundColor: 'green',
    },
});