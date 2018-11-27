import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'

class CustomerSupport extends React.Component {

    static navigationOptions = {
        drawerLabel:"Customer Support",
        title:"Customer Support"
    }

    render() {
        return(
            <View style={styles.container}>
                <Text style={{ color: 'white', fontSize:15}}>Customer Support</Text>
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
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    }
})