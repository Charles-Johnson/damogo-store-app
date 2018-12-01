import React from 'react';
import {
    View,
    KeyboardAvoidingView,
    Text,
    TextInput,
    Image,
    TouchableOpacity,
    Alert,
    TimePickerAndroid,
    Picker,
} from 'react-native'

import Config from './common/Config';
import Styles from './common/Styles';
import Header from './common/Header';


export default class SplashScreen extends React.Component {
    constructor() {
        super();

        this.state = {
            nameBackground: { backgroundColor: Styles.colors.lightGrey, },
            originalPriceBackground: { backgroundColor: Styles.colors.lightGrey, },
            salePriceBackground: { backgroundColor: Styles.colors.lightGrey, },
            discountBackground: { backgroundColor: Styles.colors.lightGrey, },
            // salePriceValue: "",
            // discountValue: "",
            startTime: "18:00",
            endTime: "24:00",
            unitValue: "grams",
        }

        this.name = "";
        this.original_price = "";
        this.sale_price = "";
        this.discount = "";
        this.pickup_time_start = "";
        this.pickup_time_end = "";
    }


    changeImage() {
        Config.log(3, "EditTemplate: changeImage.");
        // TODO: Upload image stuff.
    }


    // Change background color, depending on the status of the input.
    validateInputString(inStr, allowedRe, whichBack) {
        // Config.log(3, "EditTemplate: validateInputString: inStr", inStr);

        let newObj = {};  // What we use as state depends on what was passed in, so we're going to create the object dynamically.
        newObj[whichBack]
        if (inStr.length > 0) {
            if (inStr.match(allowedRe)) {
                // All things going peach if we got in here...

                // Check numeric fields. Not the best way to detect which input we're checking, but does the business.
                if (whichBack === 'salePriceBackground' || whichBack === 'originalPriceBackground' || whichBack === 'discountBackground') {
                    if (!isNaN(inStr)) {
                        newObj[whichBack] = { backgroundColor: Styles.colors.backgroundWhite, };  // All good. Change background.

                        // Then, do some automatic calculations.
                        const currOrig = parseInt(this.original_price);
                        if (whichBack === 'salePriceBackground') {
                            newObj['discountBackground'] = { backgroundColor: Styles.colors.backgroundWhite, };  // Also change background of discount field.
                            this.sale_price = parseInt(inStr);
                            this.discount = 0;
                            console.log("currOrig:", currOrig, "this.sale_price:", this.sale_price);
                            if (!isNaN(currOrig) && !isNaN(this.sale_price) && currOrig > 0) {
                                this.discount = Math.round((1 - (this.sale_price / currOrig)) * 100);  // Set the discount price.
                            }
                            // newObj.discountValue = this.discount;
                        }
                        else if (whichBack === 'discountBackground') {
                            newObj['salePriceBackground'] = { backgroundColor: Styles.colors.backgroundWhite, };  // Also change background of sale field.
                            this.discount = parseInt(inStr);
                            this.sale_price = 0;
                            if (!isNaN(currOrig) && !isNaN(this.discount) && currOrig > 0) {
                                this.sale_price = Math.round(currOrig * ((100 - this.discount) / 100));  // Set the discount price.
                            }
                            // newObj.saleValue = this.sale_price;
                        }
                    }
                    else newObj[whichBack] = { backgroundColor: Styles.colors.textInputInvalid, };  // Not a number!
                }
                else newObj[whichBack] = { backgroundColor: Styles.colors.backgroundWhite, };
            }
            else newObj[whichBack] = { backgroundColor: Styles.colors.textInputInvalid, };
        }
        else {
            newObj[whichBack] = { backgroundColor: Styles.colors.lightGrey, };

            // Allow the set value fields to return to blank, if they delete everything.
            if (whichBack === 'salePriceBackground' || whichBack === 'discountBackground') {
                this.sale_price = "";
                this.discount = "";
                if (whichBack === 'salePriceBackground')
                    newObj['discountBackground'] = { backgroundColor: Styles.colors.lightGrey, };  // Also change background of discount field.
                else
                    newObj['salePriceBackground'] = { backgroundColor: Styles.colors.lightGrey, };  // Also change background of sale field.
            }
        }

        Config.log(5, "EditTemplate: validateInputString: newObj:", newObj);
        if (Object.keys(newObj).length > 0) { this.setState(newObj); }  // Update state if we changed anything.
    }


