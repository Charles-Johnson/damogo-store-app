import React from 'react';
import {
    StyleSheet,
    Modal,
    TouchableOpacity,
    View,
    Text,
    // TextInput,
    Alert,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
import DGTextInput from './DGTextInput';
import DGText from './DGText'

import DateTimePicker from 'react-native-modal-datetime-picker';

// Display component for choosing a number.
export default class NumberModal extends React.Component {

    state = {
        refreshToggle: true,
        sellByDatePicker : false,
        sellByDate : new Date()
    }

    numItems = "1";  // Starts at 1. Goes to... 99?
    inputBackground = { backgroundColor: Styles.colors.backgroundWhite, };
    item = null;

    componentDidMount() {
        Config.log(3, "NumberModal: componentDidMount.");
        if (Config.exists('item', this.props)) {
            Config.log(5, "NumberModal: componentDidMount: this.props.item:", this.props.item)
            this.item = this.props.item;
            if (Config.exists('offer_qty', this.props.item)) {
                this.numItems = "" + this.props.item.offer_qty;
            }
            if(Config.exists('showSellByDate', this.props) && this.props.showSellByDate===true){
                let newSellByDate = this.setHoursAsPickupEnd(new Date())
                this.item.sell_by_date = newSellByDate.toJSON();
                Config.log(5, "NumberModal: componentDidMount: this.props.item after:", this.props.item)

                this.setState({ refreshToggle: !this.state.refreshToggle, sellByDate : new Date(newSellByDate) });
            }
        }
    }

    setHoursAsPickupEnd(dateObj){
        // default pickup_end_time is 22:00
        let hour = 22;
        // parse hour from pickup_end_time in order to use it as a part of sell_by_date
        if (Config.exists('pickup_end_time', this.props.item)) {
            hour = this.item.pickup_end_time.split(':')[0];
        }
        return new Date(dateObj.setHours(hour, 0, 0));
    }

    incrementNum() {
        Config.log(3, "NumberModal: incrementNum.");
        let intNum = parseInt(this.numItems);
        if (!isNaN(intNum) && ++intNum < 100) {  // Preincrement, before testing < 100.
            this.numItems = "" + intNum;
            this.validateInputString(this.numItems);
        }
    }

    decrementNum() {
        Config.log(3, "NumberModal: decrementNum.");
        let intNum = parseInt(this.numItems);
        if (!isNaN(intNum) && --intNum >= 0) {  // Predecrement, before testing > 0.
            this.numItems = "" + intNum;
            this.validateInputString(this.numItems);
        }
    }

    validateInputString(inStr) {
        Config.log(3, "NumberModal: validateInputString: inStr:", inStr);
        if (inStr.length > 0) {
            if (inStr.match(Config.allowedNums)) {
                // All things going peachy if we got in here...
                if (!isNaN(inStr)) {
                    const intNum = parseInt(inStr);  // Turn into number for range check.
                    if (intNum >= 0 && intNum < 100) {
                        this.inputBackground = { backgroundColor: Styles.colors.backgroundWhite, };  // All good. Change background.
                        // this.numItems = "" + intNum;
                    }
                    else this.inputBackground = { backgroundColor: Styles.colors.textInputInvalid, };  // Out of range!
                }
                else this.inputBackground = { backgroundColor: Styles.colors.textInputInvalid, };  // Not a valid number!
            }
            else this.inputBackground = { backgroundColor: Styles.colors.textInputInvalid, };  // Illegal chars!
        }
        else this.inputBackground = { backgroundColor: Styles.colors.lightGrey, };  // Blank, again!

        this.setState({ refreshToggle: !this.state.refreshToggle, });
    }

    okButtonPressed() {
        Config.log(3, "NumberModal: okButtonPressed.");
        if (this.inputBackground.backgroundColor === Styles.colors.backgroundWhite) {  // Kind of a hokey check for validation...
            // this.item.offer_qty = parseInt(this.numItems);  // Update the number of items. EDIT: Updating should be done by caller.
            // Config.log(5, "NumberModal: okButtonPressed: this.numItems:", this.numItems);
            this.props.submit(this.item, parseInt(this.numItems));  // Send it back to the parent!
        }
        else {
            Alert.alert("Bad Input", "Please check the number and try again.");
        }
    }

    renderSellByDatePicker(){
        if(!Config.exists('showSellByDate', this.props) || (Config.exists('showSellByDate', this.props)) && this.props.showSellByDate===false){
            return null;
        }

        // copy state. Date.toJSON() mutates the original Date object.
        let newState = {...this.state};
        let sellByDate = newState.sellByDate
        let dateString = Config.i18nDate(sellByDate.getMonth(), sellByDate.getDate(), sellByDate.getFullYear(),true)
        return(
            <View style={styles.inputTimeWrapper}>
                <View style={styles.directionsTextWrapper}>
                    <Text style={styles.directionsText}>{Config.i18n('modalEditSellBy')}</Text>
                </View>
                <TouchableOpacity style={[Styles.common.textInputWrapper,styles.inputTimeButton]} onPress={() => { this.setState({ sellByDatePicker: true, }) }}>
                    <DGText style={[Styles.common.textInput, styles.inputSellByDate]}>
                        {dateString}
                    </DGText>
                </TouchableOpacity>
                <DateTimePicker
                    minimumDate={new Date()}
                    isVisible={this.state.sellByDatePicker}
                    onConfirm={(newDate) => {
                        newDate = this.setHoursAsPickupEnd(newDate);
                        this.item.sell_by_date = newDate.toJSON();
                        this.setState({
                            sellByDatePicker: false,
                            sellByDate : newDate
                        });
                    }}
                    onCancel={() => { this.setState({ sellByDatePicker: false, }); }}
                    mode={'date'}
                    is24Hour={false}
                    date={this.state.sellByDate}
                />
            </View>
        );
    }

    render() {
        Config.log(3, "NumberModal: render: this.numItems:", this.numItems);

        return (
            <Modal
                transparent={true}
                // visible={this.state.modalVisible}
                onRequestClose={this.props.close}
                visible={this.props.visible}
            >
                <View style={styles.modalOpacity}>
                    <View style={styles.modalView}>
                        <View style={styles.directionsTextWrapper}>
                            <Text style={styles.directionsText}>{this.props.text}</Text>
                        </View>
                        <View style={styles.numberAreaWrapper}>
                            <TouchableOpacity style={styles.adjustButton} onPress={() => this.decrementNum()}>
                                <Text style={styles.adjustButtonText}>-</Text>
                            </TouchableOpacity>
                            <DGTextInput
                                style={styles.adjustInput}
                                styleWrapper={[styles.adjustInputWrapper, this.inputBackground]}
                                underlineColorAndroid="transparent"
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => { this.numItems = inStr; this.validateInputString(inStr); }}
                                onEndEditing={(evt) => this.numItems = evt.nativeEvent.text}
                                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                                keyboardType="numeric"
                                value={"" + this.numItems}
                                maxLength={3}
                            />
                            <TouchableOpacity style={styles.adjustButton} onPress={() => this.incrementNum()}>
                                <Text style={styles.adjustButtonText}>+</Text>
                            </TouchableOpacity>
                        </View>
                        {this.renderSellByDatePicker()}
                        <View style={styles.submitArea}>
                            <TouchableOpacity style={[styles.submitButton, styles.cancelButton]} onPress={this.props.close}>
                                <Text style={[styles.submitButtonText, styles.cancelButtonText]}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.submitButton} onPress={() => this.okButtonPressed()}>
                                <Text style={styles.submitButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    }
}

const styles = StyleSheet.create({
    modalOpacity: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.modalBackground,
    },
    modalView: {
        width: 250,
        height: 'auto',
        backgroundColor: Styles.colors.backgroundWhite,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        padding: 30,
    },
    directionsTextWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    directionsText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
        textAlign: 'center',
    },
    numberAreaWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 30,
        // backgroundColor: 'green',
    },
    adjustButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundBlue,
        borderRadius: 5,
        borderWidth: 2, borderColor: Styles.colors.lightGrey,
    },
    adjustButtonText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 24,
        color: Styles.colors.textWhite,
        textAlign: 'center',
        textAlignVertical: 'center',
        includeFontPadding: false,
    },
    adjustInputWrapper: {
        height: 70,
        width: 70,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
        backgroundColor: Styles.colors.backgroundWhite,
        borderRadius: 5,
        borderWidth: 2, borderColor: Styles.colors.lightGrey,
    },
    adjustInput: {
        width: '100%',
        height: '100%',
        paddingTop: 10,
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 30,
        color: Styles.colors.textBlue,
        textAlign: 'center',
        textAlignVertical: 'center',
        includeFontPadding: false,
        // backgroundColor: 'yellow',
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
    inputTimeWrapper :{
        width : '100%'
    },
    inputTimeButton :{
        marginBottom : 20
    },
    inputSellByDate : {
        width : 300
    },
});