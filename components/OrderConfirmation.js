import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    ActivityIndicator,
    FlatList
} from 'react-native'
import { DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'
import Header from './common/Header';
import ApiConn from './services/ApiConn';
import Config from './common/Config';

const itemList = ['food containers', 'bags', 'DamoGO section displays']

export default class OrderConfirmation extends React.Component {

    static navigationOptions = {
        header: null
    }

    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            displayList: []
        }
    }

    tempOrder = () => {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1);
        }
        return s4() + s4();
    }

    async componentDidMount() {
        try {
            // TODO fetch with all props
            // its simple request with respone onDone.write to out database?
            // and then backend handles the request to suppliers?

            // this.forksVal = 0;
            // this.spoonsVal = 0;
            // this.chopsticksVal = 0;
            // this.foodContainers = 0;
            // this.bagsVal = 0;
            // this.soupBowls = 0;
            this.nameObj = {
                forksVal: "Forks",
                spoonsVal: "Spoons",
                chopsticksVal: "Chopsticks",
                foodContainers: "Food Containers",
                bagsVal: "Bags",
                soupBowls: "Soup Bowls"
            }
            this.displayList = [];

            cbdList = this.props.navigation.getParam('objForSend');

            await ApiConn.submitOrderSupply(cbdList)
                .then((result) => {
                    for (let i = 0; i < cbdList.length; i++) {
                        if (cbdList[i].value !== 0) {
                            this.displayList.push(cbdList[i])
                            // cbdList[i][this.nameObj].key,cbdList[i].value
                        }
                    }
                })
                .catch((err) => {
                    Config.log(3, "ReorderSupplies: CATCH: ERR: ", err);
                })



            this.setState({
                isLoading: false,
                displayList: this.displayList
            })
        }
        catch (error) {
            console.error(error);
        }
    }

    renderListItem = (item) => {
        console.log("DASDASDSADADSADSADSADSADSADASDA: ", item)
        return (
            <View>
                <Text style={{ color: "black" }}>{item.item.value} {this.nameObj[item.item.key]}</Text>

            </View>
        )
    }

    render() {

        if (this.state.isLoading == true) {
            return (
                <View>
                    <ActivityIndicator />
                </View>

            )
        }
        else {
            return (
                <View>
                    <Header style={styles.headerText} title="Order Confirmation" left={"back"} />
                    <Text>
                        Order #{this.tempOrder()}
                    </Text>
                    {/* <View>
                        {(this.displayList.indexOf('forksVal') !== -1) ? this.renderList("forksVal", this.forksVal) : null}
                        {(this.displayList.indexOf('spoonsVal') !== -1) ? this.renderList("spoonsVal", this.spoonsVal) : null}
                        {(this.displayList.indexOf('chopsticksVal') !== -1) ? this.renderList("chopsticksVal", this.chopsticksVal) : null}
                        {(this.displayList.indexOf('foodContainers') !== -1) ? this.renderList("foodContainers", this.foodContainers) : null}
                        {(this.displayList.indexOf('bagsVal') !== -1) ? this.renderList("bagsVal", this.bagsVal) : null}
                        {(this.displayList.indexOf('soupBowls') !== -1) ? this.renderList("soupBowls", this.soupBowls) : null}
                    </View> */}
                    <FlatList
                        style={{ color: 'black' }}
                        data={this.state.displayList}
                        renderItem={(item) => this.renderListItem(item)}
                        keyExtractor={(item, index) => index.toString()} />
                    <Text
                        style={{ marginLeft: 10, fontWeight: 'bold', color: 'black' }}>
                        Order on {new Date().getDate() + '/' + new Date().getMonth() + '/' + new Date().getFullYear() + ' at ' + new Date().getHours() + ':' + new Date().getMinutes()}
                    </Text>
                </View>
            )
        }

    }
}
const styles = StyleSheet.create({
})