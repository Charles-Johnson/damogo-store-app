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
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
import OrderConfirmation from './OrderConfirmation';

class ReorderSupplies extends React.Component {

    static navigationOptions = {
        title:"Reorder Supplies",
        header:null
    }


    constructor(props){
        super(props);
        this.state= {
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
        if (val === ''){return '0';}
        else {
            var replacedNumber = val.replace(/^0+|\.|\-|([A-Z]|[a-z])/g,'').trim();
            if (replacedNumber === '') return '0'
            else return replacedNumber;
        }
    }
    negativeFilter = (val) => {
        if (val > 4) return (parseInt(val) - 5).toString();
        else return '0'
    }
    positiveFilter = (val) => {
        return (parseInt(val) + 5).toString()
    }
    accessToSubmitFunction = () => {
        
        
        if (this.state.forksVal !== "0" || this.state.spoonsVal !== "0" || this.state.chopsticksVal !== "0" || this.state.foodContainers !== "0" || this.state.bagsVal !== "0" || this.state.soupBowls !== "0"){
            this.setState({
                accessToSubmit:true
            })
            Alert.alert(
                'Submit Order?',
                'Are you sure you want to submut the order?', [{
                    text: 'Cancel',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel'
                }, {
                    text: 'OK',
                    onPress: () => {
                        // TODO api request
                        // async await and then navigate
                        this.props.navigation.navigate('OrderConfirmation', {
                            cbd: [
                                {'key':'forksVal','value':parseInt(this.state.forksVal)},
                                {'key':'spoonsVal','value':parseInt(this.state.spoonsVal)},
                                {'key':'chopsticksVal','value':parseInt(this.state.chopsticksVal)},
                                {'key':'foodContainers','value':parseInt(this.state.foodContainers)},
                                {'key':'bagsVal','value':parseInt(this.state.bagsVal)},
                                {'key':'soupBowls','value':parseInt(this.state.soupBowls)}]
                            })
                    }
                }, ], {
                    cancelable: false
                }
             )
            
        }
        else{
            this.setState({
                accessToSubmit:false
            })
            Alert.alert("add smth");

        }     
        
    }

    // Initial idea to avoid humongous view blocks per item using
    // function that will be rendering all items one by one with different setState values that
    // was passed to the function. 

    // Couldnt figure out how to setState({[statename]:this.state[statename] + 1})

    // items = [{name: "",stateKey:""}]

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
    //                         onPress={()=>this.setState({[stateName]:this.positiveFilter(this.state[stateName])})}>
    //                             <Text style={styles.iconFont}>
    //                                 +
    //                             </Text>
    //                     </TouchableOpacity>
    //                     <TouchableOpacity 
    //                         style={styles.minusIcon} 
    //                         onPress={()=>this.setState({[stateName]:this.negativeFilter(this.state[stateName])})}>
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
    //                         onChangeText={(val) => this.setState({[stateName]:this.inputFilter(val)})}
    //                         />
    //                 </View>
    //             </View>
    //         </View>
    //     )
    // }

    render() {
        return(
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Reorder Supplies" left={"back"}/>
                {/* {this.renderList("Forks","forksVal")} */}
                <View style={styles.container}>
                    <View>
                        <Text style={styles.nameOfItem}>Forks</Text>
                    </View>
                    <View style={styles.flexRow}>
                        <View>
                            <TouchableOpacity 
                                style={styles.plusIcon} 
                                onPress={()=>this.setState({forksVal:this.positiveFilter(this.state.forksVal)})}>
                                    <Text style={styles.iconFont}>
                                        +
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.minusIcon} 
                                onPress={()=>this.setState({forksVal:this.negativeFilter(this.state.forksVal)})}>
                                    <Text style={styles.iconFont}>
                                        -
                                    </Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TextInput 
                                keyboardType='numeric'
                                style={styles.numberInput} 
                                value={this.state.forksVal}
                                onChangeText={(val) =>{
                                    this.setState({
                                        forksVal:this.inputFilter(val)
                                    })
                                    
                                }}/>
                        </View>
                    </View>


                    <View>
                        <Text style={styles.nameOfItem}>Spoons</Text>
                    </View>
                    <View style={styles.flexRow}>
                        <View>
                            <TouchableOpacity 
                                style={styles.plusIcon} 
                                onPress={()=>this.setState({spoonsVal:this.positiveFilter(this.state.spoonsVal)})}>
                                    <Text style={styles.iconFont}>
                                        +
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.minusIcon} 
                                onPress={()=>this.setState({spoonsVal:this.negativeFilter(this.state.spoonsVal)})}>
                                    <Text style={styles.iconFont}>
                                        -
                                    </Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TextInput 
                                keyboardType='numeric' 
                                style={styles.numberInput} 
                                value={this.state.spoonsVal} 
                                onChangeText={(val) =>{
                                    this.setState({
                                        spoonsVal:this.inputFilter(val)
                                    })
                                    
                                }}/>
                        </View>
                    </View>

                    <View>
                        <Text style={styles.nameOfItem}>Chopsticks</Text>
                    </View>
                    <View style={styles.flexRow}>
                        <View>
                            <TouchableOpacity 
                                style={styles.plusIcon} 
                                onPress={()=>this.setState({chopsticksVal:this.positiveFilter(this.state.chopsticksVal)})}>
                                    <Text style={styles.iconFont}>
                                        +
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.minusIcon} 
                                onPress={()=>this.setState({chopsticksVal:this.negativeFilter(this.state.chopsticksVal)})}>
                                    <Text style={styles.iconFont}>
                                        -
                                    </Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TextInput 
                                keyboardType='numeric' 
                                style={styles.numberInput} 
                                value={this.state.chopsticksVal} 
                                onChangeText={(val) => {
                                    this.setState({
                                        chopsticksVal:this.inputFilter(val)
                                    })
                                    
                                }}/>
                        </View>
                    </View>

