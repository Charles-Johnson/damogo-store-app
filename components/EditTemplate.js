import React from 'react';
import {
    StyleSheet,
    View,
    KeyboardAvoidingView,
    Text,
    TextInput,
    Image,
    TouchableOpacity,
    Alert,
    TimePickerAndroid,
    Picker,
} from 'react-native';

import ImagePicker from 'react-native-image-picker';

import Config from './common/Config';
import Styles from './common/Styles';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';

import ApiConn from './services/ApiConn';

export default class EditTemplate extends React.Component {
    constructor() {
        // Config.log(3, "EditTemplate: constructor.");
        super();

        this.type = "";
        this.id = "";
        this.name = "";
        this.image_path = "";
        this.unit_value = "NONE";
        this.original_price = "";
        this.sale_price = "";
        this.discount = "";
        this.pickup_start_time = (Config.pickupStartTime !== "") ? Config.pickupStartTime : "18:00";
        this.pickup_end_time = (Config.pickupEndTime !== "") ? Config.pickupEndTime : "22:00";
        // this.unit_custom_val = "NONE";

        this.nameBackground = { backgroundColor: Styles.colors.lightGrey, }
        this.originalPriceBackground = { backgroundColor: Styles.colors.lightGrey, }
        this.salePriceBackground = { backgroundColor: Styles.colors.lightGrey, }
        this.discountBackground = { backgroundColor: Styles.colors.lightGrey, }
        this.unitCustomBackground = { backgroundColor: Styles.colors.backgroundWhite, }

        this.unitOptions = {
            orders: "Order(s)",
            grams: "Grams",
            small: "Small",
            medium: "Medium",
            large: "Large",
            regular: "Regular",
            ml: "mL",
            pieces: "Piece(s)",
            cups: "Cup(s)",
            bottles: "Bottle(s)",
            packs: "Pack(s)",
            boxes: "Box(es)",
            sets: "Set(s)",
            portions: "Portion(s)",
            bunches: "Bunch(es)",
            cake: "Cake(s)",
            sandwiches: "Sandwhich(es)",
            custom: "Custom",
        }

        this.unit_custom_text = React.createRef();

        this.state = {
            refreshing: false,  // For spinner while saving template.
            refreshToggle: true,
            imageUri: "",
        }
    }

    componentDidMount() {
        // If something was passed in, let's start processing for local use!
        // let thisItem = { image_path: Config.images.defaultFoodPic, };  // Stub.
        let thisItem = {};  // Handle for cases of no item passed in.
        if (Config.exists('navigation', this.props) && Config.exists('templateItem', this.props.navigation.state.params))  // Handle for when something is passed in.
            thisItem = this.props.navigation.state.params.templateItem;

        Config.log(5, "EditTemplate: componentDidMount: thisItem:", thisItem);
        if (Config.exists('product_type', thisItem)) this.type = thisItem.product_type;
        if (Config.exists('product_id', thisItem)) this.id = thisItem.product_id;
        if (Config.exists('product_name', thisItem)) {
            this.name = thisItem.product_name;
            if (this.name !== "") this.nameBackground = { backgroundColor: Styles.colors.backgroundWhite, };
        }
        if (Config.exists('image_path', thisItem)) this.image_path = thisItem.image_path;
        if (Config.exists('unit', thisItem)) this.unit_value = thisItem.unit;
        if (Config.exists('original_price', thisItem)) {
            this.original_price = thisItem.original_price;
            if (this.original_price !== "") this.originalPriceBackground = { backgroundColor: Styles.colors.backgroundWhite, };
        }
        if (Config.exists('sale_price', thisItem)) {
            this.sale_price = thisItem.sale_price;
            if (this.sale_price !== "") this.salePriceBackground = { backgroundColor: Styles.colors.backgroundWhite, };
        }
        if (Config.exists('discount', thisItem)) {
            this.discount = thisItem.discount;
            if (this.discount !== "") this.discountBackground = { backgroundColor: Styles.colors.backgroundWhite, };
        }
        if (Config.exists('pickup_start_time', thisItem)) this.pickup_start_time = thisItem.pickup_start_time;
        if (Config.exists('pickup_end_time', thisItem)) this.pickup_end_time = thisItem.pickup_end_time;

        this.setState({ refreshToggle: !this.state.refreshToggle, });  // Force refresh after setting all the values.
    }

