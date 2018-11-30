import React, { Component } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import Config from './Config';
import Styles from './Styles';

export default class Header extends Component {
    renderNavIcon(iconUnicode, iconClickHandler) {
        return (
            <TouchableOpacity
                onPress={() => iconClickHandler()}  // Need to use an empty parameter to make goBack() happy.
                style={{
                    height: '100%',
                    width: 60,
                    // marginLeft: 10,
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'absolute',
                    left: 0,
                    // borderWidth: 1, borderColor: 'red',
                }}
            >
                <Text style={{
                    fontFamily: Styles.fonts.awesomeRegular,
                    fontSize: 25,
                    color: Styles.colors.textBlue,
                }} >{iconUnicode}</Text>
            </TouchableOpacity>
        )
    };

    render() {
        // Icon on the left side.
        let actionIcon = null;

        if (Config.exists('navigation', this.props)) {  // First check if the icon can do anything. If it can't, I don't want to display it.
            if (Config.exists('action'), this.props) {  // Then see if one was requested.
                if (this.props.action === 'back') { actionIcon = this.renderNavIcon('\uf104', this.props.navigation.goBack); }
                else if (this.props.action === 'drawer') { actionIcon = this.renderNavIcon('\uf0c9', this.props.navigation.openDrawer); }
            }
        }
        else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");

        return (
            <View style={{
                width: '100%',
                backgroundColor: Styles.colors.backgroundWhite,
                justifyContent: 'center',
                alignItems: 'center',
                ...Styles.common.dropShadow,
            }}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 50,
                    width: '100%',
                    position: 'relative',
                }}>
                    {actionIcon}
                    <Text style={{
                        fontFamily: Styles.fonts.mainFontRegular,
                        color: Styles.colors.textBlue,
                        fontSize: 25,
                    }}>{this.props.title}</Text>
                    <View>
                        {(this.props.filterFunction) ? <TouchableOpacity onPress={() => this.props.filterFunction()}><Text>ICON</Text></TouchableOpacity> : null}
                    </View>
                </View>
                {Config.exists('addUnderHeader', this.props) ? this.props.addUnderHeader : null}
            </View>
        )
    }
}
