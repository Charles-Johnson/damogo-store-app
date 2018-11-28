import React, { Component } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import Config from './Config';
import Styles from './Styles';

export default class Header extends Component {
    render() {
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
                    height: 60,
                    width: '100%',
                    position: 'relative',
                }}>
                    <TouchableOpacity
                        onPress={() => {
                            if (typeof this.props.navigation !== 'undefined') this.props.navigation.openDrawer();
                            else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");
                        }}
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
                            fontFamily: 'FontAwesome',
                            fontSize: 25,
                            color: Styles.colors.textBlue,
                        }} ></Text>
                    </TouchableOpacity>
                    <Text style={{
                        fontFamily: Styles.fonts.mainFontRegular,
                        color: Styles.colors.textBlue,
                        fontSize: 25,
                    }}>{this.props.title}</Text>
                    <View>
                        {(this.props.filterFunction) ? <TouchableOpacity onPress={() => this.props.filterFunction()}><Text>ICON</Text></TouchableOpacity> : null}

                    </View>
                </View>
                {(typeof this.props.addUnderHeader !== 'undefined' && this.props.addUnderHeader !== null) ? this.props.addUnderHeader : null}
            </View>
        )
    }
}
