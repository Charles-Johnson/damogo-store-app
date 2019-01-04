import React from 'react';
import {
    View,
    Text,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
    TouchableWithoutFeedback,
    FlatList,
    StyleSheet,
    Alert,
    DatePickerAndroid,
    Modal
} from 'react-native'

import Header from './common/Header';
import FilterButton from './common/FilterButton';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
import DGText from './common/DGText';

export default class SuppliesOrderHistory extends React.Component {
    static navigationOptions = { header: null }

    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            refreshToggle: true,
            refreshing: false,
            filters: { date_desc: true, filter_word: "" },
            modalVisible: false,
            viewingDate: true,
        }
        this.historyList = [];
        this.offset = 0;
        this.limit = 10;
    }

    componentDidMount() {
        this.refreshList(0);
    }

    // function for lazy loading
    refreshList(inOffset) {
        Config.log(3, "SuppliesOrderHistory: refreshList.");

        let newOffset = this.offset;
        if (typeof inOffset !== 'undefined') newOffset = inOffset;

        ApiConn.getOrderHistory(this.state.filters, this.limit, newOffset)
            .then((result) => {
                Config.log(5, "SuppliesOrderHistory: refreshList: getOrderHistory: result: ", result, "this.historyList:", this.historyList);

                // Reset the list, if 0 was sent in as offset.
                if (newOffset === 0) {
                    this.historyList = [];
                    this.offset = 0;
                }

                if (result.length > 0) {
                    this.historyList = this.historyList.concat(result);
                    this.offset = this.historyList.length;
                    Config.log(5, "SuppliesOrderHistory: refreshList: getOrderHistory: this.historyList:", this.historyList);

                    this.setState({ refreshToggle: !this.state.refreshToggle });
                }

            })
            .catch((err) => {
                Config.log(1, "SuppliesOrderHistory: refreshList: CATCH: ERR: " + err);
            });
    }

    setModalVisible(visible) {
        Config.log(3, "SuppliesOrderHistory setModalVisible.");
        this.setState({ modalVisible: visible })
    }

    // on modal when applying filter
    // close modal, refresh list, and scroll to top
    okPressed() {
        this.setModalVisible(!this.state.modalVisible);

        this.refreshList(0);

        this.flatListRef.scrollToOffset({ animated: true, offset: 0 });
    }

    // Filtering by recent items
    filterItemRecent() {
        if (this.state.filters.date_desc) {
            this.setState({
                filters: {
                    ...this.state.filters,
                    date_desc: false,
                    filter_word: ""
                },
                offset: 0
            })
        }
        else {
            this.setState({
                filters: {
                    ...this.state.filters,
                    date_desc: true,
                    filter_word: ""
                },
                offset: 0
            })
        }
    }

    // Filtering by word
    filterItemWord(inValue) {
        console.log("filterItemWord pressed state: ", this.state.filters.filter_word);
        // applying new filter will reset other options with "" 
        // and rest the offset cuz its new request
        this.setState({
            filters: {
                ...this.state.filters,
                filter_word: inValue,
                date_desc: ""
            },
            offset: 0
        })

    }


    // render modal for RECENT tab
    renderRecent = () => {
        return (
            //  enabled = date_desc === true:
            //      triple equal for empty string ""
            //      on reset it doesnt produce true on ""==false
            <View style={styles.modalInnerWrapper}>
                <FilterButton custStyle={styles.modalRecentButtons} value={Config.i18n("orderSupplyFiltersForward")} enabled={(this.state.filters.date_desc === false)} onPress={() => this.filterItemRecent()} />
                <FilterButton custStyle={styles.modalRecentButtons} value={Config.i18n("orderSupplyFiltersReverse")} enabled={(this.state.filters.date_desc === true)} onPress={() => this.filterItemRecent()} />
            </View>
        )
    }

    // render modal for filter by word tab 
    renderOrder = () => {
        const custStyle = styles.modalWords;  // Flatten back to standard object to send to child.

        return (
            <View style={styles.modalInnerWrapper}>
                <DGText>What to show first?</DGText>
                <View style={styles.modalWordsInnerWrapper}>
                    <View style={styles.modalWordsColumn}>
                        <FilterButton textStyle={styles.modalWordsText} custStyle={custStyle} value={Config.i18n("orderSupplyFiltersForks")} enabled={(this.state.filters.filter_word === 'forks')} onPress={(inValue) => this.filterItemWord('forks')} />
                        <FilterButton textStyle={styles.modalWordsText} custStyle={custStyle} value={Config.i18n("orderSupplyFiltersSpoons")} enabled={(this.state.filters.filter_word === 'spoons')} onPress={(inValue) => this.filterItemWord('spoons')} />
                        <FilterButton textStyle={styles.modalWordsText} custStyle={custStyle} value={Config.i18n("orderSupplyFiltersChopsticks")} enabled={(this.state.filters.filter_word === 'chopsticks')} onPress={(inValue) => this.filterItemWord('chopsticks')} />
                    </View>
                    <View style={styles.modalWordsColumn}>
                        <FilterButton textStyle={styles.modalWordsText} custStyle={custStyle} value={Config.i18n("orderSupplyFiltersContainers")} enabled={(this.state.filters.filter_word === 'foodContainers')} onPress={(inValue) => this.filterItemWord('foodContainers')} />
                        <FilterButton textStyle={styles.modalWordsText} custStyle={custStyle} value={Config.i18n("orderSupplyFiltersBags")} enabled={(this.state.filters.filter_word === 'bags')} onPress={(inValue) => this.filterItemWord('bags')} />
                        <FilterButton textStyle={styles.modalWordsText} custStyle={custStyle} value={Config.i18n("orderSupplyFiltersBowls")} enabled={(this.state.filters.filter_word === 'soupBowls')} onPress={(inValue) => this.filterItemWord('soupBowls')} />
                    </View>
                </View>
            </View>
        )
    }


    // render for each item for FLatlist
    renderItemList(item) {
        return (
            <View style={[styles.eachOrderWrapper, Styles.common.dropShadowShallow]}>
                <DGText style={styles.itemTitle}>{Config.i18n("orderText") + '# ' + item.item.order_num}</DGText>
                <DGText style={styles.itemText}>{item.item.created_datetime}</DGText>
                <View style={styles.itemOrderedRow}>
                    <DGText style={styles.itemQty}>{item.item.quantity}</DGText>
                    <DGText style={styles.itemName}>{Config.i18n("allSupplies")[item.item.product_key]}</DGText>
                </View>
            </View>
        );
    }


    render() {

        const custStyle = styles.filterToggleButton;

        const thisName = this.props.navigation.state.params.name;

        const listHeader = (<View style={styles.listHeader}></View>);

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
                                <DGText style={styles.modalTitle}>{Config.i18n("orderSupplyFiltersTitle")}</DGText>
                                <View style={styles.modalHeader}>
                                    <FilterButton custStyle={custStyle} value={Config.i18n("orderSupplyFiltersDate")} enabled={(this.state.viewingDate)} onPress={() => this.setState({ viewingDate: true, })} />
                                    <FilterButton custStyle={custStyle} value={Config.i18n("orderSupplyFiltersType")} enabled={(!this.state.viewingDate)} onPress={() => this.setState({ viewingDate: false, })} />
                                </View>
                                {(this.state.viewingDate) ? this.renderRecent() : this.renderOrder()}
                                <View style={styles.modalButtonWrapper}>
                                    <TouchableOpacity style={[styles.submitButton, styles.cancelButton]} onPress={() => this.setModalVisible(!this.state.modalVisible)}>
                                        <DGText style={[styles.submitButtonText, styles.cancelButtonText]}>{Config.i18n("alertCancel")}</DGText>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.submitButton} onPress={() => this.okPressed()}>
                                        <DGText style={styles.submitButtonText}>{Config.i18n("alertOk")}</DGText>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </TouchableWithoutFeedback>
                    </TouchableOpacity>
                </Modal>
                <Header
                    style={styles.headerText}
                    title={thisName}
                    left={"back"}
                    right={{ icon: '\uf0b0', onPress: () => this.setModalVisible(!this.state.modalVisible) }}
                />
                <View style={styles.mainBody}>
                    <FlatList
                        ref={(ref) => { this.flatListRef = ref; }}
                        refreshing={this.state.refreshing}
                        onRefresh={() => this.refreshList(0)}
                        style={styles.flatList}
                        data={this.historyList}
                        extraData={this.state.refreshToggle}
                        onEndReached={() => this.refreshList()}
                        onEndReachedThreshold={0.1}
                        renderItem={(item) => this.renderItemList(item)}
                        keyExtractor={(item, index) => index.toString()}
                        ListHeaderComponent={listHeader}
                        ListFooterComponent={listHeader}
                    />
                </View>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        width: '100%',
        // padding: 20,
        paddingHorizontal: 20,
    },
    flatList: {
        width: '100%',
        // borderWidth: 5, borderColor: 'red',
    },
    listHeader: {
        height: 20,
    },
    eachOrderWrapper: {
        padding: 10,
        margin: 5,
        // borderWidth: 5, borderColor: 'red',
        borderWidth: 1,
        borderColor: Styles.colors.separatorGrey,
        borderRadius: 5,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    itemTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
        color: Styles.colors.textBlue
    },
    itemText: {},
    itemOrderedRow: {
        flexDirection: 'row',
    },
    itemQty: {
        fontFamily: Styles.fonts.mainFontBold,
        marginRight: 5,
    },
    itemName: {

    },
    modalOpacity: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    modalView: {
        // width: 250,
        // height: 300,
        // backgroundColor: Styles.colors.backgroundWhite,
        // justifyContent: 'center',
        // // alignItems: 'center',
        // borderRadius: 5,
        // padding: 30,
        // flexDirection: 'row'
    },
    modalMain: {
        width: 300,
        height: 350,
        backgroundColor: Styles.colors.backgroundWhite,
        // justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 5,
        padding: 10,
        flexDirection: 'column'
    },
    modalTitle: {
        fontSize: 25,
    },
    modalHeader: {
        paddingTop: 5,
        paddingBottom: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        borderBottomWidth: 1,
        borderBottomColor: Styles.colors.separatorGrey,
    },
    filterToggleButton: {
        marginHorizontal: 5,
        width: 100,
        height: 35,
    },
    modalInnerWrapper: {
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalRecentButtons: {
        width: 160,
        height: 35,
        marginVertical: 10,
    },
    modalWordsWrapper: {
    },
    modalWordsInnerWrapper: {
        flexDirection: 'row',
    },
    modalWordsColumn: {
    },
    modalWords: {
        width: 120,
        height: 35,
        marginVertical: 5,
        marginHorizontal: 5,
    },
    // modalWordsText: {
    //     fontSize: 10,
    // },
    modalButtonWrapper: {
        flex: 1,
        margin: 10,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-end',
        // backgroundColor: 'red',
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
        width: 100,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundBlue,
        borderRadius: 5,
        borderWidth: 2, borderColor: Styles.colors.backgroundBlue,
    },
    submitButtonText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },


})