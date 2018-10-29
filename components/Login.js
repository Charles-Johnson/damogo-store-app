import React from 'react';
import {
    StatusBar,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Dimensions,
    Alert,
    Modal
    } from 'react-native'
import App from './App';
import Config from './services/config';
export default class StoreLogin extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            currentLogin: "",
            currentPswrd: "",
            status: "",
            count:3,
            initialScreen:true
        }
    }

    componentDidMount(){
        var loggedOrNot = Config.temproraryLogInCheck()
        this.setState({
            status:loggedOrNot,

        })
    }
    // logInTry = () =>{

    // }
    
    render() {
        if (this.state.status==="Logged") {
            return(<App logInStatus={this.state.status}/>)
        }
        else if(this.state.initialScreen == false){
            Alert.alert(
                'Incorrect Password or LogIn name',
                'You have '+ this.state.count+ ' tries left',
                [
                  {text: 'OK', onPress: () => console.log('OK Pressed')}
                ],
                { cancelable: true }
              )
            
            return(
                <View style={{ flex:1, justifyContent: 'center',alignItems:'center', backgroundColor:'#34495e'}}>
                    <Text style={{ color: 'white', fontSize:50}}>DamoGO</Text>
                    <Text style={{ color: 'white', fontSize:15, marginTop:-7}}>Save on food. Save on waste</Text>
                    <TextInput style={{backgroundColor:"white",width:250,marginTop:50}} placeholder="ID Here" onChangeText={(currentLogin) => this.setState({currentLogin})} value={this.state.currentLogin}/>
                    <TextInput style={{backgroundColor:"white",width:250, }} placeholder="Password" onChangeText={(currentPswrd) => this.setState({currentPswrd})} value={this.state.currentPswrd}/>
                    <TouchableOpacity 
                        style={{marginTop:20, width:300,height:40,backgroundColor:"#f8981c",justifyContent:"center",borderColor:"black",borderWidth:1}} 
                        onPress={()=>{this.setState({status:Config.temproraryLogIn(this.state.currentLogin, this.state.currentPswrd),count:this.state.count-1}) }}>
                        <Text style={{textAlign:"center",fontSize:30,fontWeight:"bold"}}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            )}
        else {
            return(
                <View style={{ flex:1, justifyContent: 'center',alignItems:'center', backgroundColor:'#34495e'}}>
                    <Text style={{ color: 'white', fontSize:50}}>DamoGO</Text>
                    <Text style={{ color: 'white', fontSize:15, marginTop:-7}}>Save on food. Save on waste</Text>
                    <TextInput style={{backgroundColor:"white",width:250,marginTop:50}} placeholder="ID Here" onChangeText={(currentLogin) => this.setState({currentLogin})} value={this.state.currentLogin}/>
                    <TextInput style={{backgroundColor:"white",width:250, }} placeholder="Password" onChangeText={(currentPswrd) => this.setState({currentPswrd})} value={this.state.currentPswrd}/>
                    <TouchableOpacity 
                        style={{marginTop:20, width:300,height:40,backgroundColor:"#f8981c",justifyContent:"center",borderColor:"black",borderWidth:1}} 
                        onPress={()=>{this.setState({status:Config.temproraryLogIn(this.state.currentLogin, this.state.currentPswrd),initialScreen:false,count:this.state.count-1}) }}>
                        <Text style={{textAlign:"center",fontSize:30,fontWeight:"bold"}}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            )
        }
    }
}