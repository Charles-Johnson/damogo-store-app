Disclaimer
import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'

class Disclaimer extends React.Component {

    static navigationOptions = {
        drawerLabel:"Disclaimer",
        title:"Disclaimer"
    }

    render() {
        return(
            <View style={styles.container}>
                <Text style={{ color: 'white', fontSize:15}}>Disclaimer</Text>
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