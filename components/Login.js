import React from 'react';
import {
    StatusBar,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Dimensions,
    Alert
    } from 'react-native'

export default class StoreLogin extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            currentLogin: "",
            currentPswrd: "",

        }
    }
    render() {
        return(
            <View style={{ flex:1, justifyContent: 'space-between',alignItems:'center', backgroundColor:'#34495e'}}>
                <View style={{alignItems:'center', backgroundColor:'#34495e'}}>{/* <StatusBar backgroundColor="#2c3e50" barStyle="light-content"/> */}
                    <Text style={{ color: 'white', fontSize:50}}>DamoGO</Text>
                    <Text style={{ color: 'white', fontSize:15, marginTop:-7}}>Save on food. Save on waste</Text>
                    <TextInput style={{backgroundColor:"white",width:250,marginTop:50}} placeholder="E-mail address Or Login" onChangeText={(currentLogin) => this.setState({currentLogin})} value={this.state.currentLogin}/>
                    <TextInput style={{backgroundColor:"white",width:250, }} placeholder="Password" onChangeText={(currentPswrd) => this.setState({currentPswrd})} value={this.state.currentPswrd}/>

                    <TouchableOpacity 
                        style={{marginTop:20, width:300,height:40,backgroundColor:"#f8981c",justifyContent:"center",borderColor:"black",borderWidth:1}} 
                        onPress={()=>Alert.alert('Inputed Info for request',
                            'Login: '+this.state.currentLogin+"\nPassword: "+this.state.currentPswrd,
                            [{text:"meh",style:'cancel'},
                            {text:"ok",onPress:()=>console.log(this.state.currentLogin,this.state.currentPswrd)}],
                            {cancelable:false})}>
                        <Text style={{textAlign:"center",fontSize:30,fontWeight:"bold"}}>Sign In</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{marginTop:20, width:300,height:40,backgroundColor:"#0f5394",justifyContent:"center",borderColor:"black",borderWidth:1}}>
                        <Text style={{textAlign:"center",fontSize:20,fontWeight:"bold"}}>Sign In with Facebook</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{width:300,height:40,backgroundColor:"#93c47b",justifyContent:"center",borderColor:"black",borderWidth:1}}>
                        <Text style={{textAlign:"center",fontSize:20,fontWeight:"bold"}}>Sign In with Naver</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{marginTop:20}}>
                        <Text style={{textAlign:"center",fontSize:15,fontWeight:"bold"}}>Just see offers as a guest</Text>
                    </TouchableOpacity>
                </View>
                <View style={{flexDirection:"row", justifyContent:'space-around', width:'100%', marginBottom:20,}}>
                    <TouchableOpacity>
                        <Text>Forgot password?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <Text>New user? Sign Up!</Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
}