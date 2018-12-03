import React from 'react';
import {
    StatusBar,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Dimensions,
    Alert,
    Modal,
    StyleSheet,
    AsyncStorage,
    ActivityIndicator
    } from 'react-native'

import Config from './common/Config';
import firebase from 'react-native-firebase';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
import { HomeStack } from './HomeStack'
export default class StoreLogin extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            currentLogin: "smilingkis@gmail.com",
            currentPswrd: "qwe123",
            count:3,
            requestLoading:false
        }
    }

    componentDidMount(){

        var config = {
            apiKey: "AIzaSyA9umF2ITEM0qL8UQvmVqzffvSRiH4pRlY",
            authDomain: "damogo-store.firebaseapp.com",
            databaseURL: "https://damogo-store.firebaseio.com",
            projectId: "damogo-store",
            storageBucket: "damogo-store.appspot.com",
            messagingSenderId: "466819530480"
        };
    }

    onLogin = async () => {
        // this.props.navigation.navigate('MainDrawer')

        this.setState({requestLoading:true})
        const{currentLogin,currentPswrd}=this.state;
        try{
            var response = await firebase.auth().signInWithEmailAndPassword(currentLogin,currentPswrd);
            console.log(response);
            console.log(response.user.uid);
            // this.state({requestLoading:false});
            this.props.navigation.navigate('MainDrawer')
         

        }
        catch(err){
            Config.log(1,`Login: onLogin: CATCH: err: ${err}`)
        }
        // firebase.auth().signInWithEmailAndPassword(currentLogin,currentPswrd)
        // .then((response)=>{
        //     console.log(response);
        //     console.log(response.user.uid);
        //     // Config.setToStorage("idToken",response.user.uid);
        //     // ApiConn.loginRequest(response.user.uid, )
        //     this.state({requestLoading:false});
        //     })
        // .catch((e)=>{
        //     console.log(e)
        // })
        // this.props.navigation.navigate('MainDrawer')
        
    }

    
    render() {
        if(this.state.requestLoading){
            return(
                <View style={styles.container}>
                    <ActivityIndicator/>
                </View>
            )
        }
        else{
            return(
                
                <View style={styles.container}>
                    <Text style={{ color: 'white', fontSize:50}}>
                        DamoGO
                    </Text>
                    <Text style={styles.logoText}>
                        Save on food. Save on waste
                    </Text>
                    <TextInput 
                        style={[styles.textInputs, styles.marginForInput]} 
                        placeholder="ID Here" 
                        onChangeText={(currentLogin) => this.setState({currentLogin})} 
                        value={this.state.currentLogin}/>
                    <TextInput 
                        style={styles.textInputs} 
                        placeholder="Password" 
                        onChangeText={(currentPswrd) => this.setState({currentPswrd})} 
                        value={this.state.currentPswrd}/>
                    <TouchableOpacity 
                        style={styles.loginButton}
                        onPress={()=>{this.onLogin()}}>
                        <Text style={styles.loginButtonText}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            )
        }
    }
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#34495e'
    },
    logoText:{
        color: 'white',
        fontSize:15,
        marginTop:-7
    },
    textInputs:{
        backgroundColor:"white",
        width:250,
    },
    marginForInput:{
        marginTop:50
    },
    loginButton:{
        marginTop:20,
        width:300,
        height:40,
        backgroundColor:"#f8981c",
        justifyContent:"center",
        borderColor:"black",
        borderWidth:1
    },
    loginButtonText:{
        textAlign:"center",
        fontSize:30,
        fontWeight:"bold"
    }
})