import React from 'react';
import {
    View,
    Text,
    Platform,
    TouchableOpacity,
    StyleSheet
} from 'react-native'

export default class Header extends React.Component {

    constructor(props){
        super(props);
    }


    render() {
        if (this.props.filter){
            return(

            
                <View style={styles.container}>
                    <TouchableOpacity
                        onPress={() => {this.props.navigation.navigate('DrawerToggle')}}
                        style={styles.menuButton}>
                        <Text>MENU</Text>
                    </TouchableOpacity>
                    <View style={styles.nameWrapper}>
                        <Text style={styles.nameScreen}>
                            {this.props.screen}
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => {this.props.setModalVisible(true)}}>
                        <Text>
                            FILTER
                        </Text>
                    </TouchableOpacity>
                </View>
            )
        }
        else{

            return(
                <View style={styles.container}>
                    <TouchableOpacity
                        onPress={() => {this.props.navigation.navigate('DrawerToggle')}}
                        style={styles.menuButton}>
                        <Text>MENU</Text>
                    </TouchableOpacity>
                    <View style={styles.nameWrapper}>
                        <Text style={styles.nameScreen}>
                            {this.props.screen}
                        </Text>
                    </View>
                    
                </View>
            )
        }
    }
}

const DrawerIcon = ({navigation}) =>{
    if (Platform.OS === 'ios'){
      return null;  
    }
    return(
      <TouchableOpacity
            onPress={() => {navigation.navigate('DrawerToggle')}}
            style={styles.menuButton}>
            <Text>MENU</Text>
        </TouchableOpacity>
    );
  }

const styles = StyleSheet.create({
    container:{
        // justifyContent:"space-between",
        flexDirection:"row", 
        backgroundColor:'#6fccdc',
        height:50,
        alignItems:'center'
    },
    menuButton:{
        height: '100%',
        width: 60,
        // marginLeft: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'red',
    },
    nameWrapper:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        borderWidth: 2,
        borderColor: 'red',

    },
    nameScreen:{
        color: 'white',
        fontSize:15,
        fontSize:30,
    }
})