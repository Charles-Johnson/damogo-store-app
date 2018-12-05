import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from 'react-native'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

export default class PasswordSettiings extends React.Component {

    static navigationOptions = {
        header: null
    }
    constructor(props){
        super(props);
        this.state = {
            oldPassword:"",
            newPassword:"",
            confirmPassword:""
        }
    }
    onSave=()=>{
        // TODO
        // no APi shold it logout all users for relogging in
        console.log("dsa")
    }

    render() {
        return(
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Password Settings" left={"back"}/>

                <View style={styles.container}>
                    <View style={styles.lineView}>
                        <Text style={{fontSize:20}}>Change Password</Text>
                    </View>
                    <View style={styles.lineView}>
                        <Text>Old password</Text>
                        <TextInput 
                            style={styles.lineViewInput} 
                            onChangeText={(oldPassword) => this.setState({oldPassword})} 
                            value={this.state.oldPassword}/>
                    </View>
                    <View style={styles.lineView}>
                        <Text>New Password</Text>
                        <TextInput 
                            style={styles.lineViewInput} 
                            onChangeText={(newPassword) => this.setState({newPassword})}
                            value={this.state.newPassword}/>
                    </View>
                    <View style={styles.lineView}>
                        <Text>Confirm Password</Text>
                        <TextInput 
                            style={styles.lineViewInput} 
                            onChangeText={(confirmPassword) => this.setState({confirmPassword})} 
                            value={this.state.confirmPassword}/>
                    </View>
                    <TouchableOpacity 
                        style={styles.saveButton}
                        onPress={()=>this.onSave()}>
                        <Text>
                            SAVE
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:10,
        alignItems: 'center',
    },
    lineView:{
        flexDirection:'row',
        alignItems:'center'
    },
    lineViewInput:{
        backgroundColor:"white",
        width:250,
    },
    saveButton:{
        marginTop:20,
        width:300,
        height:40,
        backgroundColor:"#f8981c",
        justifyContent:"center",
        borderColor:"black",
        borderWidth:1
    }
})