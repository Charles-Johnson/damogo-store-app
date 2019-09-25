import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Image,
    TouchableOpacity,
    ActivityIndicator,
    RefreshControl,
    Modal,
    Alert,
} from 'react-native';

import Header from './common/Header';
// import Footer from './common/Footer';
// import FilterButton from './common/FilterButton';
import NumberModal from './common/NumberModal';
import LoadingPopup from './common/LoadingPopup';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
import DGText from './common/DGText';

export default class AllTemplates extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            refreshToggle: true,  // For tracking when to refresh the FlatList.
            refreshing: false,  // For refreshing on pull-down of ScrollView.
            showLoading: false,
            numModalVisible: false,
            successModalVisible: false,
            viewingPortions: true,
        }

        // this.currentOffset = 0;  // For lazy-loading.  REMOVED. Filtering/pagination is not compatible with lazy loading.
        this.numModalItem = null;
    }

    componentDidMount() {
        Config.log(3, "AllTemplates: componentDidMount.");

        // Listen for any changes in the templates list.
        Config.addTemplatesUpdatedListener(this.templatesUpdatedHandler);  // Can't use an anonymous arrow function here, since we need the reference to remove, later.

        this.refreshList();
    }

    componentWillUnmount() {
        Config.log(3, "AllTemplates: componentWillUnmount.");
        Config.removeTemplatesUpdatedListener(this.templatesUpdatedHandler);  // Should be the same function and reference as when it was added, prior.
    }

    templatesUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "AllTemplates: templatesUpdatedHandler: handler: List updated.");

        // this.currentOffset = Config.allPortions.length + Config.allSingles.length;

        this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
    }

    refreshList() {
        Config.log(3, "AllTemplates: refreshList.");

        this.setState({ refreshing: true, });  // Start the spinner!
        // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!
        ApiConn.getListOfTemplates();  // Get new list of uploads from the API server!
    }

    // filterItemPressed(inValue) {
    //     Config.log(3, "AllTemplates: filterItemPressed: inValue:", inValue);

    //     // If the button pressed is different than the one currently being shown.
    //     if ((inValue === 'ITEM' && this.state.viewingPortions) || (inValue === 'PORTION' && !this.state.viewingPortions)) {
    //         Config.log(5, "AllTemplates: filterItemPressed: resetting the currrentOffset -- inValue:", inValue, " this.state.viewingPortions:", this.state.viewingPortions);
    //         // this.currentOffset = 0;

    //         this.setState({ viewingPortions: (inValue === 'PORTION') });  // Reset state for refresh.
    //     }
    // }

    editTemplate(inItem) {
        Config.log(3, "AllTemplates: editTemplate: inItem:", inItem);

        // Go to the EditTemplate page, passing the item to display.
        this.props.navigation.navigate('EditTemplate', { templateItem: inItem, });
    }

    addOffer(inItem) {
        Config.log(3, "AllTemplates: addOffer: inItem:", inItem);

        // Alert.alert("Add Offer", "Are you sure you want to add an offer?");
        this.numModalItem = inItem;
        this.setState({ numModalVisible: true, });
    }

    validateSellByDate(sellByDate){
        return new Date(sellByDate).getTime() > new Date().getTime() + 600000
    }

    submitOffer = (inItem, inNewNum) => {
        Config.log(3, "AllTemplates: submitOffer: inItem:", inItem, "inNewNum:", inNewNum);

        // Check if sell_by_date is at least 10 minutes from now.
        // If not, show an alert and hide the number modal
        let isSellByDateValid = this.validateSellByDate(inItem.sell_by_date)
        if(!isSellByDateValid){
            Alert.alert(Config.i18n("alertCheckSellByDateTitle"), Config.i18n("alertCheckSellByDateText"),
            [{
                text: Config.i18n("alertOk"), onPress: () => {
                    this.setState({numModalVisible : false})
                }
            }])
            return;
        }
        // this.closeNumModal();

        if (inNewNum > 0) {
            Alert.alert(Config.i18n("alertAddOfferTitle"), Config.i18n("alertAddOfferText", [inNewNum, inItem.product_name]),
                [
                    {
                        text: Config.i18n("alertCancel"), onPress: () => {
                            Config.log(5, "AllTemplates: deletePressed: Cancelled.");
                            // this.closeNumModal();
                        }, style: 'cancel'
                    },
                    {
                        text: Config.i18n("alertSubmit"), onPress: () => {

                            // if(!isSellByDateValid){
                            //     this.setState({numModalVisible : false});
                            //     return;
                            // }
                            this.setState({ showLoading: true, numModalVisible: false, });

                            ApiConn.addOffers(inItem.product_id, inNewNum, inItem.sell_by_date)
                                .then(() => {
                                    Config.log(5, "AllTemplates: submitOffer: SUCCESS.");
                                    // Alert.alert(Config.i18n("alertAddSuccessTitle"), Config.i18n("alertAddSuccessText"));

                                    inItem.offer_qty = inNewNum;  // Update the item for updating UI.
                                    this.setState({
                                        showLoading: false,
                                        successModalVisible: true,
                                    });

                                    setTimeout(() => {
                                        this.setState({ successModalVisible: false, });
                                    }, 2000)

                                    // this.props.navigation.goBack();  // Go back to the template list!
                                    ApiConn.getListOfOffers(new Date(), []);  // Force new list of templates!
                                })
                                .catch((error) => {
                                    this.setState({ refreshing: false, });
                                    Config.log(1, "AllTemplates: submitOffer: ERROR:", error);
                                });
                        }
                    }
                    ,
                ]);
        }
        else {
            Alert.alert(Config.i18n("alertConfirmNoNewTitle"), Config.i18n("alertConfirmNoNewText"));
        }

    }

    closeNumModal() {
        Config.log(3, "AllTemplates: closeNumModal.");
        this.setState({ numModalVisible: false, });
    }

    closeSuccessModal() {
        Config.log(3, "AllTemplates: closeSuccessModal.");
        this.setState({ successModalVisible: false, });
    }

    renderUnderHeader() {
        Config.log(3, "AllTemplates: renderUnderHeader.");

        const custStyle = StyleSheet.flatten(styles.filterToggleButton);  // Flatten back to standard object to send to child.

        return (
            <View style={Styles.common.filterWrapper}>
                <View style={Styles.common.headerSeparator}></View>
                <TouchableOpacity style={styles.addTemplateWrapper} onPress={() => this.editTemplate({ product_type: (this.state.viewingPortions) ? 'P' : 'S', })}>
                    <DGText style={styles.addTemplateText}>{Config.i18n("allTemplatesNewTemplate")}</DGText>
                    <DGText style={styles.addTemplateTextEditIcon}></DGText>
                </TouchableOpacity>
                {/* <View style={Styles.common.filterToggleWrapper}>
                    <FilterButton custStyle={custStyle} value={Config.i18n("allTemplatesPortion")} enabled={(this.state.viewingPortions)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                    <FilterButton custStyle={custStyle} value={Config.i18n("allTemplatesItem")} enabled={(!this.state.viewingPortions)} onPress={(inValue) => this.filterItemPressed(inValue)} />
                </View> */}
            </View>
        );
    }

    renderListItem(thisItem) {
        Config.log(3, "AllTemplates: renderListItem: thisItem:", thisItem);

        let unitText = "";
        if (thisItem.item.unit !== "") {
            if (Config.exists(thisItem.item.unit, Config.i18n("unitOptions"))) {
                // unitText = " (" + Config.i18n("unitOptions")[thisItem.item.unit] + ")";
                unitText = " - " + Config.i18n("unitOptions")[thisItem.item.unit];
            }
            else {
                // unitText = " (" + thisItem.item.unit + ")";
                unitText = " - " + thisItem.item.unit;
            }
        }

        return (
            <View style={Styles.common.itemOuterView}>
                <View style={Styles.common.itemSideMargin}></View>
                <View style={Styles.common.itemInnerView}>
                    <TouchableOpacity style={Styles.common.itemTextLeft} onPress={() => this.editTemplate(thisItem.item)}>
                        <Image style={Styles.common.itemPic}
                            source={Config.exists('image_path', thisItem.item) ? { uri: Config.apiUrl + thisItem.item.image_path, } : Config.images.noFoodPic} />
                        <View style={Styles.common.itemTextWrapper}>
                            <DGText style={styles.itemTextTitle}>{thisItem.item.product_name}{unitText}</DGText>
                            <View style={styles.itemTextPrices}>
                                <DGText style={styles.itemTextOriginalPrice}>{Config.i18n("currencyFormat", [thisItem.item.original_price])}</DGText>
                                <DGText style={styles.itemTextSalePrice}>{Config.i18n("currencyFormat", [thisItem.item.sale_price])}</DGText>
                                <DGText style={styles.itemTextDiscount}>({thisItem.item.discount}%)</DGText>
                            </View>
                            <View style={styles.itemTextAvailableTimesWrapper}>
                                <DGText style={styles.itemTextAvailableTimesIcon}>{'\uf017'}</DGText>
                                <View style={styles.itemTextAvailableTimesTextWrapper}>
                                    <DGText style={styles.itemTextSellByDateText}>{Config.i18nDateTime(thisItem.item.sell_by_date, true)}</DGText>
                                    {/* <DGText style={styles.itemTextSellByDateText}>{Config.i18nDateTime(new Date().toJSON(),true)}</DGText> */}
                                    {/*PICKUPTIME <DGText style={styles.itemTextAvailableTimesText}>{Config.i18nTime(thisItem.item.pickup_start_time)} - {Config.i18nTime(thisItem.item.pickup_end_time)}</DGText> */}
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.itemTextRight} onPress={() => this.addOffer(thisItem.item)}>
                        <DGText style={Styles.common.itemTextRightIcon}>{'\uf067'}</DGText>
                    </TouchableOpacity>
                </View>
                <View style={Styles.common.itemSideMargin}></View>
            </View >
        );
    }

    // renderLoadingFooter() {
    //     if (this.state.refreshing) {
    //         return (
    //             <View
    //                 style={{
    //                     paddingVertical: 20,
    //                     borderTopWidth: 1,
    //                     borderColor: "#CED0CE"
    //                 }}
    //             >
    //                 <ActivityIndicator animating size="large" />
    //             </View>
    //         )
    //     }
    //     else return null;
    // }

    render() {
        Config.log(3, "AllTemplates: render.");

        let numItemsModal = null;
        if (this.state.numModalVisible) numItemsModal = (  // Don't render if not needed, else we have to rerender when we have an item.
            <NumberModal
                visible={this.state.numModalVisible}
                close={() => this.closeNumModal()}
                submit={this.submitOffer}
                item={this.numModalItem}
                // text={"How many " + ((this.numModalItem !== null) ? this.numModalItem.product_name : "items") + " offers to ADD? (1-99)"}
                text={Config.i18n("modalEditTotalQty", [this.numModalItem.product_name])}
            />);

        let loadingIcon = null;
        if (this.state.showLoading) {
            loadingIcon = (<LoadingPopup />);
        }

        let successModal = null;
        if (this.state.successModalVisible) {
            successModal = (
                <Modal
                    visible={this.state.successModalVisible}
                    onRequestClose={() => this.closeSuccessModal()}
                    animationType="fade"
                    transparent={true}
                >
                    <View style={styles.successModalWrapper}>
                        <DGText style={styles.successModalText}>{Config.i18n("alertAddSuccessText")}</DGText>
                    </View>
                </Modal>
            );
        }

        return (
            <View style={Styles.common.mainContainer}>
                <Header
                    style={styles.headerText}
                    left="drawer"
                    title={Config.i18n("allTemplatesTitle")}
                    addUnderHeader={this.renderUnderHeader()}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    <View style={Styles.common.outerListWrapper}>
                        <View style={Styles.common.itemsListWrapper}>
                            <FlatList
                                style={styles.flatList}
                                data={(this.state.viewingPortions) ? Config.allPortions : Config.allSingles}
                                renderItem={(item) => this.renderListItem(item)}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                                onRefresh={() => { this.refreshList(); }}
                                refreshing={this.state.refreshing}
                                // refreshControl={
                                //     <RefreshControl
                                //         refreshing={this.state.refreshing}
                                //         // refreshing={false}
                                //         // all properties must be transparent
                                //         tintColor="transparent"
                                //         colors={['transparent']}
                                //         style={{ backgroundColor: 'transparent' }}
                                //         progressViewOffset={-200}  // Kludgy way to get rid of the spinner, since colors above don't always work.
                                //         onRefresh={() => this.refreshList()}
                                //     />}
                                // onEndReached={() => { this.refreshList(); }}
                                // onEndReachedThreshold={0.1}
                                // ListFooterComponent={() => this.renderLoadingFooter()}
                                ItemSeparatorComponent={({ highlighted }) => (<View style={[Styles.common.separator, highlighted && { marginLeft: 0 }]} />)}
                            />
                        </View>
                    </View>
                </View>
                {/* <Footer active="templates" /> */}
                {numItemsModal}
                {successModal}
                {loadingIcon}
            </View >
        );
    }
}

