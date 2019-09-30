import {
    AsyncStorage,
    Alert,
} from 'react-native'

import codePush from "react-native-code-push"

import Lang from './Lang';

import BuildVersion from '../../build.json';

class Config {
    versionNum = "a.0.1.1";  // EDIT THIS VALUE IN batch.json!
    // Used by the ApiConn to point to the API server.
    // apiUrl = "http://damogoapi.wcoding.com:8880/";
    // apiUrl = "https://damogoapi.wcoding.com:8844/";
    // apiUrl = "http://192.168.1.101/";
    apiUrl = "http://10.0.0.115/";  // EDIT THIS VALUE IN batch.json!

    codePushVersion = "";

    customerServiceEmail = "cs@damogo.com";

    LOG_LEVEL = 5;  // EDIT THIS VALUE IN batch.json!
    // STUB_DATA = true;
    STUB_DATA = false;  // EDIT THIS VALUE IN batch.json!
    SHOW_ERROR_ALERTS = true;  // EDIT THIS VALUE IN batch.json!
    // SHOW_ERROR_ALERTS = false;

    // Used by react-native-image-picker. These will typically be the same value, since the we don't know if photos are taken landscpe or portrait.
    UPLOAD_IMAGE_MAX_HEIGHT = 1200;
    UPLOAD_IMAGE_MAX_WIDTH = 1200;
    UPLOAD_IMAGE_QUALITY = 0.8;  // From 0 to 1.

