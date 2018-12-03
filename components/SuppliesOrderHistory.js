import React from 'react';
import {
    View,
    Text,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
    Dimensions,
    FlatList,
    StyleSheet,
    Alert
} from 'react-native'
import { DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'

import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

class SuppliesOrderHistory extends React.Component {

    static navigationOptions = {
        drawerLabel: "Supplies Order History",
        title: 'Supplies Order History',
        header: null

    }

    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            refreshToggle: true,
            refreshing: false,
            filterRecent: true
        }
    }

    async componentDidMount() {

        await this.refreshList();

        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });
    }

    refreshList = () => {

        this.setState({ refreshing: true, });

        ApiConn.getOrderHistory("date").then((result) => {
            this.setState({
                historyList: result,
                refreshing: false
            })
        })
    }
    filterFunction = (value) => {
        this.setState({
            filterRecent: value
        })

    }
    renderItemList=(item)=>{
        console.log(item.item.supply_name);
        return(
        <View style={Styles.common.itemOuterView}>
            <View style={Styles.common.itemInnerView}>
                <View style={Styles.common.itemTextWrapper}>
                    <Text>
                        {item.supply_name}
                    </Text>
                    <Text style={styles.itemText}>
                        Product id {item.item.supply_product_id}
                    </Text>
                    <Text style={styles.itemText}>
                        Order ID {item.item.supply_order_id}
                    </Text>
                    <Text style={styles.itemText}>
                        Quantity {item.item.quantity}
                    </Text>
                    <Text style={styles.itemText}>
                        Created Time {item.item.created_time}
                    </Text>
                </View>
            </View>
        </View>)
    }
    render() {

        const fullWidth = Dimensions.get('window').width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Order History" navigation={this.props.navigation} goBack={true} filterFunction={() => {Alert.alert("pst")}} />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                    <RefreshControl refreshing={this.state.refreshing} onRefresh={() => this.refreshList()}></RefreshControl>
                }>
                    <FlatList
                        style={styles.flatList}
                        data={this.state.historyList}
                        renderItem={this.renderItemList} />
                </ScrollView>
                <Text style={{ color: 'white', fontSize: 15 }}>Supplies Order History</Text>
            </View>
        )
    }
}

export const SuppliesOrderHistoryStackNav = createStackNavigator({
    SuppliesOrderHistory: SuppliesOrderHistory,
})
const styles = StyleSheet.create({

    flatList: {
        width: Dimensions.get('window').width - 12
    },
    itemText:{
        color:Styles.colors.textBlue
    }

})