    // When the user clicks on the image to change it.
    changeImage() {
        Config.log(3, "EditTemplate: changeImage.");

        // this.props.navigation.navigate("CameraPic", { uriPicHandler: (inUri) => this.uriPicHandler(inUri), });  // Go take a picture!

        const options = {
            title: 'Select Image',
            // customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
            storageOptions: { skipBackup: true, path: 'damogo', },
            maxWidth: Config.UPLOAD_IMAGE_MAX_WIDTH,
            maxHeight: Config.UPLOAD_IMAGE_MAX_HEIGHT,
            quality: Config.UPLOAD_IMAGE_QUALITY,
            noData: true,
        };

        ImagePicker.showImagePicker(options, (response) => {
            // ImagePicker.launchImageLibrary(options, (response) => {
            Config.log(3, "EditTemplate: changeImage: showImagePicker: response:", response);

            if (response.didCancel) {
                Config.log(3, "EditTemplate: changeImage: showImagePicker: cancelled.");
            }
            else if (response.error) {
                Config.log(3, "EditTemplate: changeImage: showImagePicker: Error: ", response.error);
            }
            else {
                // All went well -- the user chose or took a pic
                // const source = { uri: response.uri };

                // You can also display the image using data:
                // const source = { uri: 'data:image/jpeg;base64,' + response.data };
                ApiConn.sendPic(response)
                    .then((results) => {
                        Config.log(5, "EditTemplate: changeImage: SUCCESS. New image URL: ", results[0]);

                        this.setState({
                            refreshing: false,
                            imageUri: results[0],
                        });

                        // this.props.navigation.goBack();  // Go back to the template list!
                        // ApiConn.getListOfTemplates();  // Force new list of templates!
                    })
                    .catch((error) => {
                        // this.setState({ refreshing: false, });
                        Config.log(1, "EditTemplate: changeImage: ERROR:", error);
                    });
            }
        });
    }

    // Callback from the CameraPic.
    uriPicHandler(inUri) {
        Config.log(3, "EditTemplate: uriPicHandler: inUri:", inUri);

        this.setState({ imageUri: inUri, });
        //TODO: Send via API!
    }

