import React from 'react';
import {
    View,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Dimensions,
    Alert,
} from 'react-native'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import DGTextInput from './common/DGTextInput';

import DGText from './common/DGText';
import DGButton from './common/DGButton';

export default class SuppliesReorder extends React.Component {
    static navigationOptions = { header: null, }

    constructor(props) {
        super(props);

        this.state = {
            forks: "0",
            spoons: "0",
            chopsticks: "0",
            foodContainers: "0",
            bags: "0",
            soupBowls: "0",
        }

        this.allInputKeys = Object.keys(Config.i18n("allSupplies"));
    }

    inputFilter = (val) => {
        if (val === '') { return '0'; }
        else {
            var replacedNumber = val.replace(/^0+|\.|\-|([A-Z]|[a-z])/g, '').trim();
            if (replacedNumber === '') return '0'
            else return replacedNumber;
        }
    }

    negativeFilter = (val) => {
        if (val > 4) return (parseInt(val) - 5).toString();
        else return '0'
    }

    positiveFilter = (val) => {
        return (parseInt(val) + 5).toString()
    }

    accessToSubmitFunction() {
        Config.log(3, "SuppliesReorder: accessToSubmitFunction.");

        let itemsToOrder = {};

        const stateKeys = Object.keys(this.state);
        for (let i = 0; i < stateKeys.length; i++) {
            if (this.state[stateKeys[i]] !== "0") {
                itemsToOrder[stateKeys[i]] = parseInt(this.state[stateKeys[i]]);  // Add the property and value to the itemsToOrder object.
            }
        }

        if (Object.keys(itemsToOrder).length > 0) {
            Config.log(5, "SuppliesReorder: accessToSubmitFunction: itemsToOrder:", itemsToOrder);
            Alert.alert(
                Config.i18n("alertSubmitOrderTitle"),
                Config.i18n("alertSubmitOrderText"),
                [
                    {
                        text: Config.i18n("alertCancel"),
                        onPress: () => console.log('Cancel Pressed'),
                        style: 'cancel'
                    }, {
                        text: Config.i18n("alertSubmit"),
                        onPress: () => {
                            this.props.navigation.navigate('SuppliesConfirmation', { objForSend: itemsToOrder })
                        }
                    },
                ]
                , {
                    cancelable: false
                }
            );
        }
        else {
            Alert.alert(Config.i18n("alertSubmitEmptyTitle"), Config.i18n("alertSubmitEmptyText"))
        }
    }

    renderList(name, stateName) {
        return (
            <View style={styles.supplyWrapper} key={stateName}>
                <View style={styles.supplyNameWrapper}>
                    <DGText style={styles.nameOfItem}>{name}</DGText>
                </View>
                <View style={styles.supplyInputsRow}>
                    <TouchableOpacity
                        style={styles.iconWrapper}
                        onPress={() => this.setState({ [stateName]: this.negativeFilter(this.state[stateName]) })}>
                        <DGText style={styles.iconFont}>-</DGText>
                    </TouchableOpacity>
                    <DGTextInput
                        keyboardType='numeric'
                        style={styles.numberInput}
                        styleWrapper={styles.numberInputWrapper}
                        value={this.state[stateName]}
                        onChangeText={(val) => this.setState({ [stateName]: this.inputFilter(val) })}
                        maxLength={11}
                    />
                    <TouchableOpacity
                        style={styles.iconWrapper}
                        onPress={() => this.setState({ [stateName]: this.positiveFilter(this.state[stateName]) })}>
                        <DGText style={styles.iconFont}>+</DGText>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }

    render() {
        Config.log(5, "SuppliesReorder: render: this.props:", this.props);
        const thisName = this.props.navigation.state.params.name;

        let allInputs = [];
        for (var i = 0; i < this.allInputKeys.length; i++) {
            const thisKey = this.allInputKeys[i];
            allInputs.push(this.renderList(Config.i18n("allSupplies")[thisKey], thisKey));
        }

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                {/* {this.renderList("Forks","forksVal")} */}
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={styles.mainBody}>
                        {allInputs}
                        <DGButton
                            text={Config.i18n("reorderSubmitButton")}
                            style={styles.submitButton}
                            onPress={() => { this.accessToSubmitFunction() }
                            }
                        />
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    supplyWrapper: {
        // flex: 1,
        width: '100%',
        // backgroundColor: 'green',
        // borderWidth: 1, borderColor: 'green',
    },
    supplyNameWrapper: {
        alignItems: 'center',
        // backgroundColor: 'green',
        // borderWidth: 1, borderColor: 'green',
    },
    nameOfItem: {
        color: Styles.colors.textBlue,
        fontSize: 16,
    },
    supplyInputsRow: {
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        // backgroundColor: 'yellow',
    },
    iconWrapper: {
        width: 30,
        height: 30,
        backgroundColor: Styles.colors.backgroundBlue,
        justifyContent: "center",
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Styles.colors.backgroundWhite,
        borderRadius: 5,
    },
    iconFont: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: 'white'
    },
    numberInputWrapper: {
        // marginBottom: 0,
        // paddingBottom: 0,
    },
    numberInput: {
        backgroundColor: Styles.colors.backgroundWhite,
        width: 100,
        height: 35,
        fontSize: 20,
        textAlign: 'center',
    },
    submitButton: {
        // marginTop: 20,
        // width: 300,
        // height: 40,
        // backgroundColor: "#f8981c",
        // justifyContent: "center",
        // alignItems: 'center',
        // borderColor: "black",
        // borderWidth: 1
    }
})