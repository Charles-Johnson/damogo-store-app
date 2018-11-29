import React, { Component } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';
import { StackActions } from 'react-navigation';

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
                {(typeof this.props.goBack !== 'undefined' && this.props.goBack !== null) ?
                    <TouchableOpacity
                        onPress={() => {
                            if (this.props.navigation === 'goBack') this.props.navigation.goBack();//console.log("HOW TO GO BACK",this.props.navigation)
                            else if(typeof this.props.navigation !== 'undefined') this.props.navigation.dismiss()
                            else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");
                            // all functions available in navigation
                            // closeDrawer: ƒ closeDrawer()
                                // dismiss: ƒ dismiss() + dissmisses the last stack opened => going to HomeStoreUploads
                            // goBack: ƒ goBack(key)
                            // navigate: ƒ navigate(navigateTo, params, action)
                            // openDrawer: ƒ openDrawer()
                                // pop: ƒ pop(n, params) + goes to login because no reset yet
                                // popToTop: ƒ popToTop(params) + same with pop
                            // push: ƒ push(routeName, params, action)
                            // replace: ƒ replace(replaceWith, params, action, newKey)
                            // reset: ƒ reset(actions, index)
                            // setParams: ƒ setParams(params)
                            // toggleDrawer: ƒ toggleDrawer()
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
                        }} ></Text>
                    </TouchableOpacity> :
                    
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
                    </TouchableOpacity>}

                    <Text style={{
                        fontFamily: Styles.fonts.mainFontRegular,
                        color: Styles.colors.textBlue,
                        fontSize: 25,
                    }}>{this.props.title}</Text>

                    <View 
                    style={{
                        height: '100%',
                        width: 60,
                        // marginLeft: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'absolute',
                        right: 0}}>
                        {(typeof this.props.filterFunction !== 'undefined' && this.props.filterFunction !== null) ? 
                        <TouchableOpacity onPress={() => this.props.filterFunction()}>
                        <Text style={{
                            fontFamily: 'FontAwesome',
                            fontSize: 25,
                            color: Styles.colors.textBlue,
                        }} ></Text></TouchableOpacity> : null}

                    </View>

                </View>
                {(typeof this.props.addUnderHeader !== 'undefined' && this.props.addUnderHeader !== null) ? this.props.addUnderHeader : null}
            </View>
        )
    }
}
