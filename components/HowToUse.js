import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
export default class HowToUse extends React.Component {
    static navigationOptions = {
        title:"How To Use",
        header:null
    }


    render() {
        return(
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="How To Use" navigation={this.props.navigation} />

                <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>How To Use</Text>
            </View>
        )
    }
}


export const HowToUseStackNav = createStackNavigator({
    HowToUse: HowToUse,
})

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    }
})