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
    DatePickerAndroid,
    Modal
} from 'react-native'
import { DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'

import Header from './common/Header';
import FilterButton from './common/FilterButton';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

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
            filters: { filter_date: true },
            modalVisible: false,
            viewingRecent: true,
            offset: 0
        }
    }
    historyList = [];

    async componentDidMount() {

        await this.refreshList();

        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });
    }
    setModalVisible(visible) {
        console.log("SuppliesOrderHistory setModalVisible called");
        this.setState({ modalVisible: visible })
    }

    refreshList = async () => {
        console.log("refreshing list and the offset: ", this.state.offset, "filters: ", this.state.filters)
        // this.setState({ refreshing: true, });
        try {
            const result = await ApiConn.getOrderHistory(this.state.filters, 0);

            this.historyList = result;
            this.setState({
                refreshToggle: !this.state.refreshToggle
            })
        }
        catch (err) {
            console.log("refreshList CATCH err: ", err)
        }
        // ApiConn.getOrderHistory(this.state.filters, 0)
        //     .then((result) => {
        //         this.historyList = result;
        //         this.setState({
        //             refreshToggle: !this.state.refreshToggle
        //         })
        //         // this.setState({
        //         //     refreshing: false
        //         // })
        //     })
        //     .catch((err) => {
        //         Config.log(3, "SuppliesOrderHistory: getOrderHistory: CATCH: ERR: " + err);
        //         // this.setState({
        //         //     refreshing: false
        //         // })
        //     })
    }


    okPressed() {
        this.setModalVisible(!this.state.modalVisible);
        this.refreshList();
    }

    filterItemPressed(inValue) {
        if ((inValue === 'RECENT' && !this.state.viewingRecent)
            || (inValue === 'ORDER' && this.state.viewingRecent)) {
            this.setState({
                viewingRecent: !this.state.viewingRecent
            });  // Reset state for refresh.
        }
    }
    filterItemRecent(inValue) {
        if (inValue === 'MOST RECENT') {
            console.log("MOST RECENT: ", this.state.filters)
            this.setState({
                filters: {
                    ...this.state.filters,
                    filter_date: true
                }
            })
        }
        else if (inValue === 'EARLIEST DATE') {
            console.log("EARLIEST DATE: ", this.state.filters)

            this.setState({
                filters: {
                    ...this.state.filters,
                    filter_date: false
                }
            })
        }


    }




    renderItemList = (item) => {
        return (
            <View style={[Styles.common.itemOuterView, styles.tempLonger]}>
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
        const custStyle = StyleSheet.flatten({ width: 200 });  // Flatten back to standard object to send to child.

        return (
            <View>
                <FilterButton custStyle={custStyle} value='MOST RECENT' enabled={(this.state.filters.filter_date)} onPress={(inValue) => this.filterItemRecent(inValue)} />
                <FilterButton custStyle={custStyle} value='EARLIEST DATE' enabled={(!this.state.filters.filter_date)} onPress={(inValue) => this.filterItemRecent(inValue)} />
            </View>
        )
    }

    renderOrder = () => {

        return (
            <View>
                {/* <FilterButton custStyle={custStyle} value='RECENT' enabled={(this.state.viewingRecent)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                <FilterButton custStyle={custStyle} value='ORDER' enabled={(!this.state.viewingRecent)} onPress={(inValue) => this.filterItemPressed(inValue)} /> */}
            </View>
        )
    }

    lazyLoading = () => {
        console.log("LAZYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY")
        this.setState(
            {
                offset: this.state.offset + this.historyList.length,
                refreshing: true
            },
            () => {
                console.log("lazyloading setted the offset to: ", this.state.offset);

                ApiConn.getOrderHistory(this.state.filters, this.state.offset)
                    .then((result) => {
                        this.historyList.push(result),
                            this.setState({
                                refreshing: false
                            })
                    })
                    .catch((err) => {
                        Config.log(3, "SuppliesOrderHistory: lazyLoading: CATCH: ERR: " + err);
                        this.setState({
                            refreshing: false
                        })
                    })
            })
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
                        <TouchableWithoutFeedback style={styles.modalView}>
                            <View style={styles.modalMain}>
                                <View style={styles.modalHeader}>
                                    <FilterButton custStyle={custStyle} value='RECENT' enabled={(this.state.viewingRecent)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                                    <FilterButton custStyle={custStyle} value='ORDER' enabled={(!this.state.viewingRecent)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                                </View>
                                {(this.state.viewingRecent) ? this.renderRecent() : this.renderOrder()}
                                <View>
                                    <TouchableOpacity style={[styles.submitButton, styles.cancelButton]} onPress={() => this.setModalVisible(!this.state.modalVisible)}>
                                        <Text style={[styles.submitButtonText, styles.cancelButtonText]}>Cancel</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.submitButton} onPress={() => this.refreshList()}>
                                        <Text style={styles.submitButtonText}>OK</Text>
                                    </TouchableOpacity>
                                </View>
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
                {/* <ScrollView
                    contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                        <RefreshControl
                            refreshing={this.state.refreshing}
                            onRefresh={() => this.refreshList()}>
                        </RefreshControl>}> */}
                <FlatList
                    refreshing={this.state.refreshing}
                    onRefresh={() => this.refreshList()}
                    style={styles.flatList}
                    data={this.historyList}
                    extraData={this.state.refreshToggle}
                    onEndReached={this.lazyLoading}
                    onEndReachedThreshold={0.1}
                    renderItem={this.renderItemList}
                    keyExtractor={(item, index) => index.toString()} />
                {/* </ScrollView> */}
                {/* <Text style={{ color: 'white', fontSize: 15 }}>Supplies Order History</Text> */}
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
    tempLonger: {
        height: 200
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
        justifyContent: 'space-between',
        // alignItems: 'center',
        borderRadius: 5,
        // padding: 30,
        flexDirection: 'column'
    },
    modalHeader: {
        width: 250,
        height: 25,
        backgroundColor: Styles.colors.backgroundWhite,
        justifyContent: 'center',
        // borderRadius: 5,
        paddingTop: 10,
        flexDirection: 'row'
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