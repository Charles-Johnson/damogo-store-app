import React from 'react';
import {
    View,
    Text
} from 'react-native'

export default class ProfileSettings extends React.Component {

    static navigationOptions = {
        //     header: null
                title:'Profile Settings'
        }

    constructor(props){
        super(props);
        console.log('ProfileSettings: js: looking at props: ', props);
    }

    render() {
        return(
            <View style={{ flex:1,paddingTop:100, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Text style={{ color: 'white', fontSize:15}}>Profile Settings</Text>
            </View>
        )
    }
}