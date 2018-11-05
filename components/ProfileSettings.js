import React from 'react';
import {
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from 'react-native'

export default class ProfileSettings extends React.Component {

    static navigationOptions = {
        //     header: null
                title:'Profile Settings'
        }

    constructor(props){
        super(props);
        this.state= {
            currentOwner:"",
            currentStoreName:"",
            currentAddress:"",
            currentPhoneNumber:"",
            currentOpenClose:""
        }
    }
    componentDidMount(){
        //fetch for info
    }
    saveFunction = () =>{
        //fetch with all info
    }
    render() {
        return(
            <View style={styles.container}>
                <View style={styles.lineView}>
                    <Image 
                        source={require('./Placeholder.png')}
                        style={styles.imageStyle}/>
                    <Text style={{fontSize:180}}>
                        +
                    </Text>
                </View>
                <View style={styles.lineView}>
                    <Text>Owner</Text>
                    <TextInput 
                        style={styles.inputElem} 
                        onChangeText={(currentOwner) => this.setState({currentOwner})} 
                        value={this.state.currentOwner}/>
                </View>
                <View style={styles.lineView}>
                    <Text>
                        Store Name
                    </Text>
                    <TextInput 
                        style={styles.inputElem} 
                        onChangeText={(currentStoreName) => this.setState({currentStoreName})} 
                        value={this.state.currentStoreName}/>
                </View>
                <View style={styles.lineView}>
                    <Text>
                        Address
                    </Text>
                    <TextInput 
                        style={styles.inputElem} 
                        onChangeText={(currentAddress) => this.setState({currentAddress})} 
                        value={this.state.currentAddress}/>
                </View>
                <View style={styles.lineView}>
                    <Text>
                        Phone Number
                    </Text>
                    <TextInput 
                        style={styles.inputElem} 
                        onChangeText={(currentPhoneNumber) => this.setState({currentPhoneNumber})} 
                        value={this.state.currentPhoneNumber}/>
                </View>
                <View style={styles.lineView}>
                    <Text>
                        Store Open Hours and Days
                    </Text>
                    <TextInput 
                        style={styles.inputElem} 
                        onChangeText={(currentOpenClose) => this.setState({currentOpenClose})} 
                        value={this.state.currentOpenClose}/>
                </View>
                <View style={styles.lineView}>
                    <TouchableOpacity 
                        style={styles.saveButton}>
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
        backgroundColor:'#34495e'
    },
    lineView:{
        flexDirection:'row',
        alignItems:'center'
    },
    imageStyle:{
        width:150,
        height:150,
        resizeMode:"contain"
    },
    inputElem:{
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