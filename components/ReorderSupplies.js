import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    Alert
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'

import OrderConfirmation from './OrderConfirmation';

class ReorderSupplies extends React.Component {

    static navigationOptions = {
        drawerLabel:"Reorder Supplies",
        title:"Reorder Supplies"
    }

    constructor(props){
        super(props);
        this.state= {
            containersVal:"0",
            // bagsVal:"0",
            damoGO:"0",

            forksVal:"0",
            spoonsVal:"0",
            chopsticksVal:"0",
            foodContainers:"0",
            bagsVal:"0",
            soupBowls:"0",

            accessToSubmit:false

        }
    }

    inputFilter = (val) => {
        if (val === ''){
            return '0';
        }
        else {
            var replacedNumber = val.replace(/^0+|\.|\-|([A-Z]|[a-z])/g,'').trim();
            if (replacedNumber === '')
                return '0'
            else{
                return replacedNumber;
            }
        }
    }
    negativeFilter = (val) => {
        if (val > 0){
            return (parseInt(val) - 1).toString();
        }
        else{
            return '0'
        }
    }
    positiveFilter = (val) => {
        return (parseInt(val) + 1).toString()
    }
    accessToSubmitFunction = () => {
        
        if (this.state.containersVal !== "0" || this.state.damoGO !== "0" || this.state.bagsVal !== "0"){
            this.setState({
                accessToSubmit:true
            })
            this.props.navigation.navigate('OrderConfirmation', {
                cbd: [
                    {'key':'containers','value':parseInt(this.state.containersVal)},
                    {'key':'bags','value':parseInt(this.state.bagsVal)},
                    {'key':'DamoGO','value':parseInt(this.state.damoGO)}]
                })
        }
        else{
            this.setState({
                accessToSubmit:false
            })
            Alert.alert("add smth");

        }     
        
    }
    // renderList = (name, stateName) => {
    //     return(
    //         <View>
    //             <View>
    //                 <Text style={styles.nameOfItem}>{name}</Text>
    //             </View>
    //             <View style={styles.flexRow}>
    //                 <View>
    //                     <TouchableOpacity 
    //                         style={styles.plusIcon} 
    //                         onPress={()=>this.setState({{stateName}:this.positiveFilter(this.state.stateName)})}>
    //                             <Text style={styles.iconFont}>
    //                                 +
    //                             </Text>
    //                     </TouchableOpacity>
    //                     <TouchableOpacity 
    //                         style={styles.minusIcon} 
    //                         onPress={()=>this.setState({containersVal:this.negativeFilter(this.state.stateName)})}>
    //                             <Text style={styles.iconFont}>
    //                                 -
    //                             </Text>
    //                     </TouchableOpacity>
    //                 </View>
    //                 <View>
    //                     <TextInput 
    //                         keyboardType='numeric'
    //                         style={styles.numberInput} 
    //                         value={this.state.containersVal}
    //                         onChangeText={(val) => this.setState({containersVal:this.inputFilter(val)})}
    //                         />
    //                 </View>
    //             </View>
    //         </View>
    //     )
    // }

    render() {
        return(
            <View style={styles.container}>
            
            
            {/* forksVal:"0",
            spoonsVal:"0",
            chopsticksVal:"0",
            foodContainers:"0",
            bagsVal:"0",
            soupBowls:"0" */}

                <View>
                    <Text style={styles.nameOfItem}>Food containers</Text>
                </View>
                <View style={styles.flexRow}>
                    <View>
                        <TouchableOpacity 
                            style={styles.plusIcon} 
                            onPress={()=>this.setState({containersVal:this.positiveFilter(this.state.containersVal)})}>
                                <Text style={styles.iconFont}>
                                    +
                                </Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={styles.minusIcon} 
                            onPress={()=>this.setState({containersVal:this.negativeFilter(this.state.containersVal)})}>
                                <Text style={styles.iconFont}>
                                    -
                                </Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <TextInput 
                            keyboardType='numeric'
                            style={styles.numberInput} 
                            value={this.state.containersVal}
                            onChangeText={(val) =>{
                                this.setState({
                                    containersVal:this.inputFilter(val)
                                })
                                
                            }}/>
                    </View>
                </View>


                <View>
                    <Text style={styles.nameOfItem}>Bags</Text>
                </View>
                <View style={styles.flexRow}>
                    <View>
                        <TouchableOpacity 
                            style={styles.plusIcon} 
                            onPress={()=>this.setState({bagsVal:this.positiveFilter(this.state.bagsVal)})}>
                                <Text style={styles.iconFont}>
                                    +
                                </Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={styles.minusIcon} 
                            onPress={()=>this.setState({bagsVal:this.negativeFilter(this.state.bagsVal)})}>
                                <Text style={styles.iconFont}>
                                    -
                                </Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <TextInput 
                            keyboardType='numeric' 
                            style={styles.numberInput} 
                            value={this.state.bagsVal} 
                            onChangeText={(val) =>{
                                this.setState({
                                    bagsVal:this.inputFilter(val)
                                })
                                
                            }}/>
                    </View>
                </View>

                <View>
                    <Text style={styles.nameOfItem}>DamoGO Section Displays</Text>
                </View>
                <View style={styles.flexRow}>
                    <View>
                        <TouchableOpacity 
                            style={styles.plusIcon} 
                            onPress={()=>this.setState({damoGO:this.positiveFilter(this.state.damoGO)})}>
                                <Text style={styles.iconFont}>
                                    +
                                </Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={styles.minusIcon} 
                            onPress={()=>this.setState({damoGO:this.negativeFilter(this.state.damoGO)})}>
                                <Text style={styles.iconFont}>
                                    -
                                </Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <TextInput 
                            keyboardType='numeric' 
                            style={styles.numberInput} 
                            value={this.state.damoGO} 
                            onChangeText={(val) => {
                                this.setState({
                                    damoGO:this.inputFilter(val)
                                })
                                
                            }}/>
                    </View>
                </View>

                <TouchableOpacity 
                    style={styles.submitButton}
                    onPress={()=>{
                        this.accessToSubmitFunction()
                        
                        
                    }
                        
                    }>
                        <Text>
                            SUBMIT ORDER
                        </Text>
                </TouchableOpacity>
            </View>
        )
    }
}

export const ReorderSuppliesStackNav = createStackNavigator({
    ReorderSupplies: ReorderSupplies,
    OrderConfirmation: OrderConfirmation
})

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    },
    flexRow:{
        flexDirection:'row'
    },
    iconFont:{
        fontSize:40,
        color:'white'
    },
    plusIcon:{
        width:30,
        height:30,
        backgroundColor:"black",
        justifyContent:"center",
        alignItems:'center',
        borderColor:"black",
        borderWidth:1
    },
    minusIcon:{
        width:30,
        height:30,
        backgroundColor:"black",
        justifyContent:"center",
        alignItems:'center',
        borderColor:"black",
        borderWidth:1
    },
    numberInput:{
        backgroundColor:"white",
        width:200
    },
    nameOfItem:{
        color:'white',
        fontSize:20
    },
    submitButton:{
        marginTop:20,
        width:300,
        height:40,
        backgroundColor:"#f8981c",
        justifyContent:"center",
        alignItems:'center',
        borderColor:"black",
        borderWidth:1
    }
})