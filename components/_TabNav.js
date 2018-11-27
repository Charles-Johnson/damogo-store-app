import React from 'react';
import {
    View,
    Text,
    Platform,
    TouchableOpacity
} from 'react-native'

export default class TabNav extends React.Component {

    constructor(props){
        super(props);
    }


    render() {
        return(
            <View style={{justifyContent:"flex-end",flexDirection:"column", backgroundColor:'cornflowerblue',height:50, width:'100%'}}>
                <View style={{flexDirection:'row', justifyContent:'space-around'}}>
                    <TouchableOpacity><Text>FoodIsGone</Text></TouchableOpacity>
                    <TouchableOpacity><Text>Home</Text></TouchableOpacity>
                    <TouchableOpacity><Text>Offer Page</Text></TouchableOpacity>
                    <TouchableOpacity><Text>Sold Notifications</Text></TouchableOpacity>
                </View>
            </View>
        )
    }
}
