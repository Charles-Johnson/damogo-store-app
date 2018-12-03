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
class CustomerSupport extends React.Component {

    static navigationOptions = {
        title:"Customer Support",
        header:null
    }

    render() {
        return(
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Customer Support" navigation={this.props.navigation} goBack={true} />
                <View style={styles.container}>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>The standard Lorem Ipsum passage, used since the 1500s"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</Text>
                </View>
            </View>

        )
    }
}

export const CustomerSupportStackNav = createStackNavigator({
    CustomerSupport: CustomerSupport,
})

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:40,
        alignItems: 'center',
    }
})