    // TODO: Submit validation.
    // checkName(inInput) {
    //     if (!inStr.match(Config.allowedChars)) {
    //         this.setState({ nameBackground: { backgroundColor: Styles.colors.textInputInvalid, }, });  // In case nothing was entered before exiting.
    //         Alert.alert("Input is empty or illegal characters used. Please change.");
    //     }
    // }


    deletePressed() {
        Config.log(3, "EditTemplate: deletePressed.");
    }


    async timePressed(inTime) {
        Config.log(3, "EditTemplate: timePressed.");
        try {
            const timeArr = this.state[inTime].split(":");
            const { action, hour, minute } = await TimePickerAndroid.open({
                hour: parseInt(timeArr[0]),
                minute: parseInt(timeArr[1]),
                is24Hour: true, // Will display '2 PM'
            });
            if (action !== TimePickerAndroid.dismissedAction) {
                let newObj = {};  // Building the state object outside of setState to interpolate the inTime argument as a property of the object.
                newObj[inTime] = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
                this.setState(newObj);  // Set the new time.
            }
        } catch ({ code, message }) {
            Config.log(1, "EditTemplate: datePressed: Cannot open time picker:", message);
        }
    }


    render() {
        // Handle for cases of no item passed in.
        // let thisItem = { image_path: Config.images.defaultFoodPic, };
        let thisItem = {};
        if (Config.exists('item', this.props)) thisItem = this.props.item;

        // To make the KeyboardAvoidingView work, you need to remove flex from any child Views. Also, it will mess up the width of direct children, so move
        // any displaying Views into a parent non-displaying wrapper, or wrap the entire normal View with the KeyboardAvoidingView. It will also shorten the
        // height of the Component (without flex: 1), so instead, put it on the parent Component and give it the same backgroundColor to avoid seeing the
        // bottom margins.
        return (
            <KeyboardAvoidingView style={{ flex: 1, }} behavior="position">
                <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                    <Header style={styles.headerText}
                        left="back"
                        title={Config.exists('action', this.props) ? this.props.action + " Portion" : "New Portion"}
                        navigation={this.props.navigation}
                        right={{
                            icon: '\uf2ed',
                            onPress: this.deletePressed,
                        }}
                    />
                    <View style={[Styles.common.mainBody, styles.mainBody]}>
                        <TouchableOpacity style={styles.portionPicWrapper} onPress={this.changeImage}>
                            <Image style={styles.portionPic}
                                resizeMode='contain'
                                source={Config.exists('image_path', thisItem) ? thisItem.image_path : Config.images.noFoodPic} />
                            <View style={styles.portionPicEditWrapper}>
                                <Text style={styles.portionPicEdit}>{'\uf044'}</Text>
                            </View>
                        </TouchableOpacity>
                        <View style={[Styles.common.textInputWrapper, this.state.nameBackground]}>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputName]}
                                // label="Portion Name"
                                placeholder="Name"
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => this.validateInputString(inStr, Config.allowedChars, 'nameBackground')}
                                onEndEditing={(evt) => this.name = evt.nativeEvent.text}
                            // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                            />
                        </View>
                        <View style={[Styles.common.textInputWrapper, styles.inputPickerWrapper]}>
                            <Picker
                                selectedValue={this.state.unitValue}
                                style={styles.inputPicker}
                                onValueChange={(itemValue, itemIndex) => this.setState({ unitValue: itemValue, })}>
                                <Picker.Item label="Grams" value="grams" />
                                <Picker.Item label="Small" value="small" />
                                <Picker.Item label="Medium" value="medium" />
                                <Picker.Item label="Large" value="large" />
                                <Picker.Item label="Regular" value="regular" />
                                <Picker.Item label="mL" value="ml" />
                                <Picker.Item label="Piece(s)" value="pieces" />
                                <Picker.Item label="Cup(s)" value="cups" />
                                <Picker.Item label="Bottle(s)" value="bottles" />
                                <Picker.Item label="Pack(s)" value="packs" />
                                <Picker.Item label="Box(es)" value="boxes" />
                                <Picker.Item label="Set(s)" value="sets" />
                                <Picker.Item label="Portions(s)" value="portions" />
                                <Picker.Item label="Bunch(es)" value="bunches" />
                                <Picker.Item label="Cake(s)" value="cakes" />
                                <Picker.Item label="Orders(s)" value="orders" />
                                <Picker.Item label="Sandwich(es)" value="sandwiches" />
                                <Picker.Item label="Orders(s)" value="orders" />
                                <Picker.Item label="Custom" value="custom" />
                            </Picker>
                        </View>
                        <View style={[Styles.common.textInputWrapper, this.state.originalPriceBackground]}>
                            <Text style={styles.inputLeftMargin}>{Config.currencySymbol}</Text>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputPrice]}
                                // label="Portion Name"
                                placeholder="Original Price"
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                onChangeText={(inStr) => this.validateInputString(inStr, Config.allowedNums, 'originalPriceBackground')}
                                onEndEditing={(evt) => this.original_price = evt.nativeEvent.text}
                            />
                        </View>
                        <View style={styles.inputPriceWrapper}>
                            <View style={[Styles.common.textInputWrapper, this.state.salePriceBackground]}>
                                <Text style={styles.inputLeftMargin}>{Config.currencySymbol}</Text>
                                <TextInput
                                    style={[Styles.common.textInput, styles.inputPrice]}
                                    // label="Portion Name"
                                    placeholder="Sale Price"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    onChangeText={(inStr) => this.validateInputString(inStr, Config.allowedNums, 'salePriceBackground')}
                                    onEndEditing={(evt) => this.sale_price = evt.nativeEvent.text}
                                    value={"" + this.sale_price}
                                />
                            </View>
                            <View style={[Styles.common.textInputWrapper, this.state.discountBackground]}>
                                <TextInput
                                    style={[Styles.common.textInput, styles.inputPrice]}
                                    // label="Portion Name"
                                    placeholder="Discount"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    onChangeText={(inStr) => this.validateInputString(inStr, Config.allowedNums, 'discountBackground')}
                                    onEndEditing={(evt) => this.discount = evt.nativeEvent.text}
                                    value={"" + this.discount}
                                />
                                <Text style={styles.inputRightMargin}>%</Text>
                            </View>
                        </View>
                        <View style={styles.inputTimeTitleWrapper}>
                            <Text style={styles.inputTimeTitle}>Pickup Times</Text>
                        </View>
                        <View style={styles.inputTimeWrapper}>
                            <TouchableOpacity style={Styles.common.textInputWrapper} onPress={() => this.timePressed('startTime')}>
                                <Text style={[Styles.common.textInput, styles.inputTime]}>{this.state.startTime}</Text>
                            </TouchableOpacity>
                            <Text style={styles.inputTimeDivider}> - </Text>
                            <TouchableOpacity style={Styles.common.textInputWrapper} onPress={() => this.timePressed('endTime')}>
                                <Text style={[Styles.common.textInput, styles.inputTime]}>{this.state.endTime}</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={() => { }}>
                            <Text style={styles.submitButtonText}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        )
    }
}

