import React from 'react';
import {
    View,
    Text,
    Platform,
    TouchableOpacity
} from 'react-native'

export default class Header extends React.Component {

    constructor(props){
        super(props);
    }


    render() {
        return(
            <View style={{ justifyContent:"space-between",flexDirection:"row", backgroundColor:'#6fccdc',height:50}}>
                <TouchableOpacity
                    onPress={() => {this.props.navigation.navigate('DrawerToggle')}}
                    style={{
                        height: '100%',
                        width: 60,
                        // marginLeft: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderWidth: 2, borderColor: 'red',
                    }}
                >
                    <Text>MENU</Text>
                </TouchableOpacity>
                <Text style={{ flex:1,color: 'white', fontSize:15}}>{this.props.screen}</Text>
                
            </View>
        )
    }
}

const DrawerIcon = ({navigation}) =>{
    if (Platform.OS === 'ios'){
      return null;  
    }
    return(
      <TouchableOpacity
            onPress={() => {navigation.navigate('DrawerToggle')}}
            style={{
                height: '100%',
                width: 60,
                // marginLeft: 10,
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 2, borderColor: 'red',
            }}
        >
            <Text>MENU</Text>
        </TouchableOpacity>
    );
  }