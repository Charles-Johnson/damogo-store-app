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
import Header from './common/Header';

const itemList = ['food containers','bags','DamoGO section displays']

export default class OrderConfirmation extends React.Component {

    static navigationOptions = {
        header:null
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
            // TODO fetch with all props
            // its simple request with respone onDone.write to out database?
            // and then backend handles the request to suppliers?

              this.forksVal = 0;
              this.spoonsVal = 0;
              this.chopsticksVal = 0;
              this.foodContainers = 0;
              this.bagsVal = 0;
              this.soupBowls = 0;
              this.displayList = [];

              cbdList = this.props.navigation.getParam('cbd');

              for (let i = 0; i < cbdList.length; i++) {
                  if (cbdList[i].key === 'forksVal') this.forksVal =cbdList[i].value;
                  else if (cbdList[i].key === 'spoonsVal') this.spoonsVal=cbdList[i].value;
                  else if (cbdList[i].key === 'chopsticksVal') this.chopsticksVal=cbdList[i].value;
                  else if (cbdList[i].key === 'foodContainers') this.foodContainers=cbdList[i].value;
                  else if (cbdList[i].key === 'bagsVal') this.bagsVal=cbdList[i].value;
                  else if (cbdList[i].key === 'soupBowls') this.soupBowls=cbdList[i].value;
                  if (cbdList[i].value !== 0){
                    this.displayList.push(cbdList[i].key)
                  }
              }


            this.setState({
                cbd:this.props.navigation.getParam('cbd'),
                isLoading:false
            })
        }
        catch (error) {
            console.error(error);
        }
    }
    
    renderList = (keyName, value) => {
        return(
            <View>
                {(keyName === "forksVal") ? <Text>{value} Forks</Text> : null}
                {(keyName === "spoonsVal") ? <Text>{value} Spoons</Text> : null}
                {(keyName === "chopsticksVal") ? <Text>{value} Chopsticks</Text> : null}
                {(keyName === "foodContainers") ? <Text>{value} Food Containers</Text> : null}
                {(keyName === "bagsVal") ? <Text>{value} Bags</Text> : null}
                {(keyName === "soupBowls") ? <Text>{value} Soup Bowls</Text> : null}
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
                    <Header style={styles.headerText} title="Order Confirmation" left={"back"}/>
                    <Text>
                        Order #{this.tempOrder()}
                    </Text>
                    <View>
                        {(this.displayList.indexOf('forksVal') !== -1) ? this.renderList("forksVal", this.forksVal) : null}
                        {(this.displayList.indexOf('spoonsVal') !== -1) ? this.renderList("spoonsVal", this.spoonsVal) : null}
                        {(this.displayList.indexOf('chopsticksVal') !== -1) ? this.renderList("chopsticksVal", this.chopsticksVal) : null}
                        {(this.displayList.indexOf('foodContainers') !== -1) ? this.renderList("foodContainers", this.foodContainers) : null}
                        {(this.displayList.indexOf('bagsVal') !== -1) ? this.renderList("bagsVal", this.bagsVal) : null}
                        {(this.displayList.indexOf('soupBowls') !== -1) ? this.renderList("soupBowls", this.soupBowls) : null}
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
const styles = StyleSheet.create({
})