    // Change background color, depending on the status of the input.
    validateInputString(inStr, allowedRe, whichBack) {
        // Config.log(3, "EditTemplate: validateInputString: inStr", inStr);

        if (inStr.length > 0) {
            if (inStr.match(allowedRe)) {
                // All things going peachy if we got in here...
                // Check numeric fields. Not the best way to detect which input we're checking, but does the business.
                if (whichBack === 'salePriceBackground' || whichBack === 'originalPriceBackground' || whichBack === 'discountBackground') {
                    if (!isNaN(inStr)) {
                        this[whichBack] = { backgroundColor: Styles.colors.backgroundWhite, };  // All good. Change background.

                        // Then, do some automatic calculations.
                        const currOrig = parseInt(this.original_price);
                        if (whichBack === 'salePriceBackground') {
                            this.discountBackground = { backgroundColor: Styles.colors.backgroundWhite, };  // Also change background of discount field.
                            this.sale_price = parseInt(inStr);
                            this.discount = 0;
                            console.log("currOrig:", currOrig, "this.sale_price:", this.sale_price);
                            if (!isNaN(currOrig) && !isNaN(this.sale_price) && currOrig > 0) {
                                this.discount = "" + Math.round((1 - (this.sale_price / currOrig)) * 100);  // Set the discount price.
                            }
                            // this.discountValue = this.discount;
                        }
                        else if (whichBack === 'discountBackground') {
                            this.salePriceBackground = { backgroundColor: Styles.colors.backgroundWhite, };  // Also change background of sale field.
                            this.discount = parseInt(inStr);
                            this.sale_price = 0;
                            if (!isNaN(currOrig) && !isNaN(this.discount) && currOrig > 0) {
                                this.sale_price = "" + Math.round(currOrig * ((100 - this.discount) / 100));  // Set the sale price.
                            }
                            // this.saleValue = this.sale_price;
                        }
                        else if (whichBack === 'originalPriceBackground') {
                            if (this.discount !== "" && this.sale_price !== "") {
                                // this.discount = parseInt(inStr);
                                this.sale_price = 0;
                                if (!isNaN(currOrig) && !isNaN(this.discount) && currOrig > 0) {
                                    this.sale_price = "" + Math.round(currOrig * ((100 - this.discount) / 100));  // Set the sale price.
                                }
                            }
                        }
                    }
                    else this[whichBack] = { backgroundColor: Styles.colors.textInputInvalid, };  // Not a number!
                }
                else this[whichBack] = { backgroundColor: Styles.colors.backgroundWhite, };
            }
            else this[whichBack] = { backgroundColor: Styles.colors.textInputInvalid, };
        }
        else {
            this[whichBack] = { backgroundColor: Styles.colors.lightGrey, };

            // Allow the set value fields to return to blank, if they delete everything.
            if (whichBack === 'salePriceBackground' || whichBack === 'discountBackground') {
                this.sale_price = "";
                this.discount = "";
                if (whichBack === 'salePriceBackground')
                    this.discountBackground = { backgroundColor: Styles.colors.lightGrey, };  // Also change background of discount field.
                else
                    this.salePriceBackground = { backgroundColor: Styles.colors.lightGrey, };  // Also change background of sale field.
            }
        }

        Config.log(5, "EditTemplate: validateInputString: this:", this);
        // if (Object.keys(this).length > 0) { this.setState(this); }  // Update state if we changed anything.
        this.setState({ refreshToggle: !this.state.refreshToggle, });
    }

    deletePressed() {
        Config.log(3, "EditTemplate: deletePressed.");

        Alert.alert("Delete Template", "Are you sure you want to delete this template?",
            [
                { text: 'Cancel', onPress: () => { Config.log(5, "EditTemplate: deletePressed: Cancelled.") }, style: 'cancel' },
                {
                    text: 'DELETE', onPress: () => {
                        Config.log(5, "EditTemplate: deletePressed: Delete selected.");

                        this.setState({ refreshing: true, });
                        ApiConn.deleteTemplate(this.id)
                            .then(() => {
                                Config.log(5, "EditTemplate: deletePressed: SUCCESS.");

                                this.setState({ refreshing: false, });

                                this.props.navigation.goBack();  // Go back to the template list!
                                ApiConn.getListOfTemplates();  // Force new list of templates!
                            })
                            .catch((error) => {
                                this.setState({ refreshing: false, });
                                Config.log(1, "EditTemplate: deletePressed: ERROR:", error);
                            });
                    }
                },
            ]);
        // TODO: Tie in delete with API.
    }

