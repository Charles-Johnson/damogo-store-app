import React from 'react';
import {
    StatusBar,
    View,
    Text,
    ActivityIndicator
} from 'react-native'

export default class SplashScreen extends React.Component {
    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <StatusBar backgroundColor="#2c3e50" barStyle="light-content"/>
                <Text style={{ color: 'white', fontSize:50}}>DamoGO</Text>
                <Text style={{ color: 'white', fontSize:15, marginTop:-7}}>Save on food. Save on waste</Text>
                <ActivityIndicator color={'white'} style={{paddingTop:15}}/>
            </View>
        )
    }
}