import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native'
import Header from './common/Header';
import ApiConn from './services/ApiConn';
import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import LoadingPopup from './common/LoadingPopup';

export default class SuppliesConfirmation extends React.Component {
    static navigationOptions = { header: null }

    constructor(props) {
        super(props);

        this.state = {
            isLoading: true,
            orderNum: 0,
            displayList: {},
        }
    }

    async componentDidMount() {
        Config.log(3, "SuppliesConfirmation: componentDidMount.");
        try {
            cbdList = this.props.navigation.getParam('objForSend');

            let tmpOrderNum = 0;
            await ApiConn.submitOrderSupply(cbdList)
                .then((result) => {
                    Config.log(5, "SuppliesConfirmation: componentDidMount: submitOrderSupply: SUCCESS: result:", result);

                    tmpOrderNum = result;
                })
                .catch((err) => {
                    Config.log(3, "SuppliesConfirmation: componentDidMount: submitOrderSupply: CATCH: ERR: ", err);
                });

            this.setState({
                orderNum: tmpOrderNum,
                isLoading: false,
                displayList: cbdList
            })
        }
        catch (error) {
            console.error(error);
        }
    }

    render() {
        // Config.log(3, "SuppliesConfirmation: render.");

        let allItemsComponents = [];
        for (thisKey in this.state.displayList) {
            allItemsComponents.push(
                <View style={styles.itemRowWrapper}>
                    <DGText style={styles.itemNum}>{this.state.displayList[thisKey]}</DGText>
                    <DGText style={styles.itemText}>{Config.i18n("allSupplies")[thisKey]}</DGText>
                </View>
            );
        }

        let loadingPopup = null;
        if (this.state.isLoading == true) {
            loadingPopup = <LoadingPopup />
        }

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={Config.i18n("orderConfirmTitle")} left="back" />
                <View style={styles.mainBody}>
                    <DGText style={styles.orderNumber}>{Config.i18n("orderText") + '# ' + this.state.orderNum}</DGText>
                    <DGText style={styles.orderDate}>{new Date().toLocaleString('ko-KR')}</DGText>
                    <View style={styles.allItems}>
                        {allItemsComponents}
                    </View>
                </View>
                {loadingPopup}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    mainBody: {
        width: '100%',
        paddingTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'pink',
    },
    orderNumber: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 30,
    },
    orderDate: {
        fontSize: 16,
    },
    allItems: {
        width: 250,
        marginTop: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: Styles.colors.separatorGrey,
        borderRadius: 5,
    },
    itemRowWrapper: {
        flexDirection: 'row',
        marginVertical: 5,
    },
    itemNum: {
        width: 60,
        textAlign: 'right',
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
        marginRight: 10,
    },
    itemText: {
        fontSize: 18,
    }

})