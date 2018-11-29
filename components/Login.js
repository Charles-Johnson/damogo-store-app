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
    AsyncStorage
    } from 'react-native'
import App from './App';
import Config from './common/Config';
import firebase from 'react-native-firebase';

import Header from './common/Header';

import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

export default class StoreLogin extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            currentLogin: "",
            currentPswrd: "",
            status: "",
            count:3,
            requestLoading:false
        }
    }

    componentDidMount(){
        var loggedOrNot = Config.temproraryLogInCheck()
        this.setState({
            status:loggedOrNot,
        })
        var config = {
            apiKey: "AIzaSyA9umF2ITEM0qL8UQvmVqzffvSRiH4pRlY",
            authDomain: "damogo-store.firebaseapp.com",
            databaseURL: "https://damogo-store.firebaseio.com",
            projectId: "damogo-store",
            storageBucket: "damogo-store.appspot.com",
            messagingSenderId: "466819530480"
        };
        firebase.initializeApp(config);

        
          console.log("Navigation: ",this.props.navigation)
    }

    onLogin = () => {
        this.props.navigation.navigate('MainDrawer')
        // this.setState({requestLoading:true})
        // const{currentLogin,currentPswrd}=this.state;
        
        // firebase.auth().signInWithEmailAndPassword(currentLogin,currentPswrd)
        // .then((response)=>{
        //     console.log(response);
        //     console.log(response.user.uid);
        //     Config.setToStorage("session_token",response.user.uid)
        //     // ApiConn.then((response)=>{
        //     //     AsyncStorage.setItem("session_token",response.session_token)
        //     // })
        //     this.state({requestLoading:false});
        //     // this.props.navigation.navigate()
        //     })
        // .catch(()=>{
        //     this.state({error:'Authentication failed',requestLoading:false});
        // })
        
    }

    
    render() {
        if (this.state.status == true) {
            return(<App/>)
        }
        else {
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