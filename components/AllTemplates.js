import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Dimensions,
    Image,
    TouchableOpacity,
    ScrollView,
    RefreshControl,
    Alert
} from 'react-native';

import { withNavigation } from 'react-navigation';

import Header from './common/Header';
import Footer from './common/Footer';
import FilterButton from './common/FilterButton';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

class AllTemplates extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            refreshToggle: true,  // For refreshing on landscape/portrait rotations.
            refreshing: false,  // For refreshing on pull-down of ScrollView.
            // modalVisible: false,
            viewingPortions: true,
        }

        this.currentOffset = 0;  // For lazy-loading.
    }

    componentDidMount() {
        Config.log(3, "AllTemplates: componentDidMount.");

        // Event Listener for orientation changes, for the Scrollview crappiness.
        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });

        // Adjust the current offset to get the next page in lazy-loading.
        // this.currentOffset = Config.allPortions.length + Config.allSingles.length;

        // Listen for any changes in the templates list.
        Config.addTemplatesUpdatedListener(this.templatesUpdatedHandler);

        // Get templates from API server from beginning.
        // ApiConn.getListOfTemplates(Config.pageSize, 0);
        this.refreshList();
    }

    componentWillUnmount() {
        Config.log(5, "AllTemplates: componentWillUnmount.");
        Config.removeTemplatesUpdatedListener(this.templatesUpdatedHandler);
    }

    templatesUpdatedHandler = (listShouldReset) => {
        Config.log(5, "AllTemplates: templatesUpdatedHandler: handler: List updated.");

        this.currentOffset = Config.allPortions.length + Config.allSingles.length;

        // Adjust the currentOffset for lazy-loading.
        // if (listShouldReset) {  // Reset pages -- the current offset should be the number that came back.
        //     if (this.state.viewingPortions) this.currentOffset = Config.allPortions.length;
        //     else this.currentOffset = Config.allSingles.length;
        // }
        // else {  // Additional pages -- current offset gets more added on.
        //     if (this.state.viewingPortions) this.currentOffset += Config.allPortions.length;
        //     else this.currentOffset += Config.allSingles.length;
        // }

        this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
    }

    refreshList() {
        Config.log(3, "AllTemplates: refreshList.");

        this.setState({ refreshing: true, });  // Start the spinner!
        ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!
    }

    setModalVisible = (visible) => {
        this.setState({ modalVisible: visible });
    }

    filterItemPressed(inValue) {
        Config.log(3, "AllTemplates: filterItemPressed: inValue:", inValue);

        // If the button pressed is different than the one currently being shown.
        if ((inValue === 'ITEM' && this.state.viewingPortions) || (inValue === 'PORTION' && !this.state.viewingPortions)) {
            Config.log(5, "AllTemplates: filterItemPressed: resetting the currrentOffset -- inValue:", inValue, " this.state.viewingPortions:", this.state.viewingPortions);
            // this.currentOffset = 0;

            this.setState({ viewingPortions: (inValue === 'PORTION') });  // Reset state for refresh.
        }
    }

    editTemplate(inItem) {
        Config.log(3, "AllTemplates: editTemplate: inItem:", inItem);

        // Go to the EditTemplate page, passing the item to display.
        this.props.navigation.navigate('EditTemplate', { templateItem: inItem, });
    }

    addOffer(inItem) {
        Config.log(3, "AllTemplates: addOffer: inItem:", inItem);

        // Alert.alert("Add Offer", "Are you sure you want to add an offer?");
        // TODO: Dialog with amounts to add.
    }

    renderUnderHeader() {
        Config.log(3, "AllTemplates: renderUnderHeader.");

        const custStyle = StyleSheet.flatten(styles.filterToggleButton);  // Flatten back to standard object to send to child.

        return (
            <View style={Styles.common.filterWrapper}>
                <View style={Styles.common.headerSeparator}></View>
                <TouchableOpacity style={styles.addTemplateWrapper} onPress={() => this.editTemplate({ product_type: (this.state.viewingPortions) ? 'P' : 'S', })}>
                    <Text style={styles.addTemplateText}>New Template</Text>
                    <Text style={styles.addTemplateTextEditIcon}></Text>
                </TouchableOpacity>
                <View style={Styles.common.filterToggleWrapper}>
                    <FilterButton custStyle={custStyle} value='PORTION' enabled={(this.state.viewingPortions)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                    <FilterButton custStyle={custStyle} value='ITEM' enabled={(!this.state.viewingPortions)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                </View>
            </View>
        );
    }

    renderListItem(thisItem) {
        Config.log(3, "AllTemplates: renderListItem: thisItem:", thisItem);
        return (
            <View style={Styles.common.itemOuterView}>
                <View style={Styles.common.itemSideMargin}></View>
                <View style={Styles.common.itemInnerView}>
                    <TouchableOpacity style={Styles.common.itemTextLeft} onPress={() => this.editTemplate(thisItem.item)}>
                        <Image style={Styles.common.itemPic}
                            source={Config.exists('image_path', thisItem.item) ? thisItem.item.image_path : Config.images.defaultFoodPicSmall} />
                        <View style={Styles.common.itemTextWrapper}>
                            <Text style={styles.itemTextTitle}>{thisItem.item.product_name} ({thisItem.item.unit})</Text>
                            <View style={styles.itemTextPrices}>
                                <Text style={styles.itemTextOriginalPrice}>{thisItem.item.original_price}{Config.currencySymbol}</Text>
                                <Text style={styles.itemTextSalePrice}>{thisItem.item.sale_price}{Config.currencySymbol}</Text>
                                <Text style={styles.itemTextDiscount}>( {thisItem.item.discount}% )</Text>
                            </View>
                            <Text style={styles.itemTextAvailableTimes}>{thisItem.item.pickup_start_time} - {thisItem.item.pickup_end_time}</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.itemTextRight} onPress={() => this.addOffer(thisItem.item)}>
                        <Text style={Styles.common.itemTextRightIcon}></Text>
                    </TouchableOpacity>
                </View>
                <View style={Styles.common.itemSideMargin}></View>
            </View >
        );
    }

    render() {
        Config.log(3, "AllTemplates: render.");

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width;

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} left="drawer" title="Product Setup" addUnderHeader={this.renderUnderHeader()} navigation={this.props.navigation}></Header>
                {
                    // <Modal
                    //     transparent={true}
                    //     visible={this.state.modalVisible}
                    //     onRequestClose={() => { this.setModalVisible(!this.state.modalVisible) }}>
                    //     <TouchableOpacity
                    //         style={styles.modalOpacity}
                    //         onPress={() => { this.setModalVisible(!this.state.modalVisible) }}>
                    //         <TouchableWithoutFeedback >
                    //             <View style={styles.modalView}>
                    //                 <TouchableOpacity
                    //                     onPress={() => { Alert.alert('dsa') }}
                    //                     style={styles.modalButton}>
                    //                     <Text>
                    //                         Add by porion
                    //                     </Text>
                    //                 </TouchableOpacity>
                    //                 <TouchableOpacity
                    //                     onPress={() => { Alert.alert('dsa') }}
                    //                     style={styles.modalButton}>
                    //                     <Text>
                    //                         Add by specific item
                    //                     </Text>
                    //                 </TouchableOpacity>
                    //             </View>
                    //         </TouchableWithoutFeedback>
                    //     </TouchableOpacity>
                    // </Modal>
                }
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                    <RefreshControl refreshing={this.state.refreshing} onRefresh={() => this.refreshList()}></RefreshControl>
                }>
                    <View style={Styles.common.mainBody}>
                        <View style={Styles.common.outerListWrapper}>
                            {/* <View style={Styles.common.itemsListTitleWrapper}>
                                <Text style={Styles.common.itemsListTitle}>{Config.itemStates[inKey]}</Text>
                            </View> */}
                            <View style={Styles.common.itemsListWrapper}>
                                <FlatList
                                    style={styles.flatList}
                                    data={(this.state.viewingPortions) ? Config.allPortions : Config.allSingles}
                                    renderItem={(item) => this.renderListItem(item)}
                                    keyExtractor={(item, index) => index.toString()}
                                    extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                                />
                            </View>
                        </View>
                    </View>
                </ScrollView>
                <Footer active="templates" />
            </View>
        );
    }
}

