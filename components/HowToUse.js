import React from 'react';
import {
    View,
    Text
} from 'react-native'

export default class HowToUse extends React.Component {
    static navigationOptions = {
        drawerLabel:"How To Use"
    }


    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Text style={{ color: 'white', fontSize:15}}>How To Use</Text>
            </View>
        )
    }
}