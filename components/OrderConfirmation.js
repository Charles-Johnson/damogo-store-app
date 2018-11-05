import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    ActivityIndicator
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'
const itemList = ['food containers','bags','DamoGO section displays']

export default class OrderConfirmation extends React.Component {

    static navigationOptions = {
        drawerLabel:"Order Confirmation",
        title:"Order Confirmation"
    }

    constructor(props){
        super(props);
        this.state= {
            isLoading:true
        }
    }

    tempOrder = () =>{
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
              .toString(16)
              .substring(1);
          }
          return s4() + s4();
        }

    // loopRender = () => {
    //     const forPrint = '';

    //     for (let index = 0; index < this.state.cbd.length; index++) {
    //         forPrint += this.state.cbd[index].value+' '+this.state.cbd[index].key
    //     }
    // }

    async componentDidMount(){
        try{
            //fetch with all props
            setTimeout(()=>{
                if(true){
                  this.setState({
                    isLoading:false
                  })
                }
              }, 2000);

            this.setState({
                cbd:this.props.navigation.getParam('cbd').filter((item)=>item.value > 0),
                tempOrder:this.tempOrder(),
            })
        }
        catch (error) {
            console.error(error);
        }
    }

    render(){
        const loopRender = function(){ this.state.cbd.map((item)=>"<View><Text>"+item.value+' '+item.key+"</Text></View>)")}

        if (this.state.isLoading == true){
            return(
                <View>
                    <ActivityIndicator/>
                </View>

            )
        }
        else{
            return(
                <View>
                    <Text>
                        Order #{this.state.tempOrder}
                    </Text>
                    <Text>
                        {loopRender}
                    </Text>
                    <Text 
                        style={{marginLeft:10, fontWeight:'bold', color:'black'}}>
                            Order on {new Date().getDate()+'/'+new Date().getMonth() +'/'+ new Date().getFullYear()+' at '+new Date().getHours()+':'+new Date().getMinutes()}
                    </Text>
                </View>
            )
        }
        
    }
}