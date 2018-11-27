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
    StyleSheet
    } from 'react-native'
import App from './App';
import Config from './common/Config';
// import firebase from 'react-native-firebase';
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
    }
    logInTry = () =>{
        var tempStatus = Config.signIn(this.state.currentLogin, this.state.currentPswrd);
        console.log('Login status of signIn: ',tempStatus)
        if (tempStatus === "ERROR"){
            Alert.alert("Wrong pass or login", "its Qweasd Qwe123. \n "+this.state.count+" tries left");
            this.setState({
                count:this.state.count-1,
                currentLogin: "Qweasd",
                currentPswrd: "Qwe123"
            })
        }
        else{
            this.setState({status:tempStatus,})
        }

    }

    // onLogin = () => {
    //     this.setState({error:'',requestLoading:true})
    //     const{currentLogin,currentPswrd}=this.state;
        
    //     firebase.auth().signInWithEmailAndPassword(currentLogin,currentPswrd)
    //     .then(()=>{
    //         this.state({error:'',requestLoading:false});
    //         // this.props.navigation.navigate()
    //         })
    //     .catch(()=>{
    //         this.state({error:'Authentication failed',requestLoading:false});
    //     })
        
    // }
    // onSignUp = () => {
    //     this.setState({error:'',requestLoading:true})
    //     const{currentLogin,currentPswrd}=this.state;
        
    //     firebase.auth().createUserWithEmailAndPassword(currentLogin,currentPswrd)
    //     .then(()=>{
    //         this.state({error:'',requestLoading:false});
    //         // this.props.navigation.navigate()
    //         })
    //     .catch(()=>{
    //         this.state({error:'Authentication failed',requestLoading:false});
    //     })
    // }
    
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
                        onPress={()=>{this.logInTry()}}>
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