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

              this.containers = 0;
              this.bags = 0;
              this.DamoGO = 0;
              this.displayList = [];

              cbdList = this.props.navigation.getParam('cbd');

              for (let i = 0; i < cbdList.length; i++) {
                  if (cbdList[i].key === 'containers') this.containers =cbdList[i].value;
                  else if (cbdList[i].key === 'bags') this.bags=cbdList[i].value;
                  else if (cbdList[i].key === 'DamoGO') this.DamoGO=cbdList[i].value;
                  this.displayList.push(cbdList[i].key)
              }


            this.setState({
                cbd:this.props.navigation.getParam('cbd')
            })
        }
        catch (error) {
            console.error(error);
        }
    }
    
    renderList = (keyName, value) => {
        return(
            <View>
                {(keyName === "containers") ? <Text>{value} Food Containers</Text> : null}
                {(keyName === "bags") ? <Text>{value} Bags</Text> : null}
                {(keyName === "DamoGO") ? <Text>{value} Damogo</Text> : null}
            </View>
        )
    }

    render(){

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
                    <View>
                        {(this.displayList.indexOf('containers') !== -1 && this.containers !== 0) ? this.renderList("containers", this.containers) : null}
                        {(this.displayList.indexOf('bags') !== -1 && this.bags !== 0) ? this.renderList("bags", this.bags) : null}
                        {(this.displayList.indexOf('DamoGO') !== -1 && this.DamoGO !== 0) ? this.renderList("DamoGO", this.DamoGO) : null}
                    </View>
                    <Text 
                        style={{marginLeft:10, fontWeight:'bold', color:'black'}}>
                            Order on {new Date().getDate()+'/'+new Date().getMonth() +'/'+ new Date().getFullYear()+' at '+new Date().getHours()+':'+new Date().getMinutes()}
                    </Text>
                </View>
            )
        }
        
    }
}