    async saveTemplate() {
        Config.log(3, "EditTemplate: saveTemplate.");

        if (Config.pickupStartTime === null || Config.pickupStartTime === "" || Config.pickupEndTime === null || Config.pickupEndTime === "") {  // Anytime the pickup times is null, write it into Config/AsyncStorage. (eg. first time)
            try {
                await this.promptNewPickupTimes();
            }
            catch (err) {
                Config.log(5, "EditTemplate: saveTemplate: ERROR: ", err);
            }
        }

        // Validation -- using hokey and fragile background colors, but does the business for now.
        if (
            this.nameBackground.backgroundColor !== Styles.colors.backgroundWhite
            // || this.unitCustomBackground.backgroundColor !== Styles.colors.backgroundWhite
            || this.originalPriceBackground.backgroundColor !== Styles.colors.backgroundWhite
            || this.salePriceBackground.backgroundColor !== Styles.colors.backgroundWhite
            || this.discountBackground.backgroundColor !== Styles.colors.backgroundWhite
        ) {
            Config.log(5, "EditTemplate: saveTemplate: Bad inputs.");
            Alert.alert("Please check inputs.", "Please check your inputs and try again.");
        }
        else {
            let tempObj = {
                product_id: this.id,
                product_name: this.name,
                product_type: this.type,
                // product_unit: (this.unit_value === "custom") ? this.unit_custom_val : this.unit_value,
                product_unit: (this.unit_value !== "NONE" && this.unit_value !== "") ? this.unit_value : Object.keys(this.unitOptions)[0],  // If never assigned a value, just take the first one in the list.
                original_price: this.original_price,
                sale_price: this.sale_price,
                discount: this.discount,
                pickup_start_time: this.pickup_start_time,
                pickup_end_time: this.pickup_end_time,
                image_path: this.state.imageUri,
            }

            this.setState({ refreshing: true, });

            Config.log(5, "EditTemplate: saveTemplate: saveTemplate: tempObj:", tempObj);
            ApiConn.saveTemplate(tempObj)
                .then(() => {
                    // TODO: Add picture!

                    Config.log(5, "EditTemplate: saveTemplate: SUCCESS.");

                    this.setState({ refreshing: false, });

                    this.props.navigation.goBack();  // Go back to the template list!
                    ApiConn.getListOfTemplates();  // Force new list of templates!
                })
                .catch((error) => {
                    this.setState({ refreshing: false, });
                    Config.log(1, "EditTemplate: saveTemplate: ERROR:", error);
                });
        }

        // Alert.alert("Add Offer", "Are you sure you want to add an offer?");
        // TODO: Tie in add/edit with API.
    }

    promptNewPickupTimes() {
        Config.log(3, "EditTemplate: promptNewPickupTimes.");
        return new Promise((resolve, reject) => {
            Alert.alert("Pickup Times", "Looks like this is the first time you've entered pickup times. Would you like to save these times and use them as default values in future templates?",
                [
                    {
                        text: 'Cancel', onPress: () => {
                            Config.log(5, "EditTemplate: saveTemplate: save pickup times: Cancelled.");
                            resolve();
                        }
                        , style: 'cancel'
                    },
                    {
                        text: 'SUBMIT', onPress: () => {
                            Config.log(5, "EditTemplate: promptNewPickupTimes: save pickup times: pickup_start_time:", this.pickup_start_time, "pickup_end_time:", this.pickup_end_time);

                            Config.setToStorage("pickupStartTime", this.pickup_start_time)  // Write to Config/Async one at a time...
                                .then(() => {
                                    Config.setToStorage("pickupEndTime", this.pickup_end_time)
                                        .then(() => { resolve(); })
                                        .catch((error) => {
                                            Config.log(5, "EditTemplate: promptNewPickupTimes: save pickup times: saving pickupEndTime: ERROR:", error);
                                            reject(error);
                                        });
                                })
                                .catch((error) => {
                                    Config.log(5, "EditTemplate: promptNewPickupTimes: save pickup times: saving pickupStartTime: ERROR:", error);
                                    reject(error);
                                });
                        }
                    },
                ]);
        });
    }

    async timePressed(inTime) {
        Config.log(3, "EditTemplate: timePressed.");
        try {
            const timeArr = this[inTime].split(":");
            const { action, hour, minute } = await TimePickerAndroid.open({
                hour: parseInt(timeArr[0]),
                minute: parseInt(timeArr[1]),
                is24Hour: true, // Will display '2 PM'
            });
            if (action !== TimePickerAndroid.dismissedAction) {
                this[inTime] = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
                this.setState({ refreshToggle: !this.state.refreshToggle, });  // Force refresh to show new time.
            }
        } catch ({ code, message }) {
            Config.log(1, "EditTemplate: datePressed: Cannot open time picker:", message);
        }
    }