    // Used to validate inputs. Make sure the input values only contains numbers, letters, and choice extras.
    allowedChars = /^[0-9a-zA-Z \?\!\'\.\-\(\)\*\&\/\,\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]+$/g;
    allowedNums = /^[0-9]+$/g;

    pageSize = 10;

    // Navigator object for easy opening of the drawer. Not pretty as a global, but does the business.
    mainNavigation = null;

    // Default images.
    images = {
        carouselIcon1: require('../../assets/images/carousel1.png'),
        carouselIcon2: require('../../assets/images/carousel2.png'),
        carouselIcon3: require('../../assets/images/carousel3.png'),
        carouselIcon4: require('../../assets/images/carousel4.png'),
        damogoLogo: require('../../assets/images/logo.png'),
        defaultFoodPic: require('../../assets/images/default_sm.jpg'),
        noFoodPic: require('../../assets/images/logogreyblue.png'),
        bowlIcon: require('../../assets/images/damogo_bowl_icon.png'),
        closeAllIcon: require('../../assets/images/soldout-white.png'),
        tabBarMenuBlack: require('../../assets/images/forkknife-black.png'),
        tabBarMenuWhite: require('../../assets/images/forkknife-white.png'),
    };

    // Set by Login. Used by SplashScreen to verify session. The initialize function will also put these into the Config.
    allAsyncKeys = [
        "sessionToken",
        "storeName",
        "pickupStartTime",  // Used by EditTemplate as default values for new templates.
        "pickupEndTime",  // Used by EditTemplate as default values for new templates.
        "lang",
        "notification_enable",
    ];

    // Set by Login and SplashScreen, after reading from Profile API.
    // We're not writing these into Async so that we don't have to keep this data in sync with the API.
    // When the store user edits the profile, we don't have to write to API, then Config, and AsyncStorage.
    // Instead, we just write to the API, then navigate the app back to SplashScreen, which reloads these into Config.
    nonAsyncKeys = [
        "owner_name",
        "description",
        "postal_address",
        "lat",
        "long",
        "phone_num",
        "homepage",
        "open_hours",
        "open_days",
        "image_path",
    ];

    // Other data that's not part of the user data
    deviceToken = "";

    // =======================================================================
    // INIT AND LOGOUT
    // =======================================================================

    // Makes sure the Config is in sync with the Async Storage. This should be first thing called as app loads.
    initializeConfig = function () {
        this.log(3, "Config: initializeConfig.");

        // Get codepush version.
        codePush.getUpdateMetadata().then((metadata) => {
            if (metadata !== null) {
                this.codePushVersion = " (" + metadata.label + ")";
                // this.codePushVersion = " (" + metadata.appVersion + "." + metadata.label + ")";
                // this.setState({label: metadata.label, version: metadata.appVersion, description: metadata.description});
            }
        });

        // Read from build.json for build specific parameters.
        if (typeof BuildVersion !== "undefined" && BuildVersion !== null) {
            if (this.exists("version", BuildVersion)) {
                this.versionNum = `${BuildVersion.version.status}.${BuildVersion.version.major}.${BuildVersion.version.minor}.${BuildVersion.version.maintenance}`;
            }

            if (this.exists("debug", BuildVersion)) { this.LOG_LEVEL = parseInt(BuildVersion.debug); }

            if (this.exists("apiUrl", BuildVersion)) { this.apiUrl = BuildVersion.apiUrl; }

            if (this.exists("stub", BuildVersion)) { this.STUB_DATA = (BuildVersion.stub === "true"); }

            if (this.exists("errorAlerts", BuildVersion)) { this.SHOW_ERROR_ALERTS = (BuildVersion.errorAlerts === "true"); }
        }

        return new Promise(async (resolve, reject) => {
            // async function () {
            // NOTE: LOGLEVEL hasn't been properly intialized when first starting up, so compare against hardcoded inital value.

            try {
                // await AsyncStorage.removeItem("@damogo-store:sessionToken");  // Removing old keys.
                // await AsyncStorage.removeItem("@damogo-store:user_name");  // Removing old keys.
                // await AsyncStorage.removeItem("user_name");  // Removing old keys.
                // await AsyncStorage.removeItem("user_lang");  // Removing old keys.
                // await AsyncStorage.removeItem("name");  // Removing old keys.
                if (this.LOG_LEVEL >= 5) {
                    const allKeys = await AsyncStorage.getAllKeys();
                    this.log(5, "Config: initializeConfig: allKeys:", allKeys);
                }

                // Using await, since it makes sense to block while loading this stuff.
                const results = await AsyncStorage.multiGet(this.allAsyncKeys);

                this.log(5, "Config: initializeConfig: results:", results);
                for (let i = 0; i < this.allAsyncKeys.length; i++) {
                    this.log(5, "Config: initializeConfig: loading AsyncStorage key[" + this.allAsyncKeys[i] + "] value[" + results[i][1] + "]");
                    if (results[i][1] !== null) {
                        this[this.allAsyncKeys[i]] = results[i][1];
                    }
                    else {
                        this[this.allAsyncKeys[i]] = "";
                    }
                }

                resolve(this['sessionToken']);
            } catch (e) {
                this.log(1, "Config: initializeConfig: CATCH: e:", e);
                reject();
            }
        });
    }

    logout = function () {
        this.log(3, "Config: logout.");

        return new Promise((resolve, reject) => {
            AsyncStorage.multiRemove(this.allAsyncKeys)
                .then(() => {
                    this.log(5, "Config: logout: removeItem: then: SUCCESS.");
                    resolve();
                })
                .catch((error) => {
                    this.log(1, "Config: logout: removeItem: CATCH: error:", error);
                });
        })
    };


    // =======================================================================
    // LANG
    // =======================================================================

    // Gets strings for the language of the given key.
    i18n = function (inKey, inParams) {
        if (typeof this.lang === "undefined" || this.lang === "" || this.lang === "undefined") this.lang = "ko";  // Set a default language.

        if (this.exists(this.lang, Lang) && this.exists(inKey, Lang[this.lang])) {
            let currString = Lang[this.lang][inKey];

            if (typeof inParams !== "undefined" && Array.isArray(inParams)) {
                for (let i = 0; i < inParams.length; i++) {
                    currString = currString.replace("{{" + i + "}}", inParams[i]);
                }
            }

            return currString;
        }
        else {
            this.log(5, "Config.i18n: STRING KEY NOT FOUND: this.lang:", this.lang, " inKey:", inKey);
            return "";
        }
    }

    // Formats time in the regional preference.
    i18nTime = function (inString) {
        let returnStr = inString;

        if (typeof this.lang === "undefined" || this.lang === "") this.lang = "ko";  // Set a default language.

        if (inString !== null
            && inString !== ""
            && this.exists(this.lang, Lang)
            && this.exists("timeAM", Lang[this.lang])
            && this.exists("timePM", Lang[this.lang])
        ) {
            const timeArr = inString.split(":");
            let hours = parseInt(timeArr[0]);

            const marker = hours >= 12 ? this.i18n("timePM") : this.i18n("timeAM");  // Determine AM/PM
            hours = ((hours + 11) % 12) + 1;  // Convert into 12hr format, preserving noon at 12.

            // if (this.lang === "en") {
            //     returnStr = hours + ":" + timeArr[1] + " " + marker;
            // }
            // else if (this.lang === "ko") {
            //     returnStr = marker + " " + hours + ":" + timeArr[1];
            // }
            returnStr = this.i18n("timeFormat", [hours, timeArr[1], marker]);
        }
        else {
            this.log(5, "Config.i18n: TIME KEY NOT FOUND: this.lang:", this.lang);
        }

        return returnStr;
    }

    // Formats currency in the regional preference.  // Use Lang.currencyFormat(), instead.
    i18nDate = function (inMonth, inDay, inYear, useShortMonthName=false) {
        if (typeof this.lang === "undefined" || this.lang === "") this.lang = "ko";  // Set a default language.

        if (this.exists(this.lang, Lang) && this.exists("dateFormat", Lang[this.lang])) {
            // if (this.lang === "en") {

            // use shortened month names such as "Jan".
            if(this.lang === "en" && useShortMonthName===true){
                inMonth = this.i18n("shortMonthNames")[inMonth]
            }else{
                inMonth = this.i18n("monthNames")[inMonth];
            }
            // }
        }

        let returnStr = this.i18n("dateFormat", [inMonth, inDay, inYear]);

        return returnStr;
    }

    /**
     * Formats date and time
     * @param dateTimeString DateTime string in ISO 8601 format. ex) "2019-09-19T05:06:51.364Z"
     * @param useShortMonthName If true, use shorted month names such as "Jan", "Aug"
     */
    i18nDateTime = function(dateTimeString, useShortMonthName){
        const dateObj = new Date(dateTimeString.replace(' ','T')) // Make a Date object

        const month = dateObj.getMonth();
        const date = dateObj.getDate();
        const year = dateObj.getFullYear();
        const dateString = this.i18nDate(month, date, year, useShortMonthName);

        const hour = dateObj.getHours();
        const minute = dateObj.getMinutes();
        let timeString = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
        timeString = this.i18nTime(timeString)

        return timeString + ", " + dateString;
    }

    // Formats currency in the regional preference.  // Use Lang.currencyFormat(), instead.
    // i18nCurrency = function (inString) {
    //     let returnStr = inString;

    //     if (typeof this.lang === "undefined" || this.lang === "") this.lang = "ko";  // Set a default language.

    //     if (this.exists(this.lang, Lang) && this.exists("currencySymbol", Lang[this.lang])) {
    //         if (this.lang === "ko") {
    //             returnStr = parseInt(inString).toLocaleString() + Lang[this.lang].currencySymbol;
    //         }
    //     }
    //     else {
    //         this.log(5, "Config.i18n: CURRENCY KEY NOT FOUND: this.lang:", this.lang);
    //     }

    //     return returnStr;
    // }

    // Toggling between languages.
    toggleLanguage() {
        if (this.lang === "en") {
            return this.setToStorage("lang", "ko")
        }
        else {
            return this.setToStorage("lang", "en")
        }
    }

    // =======================================================================
    // CONFIG STATE
    // =======================================================================

    //Setting to AsyncStorage regardless of its existence
    setToStorage = function (keyToUpdate, valToUpdate) {
        this.log(3, "Config: setToStorage: keyToUpdate:", keyToUpdate, "valToUpdate:", valToUpdate);

        return new Promise((resolve, reject) => {
            if (typeof keyToUpdate === 'string') {
                AsyncStorage.setItem(keyToUpdate, "" + valToUpdate)
                    .then(() => {
                        this[keyToUpdate] = valToUpdate;
                        this.log(5, "Config: setToStorage: setItem: then: SUCCESS.");
                        resolve();
                    })
                    .catch((error) => {
                        this.log(1, "Config: setToStorage: setItem: CATCH: error:", error);
                        reject();
                    });
            }
            else {
                // Prep the data for the multiSet.
                let newArr = [];
                for (let i = 0; i < keyToUpdate.length; i++) {
                    // this.log(5, "Config: setToStorage: multiSet: then: keyToUpdate:", keyToUpdate[i], "valToUpdate:", valToUpdate[i]);
                    newArr.push([keyToUpdate[i], "" + valToUpdate[i]]);
                }
                AsyncStorage.multiSet(newArr)
                    .then(() => {
                        this.log(5, "Config: setToStorage: multiSet: then: SUCCESS.");
                        // Once Async is finished, then set the Config values.
                        for (let i = 0; i < keyToUpdate.length; i++) {
                            this[keyToUpdate[i]] = valToUpdate[i];
                        }
                        resolve();
                    })
                    .catch((error) => {
                        this.log(1, "Config: setToStorage: multiSet: CATCH: error:", error);
                        reject();
                    });
            }
        });
    };

    // Using the API supplied profile data, set the Config properties.
    setNonAsyncKeys(inProfile) {
        for (let i = 0; i < this.nonAsyncKeys.length; i++) {
            let thisProfileKey = this.nonAsyncKeys[i];

            if (inProfile[thisProfileKey] !== null && inProfile[thisProfileKey] !== "") {
                this[thisProfileKey] = inProfile[thisProfileKey];  // Write the profile data into Config.
            }
            else {
                this[thisProfileKey] = "";
            }
            this.log(5, "Config: setNonAsyncKeys: Config[" + thisProfileKey + "] set to [" + this[thisProfileKey] + "]");
        }
    }


    // =======================================================================
    // OFFERS
    // =======================================================================

    // Storage for all things coming in.
    allSold = [];
    allUnsold = [];
    allPickedup = [];

    // Components that want to know when new things come in. Should be populated with callbacks.
    offersListUpdated = [];

    // Convenience function to add to offersListUpdated. The newListeners should be handlers (functions!).
    addOffersUpdatedListener = function (newListener) {
        this.log(3, "Config: addOffersUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the offersListUpdated array.
        const idxListener = this.offersListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the offersListUpdated list.
        this.log(5, "Config: addOffersUpdatedListener: idxListener:", idxListener, " offersListUpdated:", this.offersListUpdated);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.offersListUpdated.push(newListener);
            return newLen - 1;  // Return the index of the new listener in the list.
        }
    };

    // Convenience function to remove from offersListUpdated. The newListeners should be handlers (functions!).
    removeOffersUpdatedListener = function (newListener) {
        this.log(3, "Config: removeOffersUpdatedListener: newListener:", newListener, " offersListUpdated.length:", this.offersListUpdated.length);
        // Toggle the existence of a listener within the offersListUpdated array.
        const idxListener = this.offersListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the offersListUpdated list.
        this.log(5, "Config: removeOffersUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.offersListUpdated.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeOffersUpdatedListener: END: offersListUpdated.length:", this.offersListUpdated.length);
    };

    // Convenience function to notify everyone on the offersListUpdated list.
    notifyOffersUpdatedListeners = function () {
        this.log(3, "Config: notifyOffersUpdatedListeners.");
        for (let i = 0; i < this.offersListUpdated.length; i++) {
            if (typeof this.offersListUpdated[i] === 'function') this.offersListUpdated[i]();
        }
    };


    // =======================================================================
    // TEMPLATES
    // =======================================================================

    // Storage for all things coming in.
    allPortions = [];
    allSingles = [];

    // Components that want to know when new things come in. Should be populated with callbacks.
    templatesListUpdated = [];

    // Convenience function to add to uploadsListUpdated. The newListeners should be handlers (functions!).
    addTemplatesUpdatedListener = function (newListener) {
        this.log(3, "Config: addTemplatesUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the templatesListUpdated array.
        const idxListener = this.templatesListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the templatesListUpdated list.
        this.log(5, "Config: addTemplatesUpdatedListener: idxListener:", idxListener, " templatesListUpdated:", this.templatesListUpdated);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.templatesListUpdated.push(newListener);
            return newLen - 1;  // Return the index of the new listener.
        }
    };

    // Convenience function to remove from templatesListUpdated. The newListeners should be handlers (functions!).
    removeTemplatesUpdatedListener = function (newListener) {
        this.log(3, "Config: removeTemplatesUpdatedListener: newListener:", newListener, " templatesListUpdated.length:", this.templatesListUpdated.length);
        // Toggle the existence of a listener within the templatesListUpdated array.
        const idxListener = this.templatesListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the templatesListUpdated list.
        this.log(5, "Config: removeTemplatesUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.templatesListUpdated.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeTemplatesUpdatedListener: END: templatesListUpdated.length:", this.templatesListUpdated.length);
    };

    // Convenience function to notify everyone on the templatesListUpdated list.
    notifyTemplatesUpdatedListeners = function (listShouldReset) {
        this.log(3, "Config: notifyTemplatesUpdatedListeners.");
        for (let i = 0; i < this.templatesListUpdated.length; i++) {
            if (typeof this.templatesListUpdated[i] === 'function') this.templatesListUpdated[i](listShouldReset);
        }
    };


    // =======================================================================
    // NEW SOLD OFFERS NUM
    // =======================================================================

    // Storage for all things coming in.
    numNewSold = 0;

    // Components that want to know when new things come in. Should be populated with callbacks.
    newSoldListUpdated = [];

    // Convenience function to add to newSoldListUpdated. The newListeners should be handlers (functions!).
    addNewSoldUpdatedListener = function (newListener) {
        this.log(3, "Config: addNewSoldUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the newSoldListUpdated array.
        const idxListener = this.newSoldListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the newSoldListUpdated list.
        this.log(5, "Config: addNewSoldUpdatedListener: idxListener:", idxListener, " newSoldListUpdated:", this.newSoldListUpdated);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.newSoldListUpdated.push(newListener);
            return newLen - 1;  // Return the index of the new listener in the list.
        }
    };

    // Convenience function to remove from newSoldListUpdated. The newListeners should be handlers (functions!).
    removeNewSoldUpdatedListener = function (newListener) {
        this.log(3, "Config: removeNewSoldUpdatedListener: newListener:", newListener, " newSoldListUpdated.length:", this.newSoldListUpdated.length);
        // Toggle the existence of a listener within the newSoldListUpdated array.
        const idxListener = this.newSoldListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the newSoldListUpdated list.
        this.log(5, "Config: removeNewSoldUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.newSoldListUpdated.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeNewSoldUpdatedListener: END: newSoldListUpdated.length:", this.newSoldListUpdated.length);
    };

    // Convenience function to notify everyone on the newSoldListUpdated list.
    notifyNewSoldUpdatedListeners = function () {
        this.log(3, "Config: notifyNewSoldUpdatedListeners.");
        for (let i = 0; i < this.newSoldListUpdated.length; i++) {
            if (typeof this.newSoldListUpdated[i] === 'function') this.newSoldListUpdated[i]();
        }
    };


    // =======================================================================
    // UTILITY
    // =======================================================================

    // Considating all logging here to allow for custom handling of logging.
    // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
    log = function (inLevel, ...inMessage) {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };

    // Simple existence checking for a property inside an object, and the property is not null.
    // If the second parameter is left out, Config object is assumed.
    exists(inProp, inObj) {
        // this.log(3, "Config: exists: inProp:", inProp, " inObj:", inObj);

        if (arguments.length === 1) inObj = this;  // Default the second parameter, if it is missing.

        if (typeof inObj !== 'undefined' && inObj !== null && inObj.hasOwnProperty(inProp) && typeof inObj[inProp] !== 'undefined' && inObj[inProp] !== null) {
            // Special check for strings -- make sure they have a non-blank value!
            if (typeof inObj[inProp] === 'string') {
                if (inObj[inProp] !== "") return true;
            }
            else return true;
        }

        // Any other case...
        return false;
    }

    // Just returns a date in the ISO (YYYY-MM-DD) format.
    getStandardDate(inDate) {
        if (typeof inDate === "undefined") { inDate = new Date(); }
        // const d = new Date(inDate);

        let month = '' + (inDate.getMonth() + 1);
        if (month.length < 2) month = '0' + month;

        let day = '' + inDate.getDate();
        if (day.length < 2) day = '0' + day;

        const year = inDate.getFullYear();

        return [year, month, day].join('-');
        // return inDate.getFullYear() + "-" + (inDate.getMonth() + 1) + "-" + inDate.getDate();
    }

    // Returns a date object with the time string specified.
    getDateWithTime(inTimeStr) {
        let newDate = new Date();

        if (typeof inTimeStr !== 'undefined' && inTimeStr !== null && inTimeStr !== "") {
            const timeArr = inTimeStr.split(":");
            const hour = parseInt(timeArr[0]);
            const minute = parseInt(timeArr[1]);

            newDate.setHours(hour);
            newDate.setMinutes(minute);
        }

        return newDate;
    }

    /**
     * @param {string} UTCTimeStr : "YYYY-MM-DD hh:mm:ss"
     * @description : convert UTC time to local time
     */
    convertUTCDateToLocalDate(UTCTimeStr) {
        // Datetime string from the server is in UTC but the app assumes it's local time
        // So you have to add time zone first and then format it into ISO8601.
        return new Date(UTCTimeStr.trim().replace(' ', 'T')+ "Z").toJSON()
    }

    /**
     * @param {string} dateString
     * @description : convert ISO8601 date to SQL format one
     */
    convertISO8601ToSQLDate(dateString){
        this.log(5, "Config: convertISO8601ToSQLDate: dateString",dateString)
        let dateObj = new Date(dateString);
        return dateObj.toISOString().slice(0, 19).replace('T', ' ').trim()
    }


    // =======================================================================
    // STUB DATA
    // =======================================================================

    // Dummy data for when STUB_DATA === true. This is used to bypass the API calls.
    testData = {
        get_offers: [
            {
                product_name: "Cheese Pizza",
                store_id: 0,
                offer_state: 'S',
                product_id: 1,
                offer_id: 1,
                offer_qty: 1,
            },
            {
                product_name: "Pepperoni Pizza",
                store_id: 0,
                offer_state: 'S',
                product_id: 1,
                offer_id: 1,
                offer_qty: 2,
            },
            {
                product_name: "Mushroom Pizza",
                store_id: 0,
                offer_state: 'U',
                product_id: 1,
                offer_id: 1,
                offer_qty: 3,
            },
            {
                product_name: "Calzone",
                store_id: 0,
                offer_state: 'U',
                product_id: 1,
                offer_id: 1,
                offer_qty: 4,
            },
            {
                product_name: "Cobb Salad",
                store_id: 0,
                offer_state: 'U',
                product_id: 1,
                offer_id: 1,
                offer_qty: 5,
            },
            {
                product_name: "Bread Sticks",
                store_id: 0,
                offer_state: 'P',
                product_id: 1,
                offer_id: 1,
                offer_qty: 6,
            },
        ],
        get_templates: [
            {
                product_id: 1,
                product_type: 'P',
                product_name: 'Kimbap',
                original_price: 5000,
                sale_price: 2500,
                discount: 50,
                unit: "1 roll",
                pickup_start_time: "18:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 2,
                product_type: 'S',
                product_name: 'Sandwhich',
                original_price: 10000,
                sale_price: 6000,
                discount: 40,
                unit: "1",
                pickup_start_time: "17:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 3,
                product_type: 'P',
                product_name: 'Sausage',
                original_price: 10000,
                sale_price: 4000,
                discount: 60,
                unit: "1 link",
                pickup_start_time: "18:00",
                pickup_end_time: "21:00",
                image_path: ""
            },
            {
                product_id: 4,
                product_type: 'S',
                product_name: 'Hot Dog',
                original_price: 5000,
                sale_price: 3000,
                discount: parseInt((3000 / 5000) * 100),
                unit: "1",
                pickup_start_time: "19:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 5,
                product_type: 'P',
                product_name: 'Chocolate',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1 kg",
                pickup_start_time: "20:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 6,
                product_type: 'P',
                product_name: 'Mandu',
                original_price: 4000,
                sale_price: 2000,
                discount: 50,
                unit: "5 mandus",
                pickup_start_time: "16:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 7,
                product_type: 'S',
                product_name: 'Hamburger',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1",
                pickup_start_time: "19:30",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 8,
                product_type: 'P',
                product_name: 'Pizza',
                original_price: 8000,
                sale_price: 4000,
                discount: 50,
                unit: "2 slices",
                pickup_start_time: "18:45",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 1,
                product_type: 'P',
                product_name: 'Bibimbop',
                original_price: 5000,
                sale_price: 2500,
                discount: 50,
                unit: "1 roll",
                pickup_start_time: "18:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 2,
                product_type: 'S',
                product_name: 'Taco',
                original_price: 10000,
                sale_price: 6000,
                discount: 40,
                unit: "1",
                pickup_start_time: "17:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 3,
                product_type: 'P',
                product_name: 'Dukbokki',
                original_price: 10000,
                sale_price: 4000,
                discount: 60,
                unit: "1 link",
                pickup_start_time: "18:00",
                pickup_end_time: "21:00",
                image_path: ""
            },
            {
                product_id: 4,
                product_type: 'S',
                product_name: 'Hododuk',
                original_price: 5000,
                sale_price: 3000,
                discount: parseInt((3000 / 5000) * 100),
                unit: "1",
                pickup_start_time: "19:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 5,
                product_type: 'P',
                product_name: 'Jokbal',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1 kg",
                pickup_start_time: "20:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 6,
                product_type: 'P',
                product_name: 'Donkasu',
                original_price: 4000,
                sale_price: 2000,
                discount: 50,
                unit: "5 mandus",
                pickup_start_time: "16:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 7,
                product_type: 'S',
                product_name: 'Dupbap',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1",
                pickup_start_time: "19:30",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 8,
                product_type: 'P',
                product_name: '닭갈비',
                original_price: 8000,
                sale_price: 4000,
                discount: 50,
                unit: "2 slices",
                pickup_start_time: "18:45",
                pickup_end_time: "22:00",
                image_path: ""
            },
        ],
        get_storeProfile:
        {
            owner_name: 'smbdy',
            store_name: 'GS',
            postal_address: 'Gangnam, Seoul',
            phone_number: '+821032137219',
            homepage: 'homepage.html',
            open_hours: 'eh 9 to 12',
            open_days: 'all days lel',
        },
        getOrderHistory: [{
            "supply_name": "Stronghold",
            "supply_product_id": 623,
            "supply_order_id": 7320,
            "quantity": 838,
            "created_time": "2018-01-24 11:26:47"
        }, {
            "supply_name": "Veribet",
            "supply_product_id": 695,
            "supply_order_id": 7926,
            "quantity": 813,
            "created_time": "2018-03-04 10:52:11"
        }, {
            "supply_name": "Domainer",
            "supply_product_id": 905,
            "supply_order_id": 8668,
            "quantity": 4,
            "created_time": "2017-12-30 06:27:41"
        }, {
            "supply_name": "Holdlamis",
            "supply_product_id": 561,
            "supply_order_id": 6335,
            "quantity": 469,
            "created_time": "2018-04-09 20:20:44"
        }, {
            "supply_name": "Domainer",
            "supply_product_id": 739,
            "supply_order_id": 9654,
            "quantity": 345,
            "created_time": "2018-11-07 06:41:46"
        }, {
            "supply_name": "Aerified",
            "supply_product_id": 151,
            "supply_order_id": 1637,
            "quantity": 151,
            "created_time": "2018-07-04 01:04:14"
        }, {
            "supply_name": "Namfix",
            "supply_product_id": 764,
            "supply_order_id": 3993,
            "quantity": 283,
            "created_time": "2018-04-25 06:36:56"
        }, {
            "supply_name": "Vagram",
            "supply_product_id": 64,
            "supply_order_id": 2148,
            "quantity": 492,
            "created_time": "2018-10-07 16:54:19"
        }, {
            "supply_name": "Toughjoyfax",
            "supply_product_id": 271,
            "supply_order_id": 8066,
            "quantity": 738,
            "created_time": "2018-03-03 04:31:35"
        }, {
            "supply_name": "Sonair",
            "supply_product_id": 333,
            "supply_order_id": 6228,
            "quantity": 233,
            "created_time": "2018-02-17 16:59:07"
        }, {
            "supply_name": "Treeflex",
            "supply_product_id": 203,
            "supply_order_id": 4500,
            "quantity": 229,
            "created_time": "2018-06-03 05:18:28"
        }, {
            "supply_name": "Rank",
            "supply_product_id": 721,
            "supply_order_id": 4440,
            "quantity": 928,
            "created_time": "2018-04-26 14:03:18"
        }, {
            "supply_name": "Bitchip",
            "supply_product_id": 446,
            "supply_order_id": 3307,
            "quantity": 771,
            "created_time": "2018-04-03 04:23:34"
        }, {
            "supply_name": "Toughjoyfax",
            "supply_product_id": 376,
            "supply_order_id": 1931,
            "quantity": 204,
            "created_time": "2018-01-08 21:51:59"
        }, {
            "supply_name": "Keylex",
            "supply_product_id": 270,
            "supply_order_id": 122,
            "quantity": 889,
            "created_time": "2018-10-31 16:54:09"
        }, {
            "supply_name": "Zoolab",
            "supply_product_id": 795,
            "supply_order_id": 1748,
            "quantity": 11,
            "created_time": "2018-10-09 08:05:25"
        }, {
            "supply_name": "Voyatouch",
            "supply_product_id": 557,
            "supply_order_id": 8224,
            "quantity": 964,
            "created_time": "2018-02-25 22:15:58"
        }, {
            "supply_name": "Namfix",
            "supply_product_id": 496,
            "supply_order_id": 4829,
            "quantity": 50,
            "created_time": "2018-08-25 21:51:34"
        }, {
            "supply_name": "Job",
            "supply_product_id": 27,
            "supply_order_id": 3332,
            "quantity": 534,
            "created_time": "2018-09-05 13:48:37"
        }, {
            "supply_name": "Biodex",
            "supply_product_id": 638,
            "supply_order_id": 1049,
            "quantity": 535,
            "created_time": "2018-08-29 15:42:49"
        }],
        loginTest: {
            status: "OK",
            message: "",
            result: {
                session_id: "1CBE5099-96CB-4833-9A80-0A5828F0FEFA"
            }
        }

    };
};

export default new Config();