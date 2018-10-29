import React from 'react';
import {
    View,
    Text,
    Button
} from 'react-native'
import Config from './services/config';

export default class SignOut extends React.Component {
    
    static navigationOptions = {
        drawerLabel:"Sign Out"
    }

    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Button onPress={() => Config.temproraryLogOut()} title={"Sign Out"}/>
            </View>
        )
    }
}