const styles = {
    mainContainer: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    mainBody: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    headerText: {},
    portionPicWrapper: {
        marginTop: 20,
        marginBottom: 10,
        width: 150,
        height: 150,
        borderRadius: 5,
        borderWidth: 5, borderColor: Styles.colors.medBlue1,
        overflow: 'hidden',
        position: 'relative',
    },
    portionPic: {
        width: 150,
        height: 150,
        // borderRadius: 5,
        // borderWidth: 2, borderColor: Styles.colors.darkGrey,
    },
    portionPicEditWrapper: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        right: 0,
        bottom: 0,
        borderTopLeftRadius: 5,
        paddingTop: 10,
        paddingRight: 5,
        paddingBottom: 5,
        paddingLeft: 10,
        backgroundColor: Styles.colors.medBlue1,
    },
    portionPicEdit: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
    inputName: {
        width: 300,
    },
    inputPriceWrapper: {
        flexDirection: 'row',
    },
    inputPickerWrapper: {
        // borderWidth: 2, borderColor: 'green',
        // width: 300,
        height: 43,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    inputPicker: {
        width: 300,
    },
    inputPrice: {
        width: 125,
    },
    inputTimeWrapper: {
        flexDirection: 'row',
    },
    inputTime: {
        width: 125,
    },
    inputLeftMargin: {
        fontFamily: Styles.fonts.mainFontBoldItalic,
        marginLeft: 10,
    },
    inputRightMargin: {
        fontFamily: Styles.fonts.mainFontBoldItalic,
        marginRight: 10,
    },
    inputTimeTitleWrapper: {
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center',
        // borderWidth: 1, borderColor: 'red',
    },
    inputTimeTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
    },
    inputTimeWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputTimeDivider: {
        fontFamily: Styles.fonts.mainFontBoldItalic,
    },
    inputTime: {
        width: 100,
        textAlign: 'center',
        backgroundColor: Styles.colors.backgroundWhite,
    },
    submitButton: {
        marginTop: 15,
        width: 200,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.buttonBackground,
    },
    submitButtonText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.buttonTextColor,
    }
}