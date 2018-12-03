Disclaimer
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
class Disclaimer extends React.Component {

    static navigationOptions = {
        title:"Disclaimer",
        header:null
    }

    render() {
        return(
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Disclaimer" navigation={this.props.navigation} goBack={true} />
                <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>Disclaimer</Text>
            </View>
        )
    }
}

export const DisclaimerStackNav = createStackNavigator({
    Disclaimer: Disclaimer,
})


const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center', 
        backgroundColor:'#34495e'
    }
})