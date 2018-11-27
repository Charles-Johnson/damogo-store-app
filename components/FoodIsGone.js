import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native'

export default class FoodIsGone extends React.Component {
    static navigationOptions = {
        drawerLabel:"Food Is Gone"
    }


    render() {
        return(
            <View style={styles.container}>
                <Text style={{ color: 'white', fontSize:15}}>FOOD IS GONE</Text>
            </View>
        )
    }
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    }
})