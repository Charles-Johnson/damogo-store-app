Faq
import React from 'react';
import {
    View,
    Text
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'

class Faq extends React.Component {

    static navigationOptions = {
        drawerLabel:"FAQ",
        title:"FAQ"
    }

    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Text style={{ color: 'white', fontSize:15}}>Faq</Text>
            </View>
        )
    }
}


export const FaqStackNav = createStackNavigator({
    Faq: Faq,
})