    renderPickerItems() {
        Config.log(3, "EditTemplate: renderPickerItems. this.unitOptions:", this.unitOptions);
        if (this.unit_value === "NONE" || (this.unit_value !== "custom" && this.unitOptions.hasOwnProperty(this.unit_value))) {
            let allUnits = [];
            for (thisKey in this.unitOptions) { allUnits.push(<Picker.Item label={this.unitOptions[thisKey]} value={thisKey} key={thisKey} />) }

            return (
                <Picker
                    selectedValue={this.unit_value}
                    style={styles.inputPicker}
                    onValueChange={(itemValue, itemIndex) => {
                        this.unit_value = itemValue;
                        this.setState({ refreshToggle: !this.state.refreshToggle, });
                    }}>
                    {allUnits}
                </Picker>
            );
        }
        else {
            let openedByPicker = false;  // To control the autoFocus of this textinput.
            if (this.unit_value === "custom") openedByPicker = true;

            if (this.unit_value === "NONE" || this.unit_value === "custom") this.unit_value = "";  // Reset, for when choosing 'custom' or typing in 'custom'.

            return (
                // <View style={[Styles.common.textInputWrapper, this.unitCustomBackground]}>
                <TextInput
                    ref={this.unit_custom_text}
                    style={[Styles.common.textInput, styles.inputName]}
                    // label="Portion Name"
                    placeholder="Please enter custom unit."
                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                    underlineColorAndroid="transparent"
                    // onChangeText={(inStr) => { this.unit_value = inStr; this.validateInputString(inStr, Config.allowedChars, 'unitCustomBackground'); }}
                    onChangeText={(inStr) => { this.unit_value = inStr; this.setState({ refreshToggle: !this.state.refreshToggle, }); }}
                    onEndEditing={(evt) => { this.unit_value = evt.nativeEvent.text; if (this.unit_value === "") this.unit_value = "NONE"; this.setState({ refreshToggle: !this.state.refreshToggle, }); }}
                    // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                    value={this.unit_value}
                    autoFocus={openedByPicker}
                />
                // </View>
            );
        }
        // return null;
    }