                    <View>
                        <Text style={styles.nameOfItem}>Food Containers</Text>
                    </View>
                    <View style={styles.flexRow}>
                        <View>
                            <TouchableOpacity 
                                style={styles.plusIcon} 
                                onPress={()=>this.setState({foodContainers:this.positiveFilter(this.state.foodContainers)})}>
                                    <Text style={styles.iconFont}>
                                        +
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.minusIcon} 
                                onPress={()=>this.setState({foodContainers:this.negativeFilter(this.state.foodContainers)})}>
                                    <Text style={styles.iconFont}>
                                        -
                                    </Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TextInput 
                                keyboardType='numeric' 
                                style={styles.numberInput} 
                                value={this.state.foodContainers} 
                                onChangeText={(val) => {
                                    this.setState({
                                        foodContainers:this.inputFilter(val)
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
                                onChangeText={(val) => {
                                    this.setState({
                                        bagsVal:this.inputFilter(val)
                                    })
                                    
                                }}/>
                        </View>
                    </View>
                    <View>
                        <Text style={styles.nameOfItem}>Soup Bowls</Text>
                    </View>
                    <View style={styles.flexRow}>
                        <View>
                            <TouchableOpacity 
                                style={styles.plusIcon} 
                                onPress={()=>this.setState({soupBowls:this.positiveFilter(this.state.soupBowls)})}>
                                    <Text style={styles.iconFont}>
                                        +
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.minusIcon} 
                                onPress={()=>this.setState({soupBowls:this.negativeFilter(this.state.soupBowls)})}>
                                    <Text style={styles.iconFont}>
                                        -
                                    </Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TextInput 
                                keyboardType='numeric' 
                                style={styles.numberInput} 
                                value={this.state.soupBowls} 
                                onChangeText={(val) => {
                                    this.setState({
                                        soupBowls:this.inputFilter(val)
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
        color:Styles.colors.textBlue,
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