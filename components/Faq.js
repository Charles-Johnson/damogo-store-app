Faq
import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'

class Faq extends React.Component {

    static navigationOptions = {
        drawerLabel:"FAQ",
        title:"FAQ"
    }

    render() {
        return(
            <View style={styles.container}>
                <Text style={{ color: 'white', fontSize:15}}>Faq</Text>
            </View>
        )
    }
}


export const FaqStackNav = createStackNavigator({
    Faq: Faq,
})

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    }
})