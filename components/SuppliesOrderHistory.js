import React from 'react';
import {
    View,
    Text,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Dimensions,
    FlatList,
    StyleSheet,
    Alert,
    Modal
} from 'react-native'
import { DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'

import Header from './common/Header';
import FilterButton from './common/FilterButton';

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
            filters: { order_date: new Date() },
            modalVisible: false,
            viewingRecent: true
        }
    }
    historyList = [];
    // TODO filter logic:
    // componentDidMount get the filters from config
    // if not exists default filters
    // after applying filters set ti async and config
    // filter page
    async componentDidMount() {

        await this.refreshList();

        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });
    }

    refreshList = () => {

        this.setState({ refreshing: true, });

        ApiConn.getOrderHistory(this.state.filters)
            .then((result) => {
                this.historyList = result,
                    this.setState({
                        refreshing: false
                    })
            })
            .catch((err) => {
                Config.log(3, "SuppliesOrderHistory: getOrderHistory: CATCH: ERR: " + err);
                this.setState({
                    refreshing: false
                })
            })
    }

    filterItemPressed(inValue) {
        if ((inValue === 'RECENT' && !this.state.viewingRecent)
            || (inValue === 'ORDER' && this.state.viewingRecent)) {
            this.setState({
                viewingRecent: !this.state.viewingRecent
            });  // Reset state for refresh.
        }
    }

    setModalVisible(visible) {
        this.setState({ modalVisible: visible })
    }

    renderItemList = (item) => {
        return (
            <View style={Styles.common.itemOuterView}>
                <View style={Styles.common.itemInnerView}>
                    <View style={Styles.common.itemTextWrapper}>
                        <Text>
                            {item.item.supply_name}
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

    renderRecent = () => {

        return (
            <View>
                <TouchableOpacity>
                    <View>
                        <Text>
                            Most recent date
                        </Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity>
                    <View>
                        <Text>
                            Earliest date
                        </Text>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }

    renderOrder = () => {

        return (
            <View>
                <TouchableOpacity>
                    <Text>
                        DADADADADAD
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>
                        DADADADA
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }
    render() {

        const fullWidth = Dimensions.get('window').width
        const custStyle = StyleSheet.flatten(styles.filterToggleButton);  // Flatten back to standard object to send to child.

        return (
            <View style={Styles.common.mainContainer}>
                <Modal
                    animationType="fade"
                    visible={this.state.modalVisible}
                    transparent={true}
                    onRequestClose={() => this.setModalVisible(!this.state.modalVisible)}>
                    <TouchableOpacity
                        style={styles.modalOpacity}
                        onPress={() => this.setModalVisible(!this.state.modalVisible)}>
                        <TouchableWithoutFeedback
                            style={styles.modalView}>
                            <View
                                style={styles.modalMain}>
                                <View
                                    style={styles.modalView}>
                                    <FilterButton custStyle={custStyle} value='RECENT' enabled={(this.state.viewingRecent)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                                    <FilterButton custStyle={custStyle} value='ORDER' enabled={(!this.state.viewingRecent)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                                </View>
                                {(this.state.viewingRecent) ? this.renderRecent() : this.renderOrder()}
                            </View>
                        </TouchableWithoutFeedback>
                    </TouchableOpacity>


                </Modal>
                <Header
                    style={styles.headerText}
                    title="Order History"
                    navigation={this.props.navigation}
                    left={"back"}
                    right={{ icon: '\uf0b0', onPress: () => this.setModalVisible(!this.state.modalVisible) }} />
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                        <RefreshControl
                            refreshing={this.state.refreshing}
                            onRefresh={() => this.refreshList()}>
                        </RefreshControl>}>
                    <FlatList
                        style={styles.flatList}
                        data={this.historyList}
                        renderItem={this.renderItemList}
                        keyExtractor={(item, index) => index.toString()} />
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
    itemText: {
        color: Styles.colors.textBlue
    },
    modalOpacity: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    modalView: {
        width: 250,
        height: 300,
        backgroundColor: Styles.colors.backgroundWhite,
        justifyContent: 'center',
        // alignItems: 'center',
        borderRadius: 5,
        padding: 30,
        flexDirection: 'row'
    },
    modalMain: {
        width: 250,
        height: 300,
        backgroundColor: Styles.colors.backgroundWhite,
        justifyContent: 'center',
        // alignItems: 'center',
        borderRadius: 5,
        padding: 30,
        flexDirection: 'column'
    },
    submitArea: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: Styles.colors.backgroundWhite,
        borderWidth: 2, borderColor: Styles.colors.backgroundBlue,
    },
    cancelButtonText: {
        color: Styles.colors.textBlue,
    },
    submitButton: {
        height: 40,
        width: 80,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundBlue,
        borderRadius: 5,
        borderWidth: 2, borderColor: Styles.colors.lightGrey,
    },
    submitButtonText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
    filterToggleButton: {
        width: 100,
    }

})