    render() {
        Config.log(3, "EditTemplate: render: this:", this);

        let unitComponent = null;
        if (this.type === 'P') {
            unitComponent = (
                <View style={[Styles.common.textInputWrapper, styles.inputPickerWrapper, , this.unitCustomBackground]}>
                    {this.renderPickerItems()}
                </View>
            )
        }

        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        let templatePic = Config.images.noFoodPic;
        if (this.state.imageUri !== "") templatePic = { uri: Config.apiUrl + this.state.imageUri };
        else if (Config.image_path !== null && Config.image_path !== "") templatePic = { uri: Config.apiUrl + Config.image_path };

        // To make the KeyboardAvoidingView work, you need to remove flex from any child Views. Also, it will mess up the width of direct children, so move
        // any displaying Views into a parent non-displaying wrapper, or wrap the entire normal View with the KeyboardAvoidingView. It will also shorten the
        // height of the Component (without flex: 1), so instead, put it on the parent Component and give it the same backgroundColor to avoid seeing the
        // bottom margins.
        return (
            <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }} behavior="position">
                <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                    <Header style={styles.headerText}
                        left="back"
                        title={((this.name === "") ? "New " : "Edit ") + ((this.type === 'P') ? "Portion" : "Item")}
                        right={{
                            icon: '\uf2ed',
                            onPress: () => this.deletePressed(),
                        }}
                    />
                    <View style={[Styles.common.mainBody, styles.mainBody]}>
                        <TouchableOpacity style={styles.portionPicWrapper} onPress={() => this.changeImage()}>
                            <Image style={styles.portionPic}
                                resizeMode='cover'
                                // resizeMode='contain'
                                // source={(this.image_path !== "") ? this.image_path : Config.images.noFoodPic} />
                                source={templatePic} />
                            <View style={styles.portionPicEditWrapper}>
                                <Text style={styles.portionPicEdit}>{'\uf044'}</Text>
                            </View>
                        </TouchableOpacity>
                        <View style={[Styles.common.textInputWrapper, this.nameBackground]}>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputName]}
                                // label="Portion Name"
                                placeholder="Name"
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => { this.name = inStr; this.validateInputString(inStr, Config.allowedChars, 'nameBackground'); }}
                                onEndEditing={(evt) => this.name = evt.nativeEvent.text}
                                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                                value={this.name}
                            />
                        </View>
                        {unitComponent}
                        <View style={[Styles.common.textInputWrapper, this.originalPriceBackground]}>
                            <Text style={styles.inputLeftMargin}>{Config.currencySymbolPrefix}</Text>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputPrice]}
                                // label="Portion Name"
                                placeholder="Original Price"
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                onChangeText={(inStr) => { this.original_price = inStr; this.validateInputString(inStr, Config.allowedNums, 'originalPriceBackground'); }}
                                onEndEditing={(evt) => this.original_price = evt.nativeEvent.text}
                                keyboardType="numeric"
                                value={"" + this.original_price}
                            />
                            <Text style={styles.inputRightMargin}>{Config.currencySymbolPostfix}</Text>
                        </View>
                        <View style={styles.inputPriceWrapper}>
                            <View style={[Styles.common.textInputWrapper, this.salePriceBackground]}>
                                <Text style={styles.inputLeftMargin}>{Config.currencySymbolPrefix}</Text>
                                <TextInput
                                    style={[Styles.common.textInput, styles.inputPrice]}
                                    // label="Portion Name"
                                    placeholder="Sale Price"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    onChangeText={(inStr) => { this.sale_price = inStr; this.validateInputString(inStr, Config.allowedNums, 'salePriceBackground'); }}
                                    onEndEditing={(evt) => this.sale_price = evt.nativeEvent.text}
                                    keyboardType="numeric"
                                    value={"" + this.sale_price}
                                />
                                <Text style={styles.inputRightMargin}>{Config.currencySymbolPostfix}</Text>
                            </View>
                            <View style={[Styles.common.textInputWrapper, this.discountBackground]}>
                                <TextInput
                                    style={[Styles.common.textInput, styles.inputPrice]}
                                    // label="Portion Name"
                                    placeholder="Discount"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    onChangeText={(inStr) => { this.discount = inStr; this.validateInputString(inStr, Config.allowedNums, 'discountBackground'); }}
                                    onEndEditing={(evt) => this.discount = evt.nativeEvent.text}
                                    keyboardType="numeric"
                                    value={"" + this.discount}
                                />
                                <Text style={styles.inputRightMargin}>%</Text>
                            </View>
                        </View>
                        <View style={styles.inputTimeTitleWrapper}>
                            <Text style={styles.inputTimeTitle}>Pickup Times</Text>
                        </View>
                        <View style={styles.inputTimeWrapper}>
                            <TouchableOpacity style={Styles.common.textInputWrapper} onPress={() => this.timePressed('pickup_start_time')}>
                                <Text style={[Styles.common.textInput, styles.inputTime]}>{this.pickup_start_time}</Text>
                            </TouchableOpacity>
                            <Text style={styles.inputTimeDivider}> - </Text>
                            <TouchableOpacity style={Styles.common.textInputWrapper} onPress={() => this.timePressed('pickup_end_time')}>
                                <Text style={[Styles.common.textInput, styles.inputTime]}>{this.pickup_end_time}</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={() => this.saveTemplate()}>
                            <Text style={styles.submitButtonText}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                {loadingIcon}
            </KeyboardAvoidingView>
        )
    }
}

const styles = StyleSheet.create({
    mainContainer: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    mainBody: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    headerText: {},
    portionPicWrapper: {
        marginTop: 20,
        marginBottom: 10,
        width: 150,
        height: 150,
        borderRadius: 5,
        borderWidth: 3, borderColor: Styles.colors.medBlue1,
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
        paddingTop: 8,
        paddingRight: 5,
        paddingBottom: 7,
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
});