import React from 'react';
import {
    View,
    Text
} from 'react-native'

export default class NotificationSettings extends React.Component {

    static navigationOptions = {
        //     header: null
                title:'Notification Settings'
        }

    constructor(props){
        super(props);
    }

    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Text style={{ color: 'white', fontSize:15}}>Notification Settings</Text>
            </View>
        )
    }
}