export default withNavigation(AllTemplates);

const styles = StyleSheet.create({
    addTemplateWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingTop: 5,
        // paddingVertical: 10,
        // backgroundColor: 'yellow',
    },
    addTemplateText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'blue',
    },
    addTemplateTextEditIcon: {
        // marginTop: 10,
        marginHorizontal: 10,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'green',
    },
    filterToggleButton: {
        width: 150,
    },
    addTemplateOpacity: {
        flexDirection: 'row',
        alignItems: 'center',
        width: Dimensions.get('window').width - 20,
        justifyContent: 'space-around',
        backgroundColor: 'rgb(0, 117, 191)',
        height: 50,
        borderRadius: 10
    },
    itemTextTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
    },
    itemTextPrices: {
        flexDirection: 'row',
    },
    itemTextOriginalPrice: {
        fontFamily: Styles.fonts.mainFontRegular,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        textDecorationColor: 'red',
    },
    itemTextSalePrice: {
        fontFamily: Styles.fonts.mainFontRegular,
        marginHorizontal: 10,
    },
    itemTextDiscount: {
        fontFamily: Styles.fonts.mainFontRegular,
    },
    itemTextAvailableTimes: {
        fontFamily: Styles.fonts.mainFontRegular,
    },
    itemTextRight: {
        justifyContent: 'center',
        paddingRight: 5,
    },
    itemTextAddOffer: {

    },


    modalOpacity: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#00000080'
    },
    modalView: {
        width: 300,
        height: 300,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalButton: {
        width: '60%',
        height: 50,
        borderWidth: 2,
        borderColor: 'black',
        marginBottom: 15
    },
    flatList: {
        width: Dimensions.get('window').width - 12
    },
    flatListItem: {
        flexDirection: 'row',
        padding: 10,
        height: 44,
        marginLeft: 5,
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'white'
    },
    flatListItemText: {
        marginLeft: 100,
        fontSize: 10
    }
})