import React from 'react';
import {
    StatusBar,
    View,
    Text,
    ActivityIndicator
} from 'react-native'

export default class SettingsScreen extends React.Component {
    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Text>Settings screen</Text>
            </View>
        )
    }
}