const styles = StyleSheet.create({
    mainBody: {
        paddingBottom: 0,
    },
    flatList: {},
    addTemplateWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // paddingTop: 5,
        paddingVertical: 10,
        // backgroundColor: 'yellow',
    },
    addTemplateText: {
        fontSize: 20,
        color: Styles.colors.textWhite,
        // height: 30,
        // backgroundColor: 'blue',
    },
    addTemplateTextEditIcon: {
        // marginTop: 10,
        marginHorizontal: 10,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.textWhite,
        // height: 30,
        // backgroundColor: 'green',
    },
    filterToggleButton: {
        width: 150,
    },
    // addTemplateOpacity: {
    //     flexDirection: 'row',
    //     alignItems: 'center',
    //     width: Dimensions.get('window').width - 20,
    //     justifyContent: 'space-around',
    //     backgroundColor: 'rgb(0, 117, 191)',
    //     height: 50,
    //     borderRadius: 10
    // },
    itemTextTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    itemTextPrices: {
        flexDirection: 'row',
    },
    itemTextOriginalPrice: {
        fontSize: 12,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        textDecorationColor: 'red',
    },
    itemTextSalePrice: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        marginHorizontal: 10,
        color: Styles.colors.textBlue,
    },
    itemTextDiscount: {
        fontSize: 14,
    },
    itemTextAvailableTimesWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemTextAvailableTimesTextWrapper :{

    },
    itemTextAvailableTimesIcon: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 14,
        marginRight: 5,
    },
    itemTextAvailableTimesText: {
        fontSize: 12,
    },
    itemTextSellByDateText : {
        fontSize : 14
    },
    itemTextRight: {
        justifyContent: 'center',
        paddingRight: 5,
    },
    itemTextAddOffer: {
    },
    successModalWrapper: {
        flex: 1,
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.greyOverlay,
    },
    successModalText: {
        backgroundColor: 'white',
        alignItems: 'center',
        width: 200,
        paddingVertical: 20,
        paddingHorizontal: 30,
        borderRadius: 10,
        fontSize: 18,
        textAlign: 'center',
    },
});