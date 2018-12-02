import { AsyncStorage } from 'react-native'

class Config {
    // Root name to differentiate from other stuff stored in Async.
    asyncKey = '@damogo-store:';
    sessionToken = "";
    storeName = "";
    storeId = "";
    LOG_LEVEL = 5;
    STUB_DATA = true;
    // STUB_DATA = false;
    SHOW_ERROR_ALERTS = true;
    // SHOW_ERROR_ALERTS = false;

    RESIZED_HEIGHT = 400;
    RESIZED_WIDTH = 300;

    // Make sure the input values only contains numbers, letters, and choice extras.
    allowedChars = /^[0-9a-zA-Z -\(\)\*\&\/\,\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]+$/g;
    allowedNums = /^[0-9]+$/g;
    currencySymbol = "₩";
    pageSize = 10;

    // Drawer navigator object for easy opening of the drawer. Not pretty as a global, but does the business.
    drawerNavigator = null;

    // Used by the ApiConn to point to the API server.
    // apiUrl = "http://damogoapi.wcoding.com:8880/";
    apiUrl = "https://damogoapi.wcoding.com:8844/";


    // Simple existence checking for a property inside an object, and the property is not null.
    exists(inProp, inObj) {
        // Config.log(3, "Config: exists: inProp:", inProp, " inObj:", inObj);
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


    // =======================================================================
    // OFFERS
    // =======================================================================

    // Used to translate item state codes into Strings
    itemStates = {
        S: "Sold",
        U: "Unsold",
        P: "Picked Up",
    };

    // Storage for all things coming in.
    allSold = [];
    allUnsold = [];
    allPickedup = [];

    // Components that want to know when new things come in. Should be populated with callbacks.
    offersListUpdated = [];

    // Convenience function to add to offersListUpdated. The newListeners should be handlers (functions!).
    addOffersUpdatedListener = function (newListener) {
        Config.log(3, "Config: addOffersUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the offersListUpdated array.
        const idxListener = this.offersListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the offersListUpdated list.
        Config.log(5, "Config: addOffersUpdatedListener: idxListener:", idxListener, " offersListUpdated:", this.offersListUpdated);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.offersListUpdated.push(newListener);
            return newLen - 1;
        }
    };

    // Convenience function to remove from offersListUpdated. The newListeners should be handlers (functions!).
    removeOffersUpdatedListener = function (newListener) {
        Config.log(3, "Config: removeOffersUpdatedListener: newListener:", newListener, " offersListUpdated.length:", this.offersListUpdated.length);
        // Toggle the existence of a listener within the offersListUpdated array.
        const idxListener = this.offersListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the offersListUpdated list.
        Config.log(5, "Config: removeOffersUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.offersListUpdated.splice(idxListener, 1); }  // If it doesn't exist, add it.
        Config.log(5, "Config: removeOffersUpdatedListener: END: offersListUpdated.length:", this.offersListUpdated.length);
    };

    // Convenience function to notify everyone on the offersListUpdated list.
    notifyOffersUpdatedListeners = function () {
        Config.log(3, "Config: notifyOffersUpdatedListeners.");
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
        Config.log(3, "Config: addTemplatesUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the templatesListUpdated array.
        const idxListener = this.templatesListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the templatesListUpdated list.
        Config.log(5, "Config: addTemplatesUpdatedListener: idxListener:", idxListener, " templatesListUpdated:", this.templatesListUpdated);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.templatesListUpdated.push(newListener);
            return newLen - 1;  // Return the index of the new listener.
        }
    };

    // Convenience function to remove from templatesListUpdated. The newListeners should be handlers (functions!).
    removeTemplatesUpdatedListener = function (newListener) {
        Config.log(3, "Config: removeTemplatesUpdatedListener: newListener:", newListener, " templatesListUpdated.length:", this.templatesListUpdated.length);
        // Toggle the existence of a listener within the templatesListUpdated array.
        const idxListener = this.templatesListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the templatesListUpdated list.
        Config.log(5, "Config: removeTemplatesUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.templatesListUpdated.splice(idxListener, 1); }  // If it doesn't exist, add it.
        Config.log(5, "Config: removeTemplatesUpdatedListener: END: templatesListUpdated.length:", this.templatesListUpdated.length);
    };

    // Convenience function to notify everyone on the templatesListUpdated list.
    notifyTemplatesUpdatedListeners = function (listShouldReset) {
        Config.log(3, "Config: notifyTemplatesUpdatedListeners.");
        for (let i = 0; i < this.templatesListUpdated.length; i++) {
            if (typeof this.templatesListUpdated[i] === 'function') this.templatesListUpdated[i](listShouldReset);
        }
    };


    images = {
        generalFirstLaunch1: require('../../assets/images/Placeholder.png'),
        generalFirstLaunch2: require('../../assets/images/Placeholder.png'),
        genaralFirstLaunch3: require('../../assets/images/Placeholder.png'),
        placeholderPic: require('../../assets/images/Placeholder.png'),
        damogoLogo: require('../../assets/images/logo.png'),
        defaultFoodPicSmall: require('../../assets/images/uploads/default_sm.jpg'),
        defaultFoodPic: require('../../assets/images/uploads/default.jpg'),
        noFoodPic: require('../../assets/images/logogrey.png'),
    };

    // Makes sure the Config is in sync with the Async Storage. This should be first thing called as app loads.
    initializeConfig = async function () {
        // NOTE: LOGLEVEL hasn't been properly intialized when first starting up, so compare against hardcoded inital value.
        Config.log(3, "Config: initializeConfig.");
        try {
            // Using await, since it makes sense to block while loading this stuff.
            const results = await AsyncStorage.multiGet(
                [
                    `${this.asyncKey}sessionToken`
                    , `${this.asyncKey}storeName`
                    , `${this.asyncKey}storeId`
                    , `${this.asyncKey}LOGLEVEL`
                ]
            );

            Config.log(5, "Config: initializeConfig: results:", results);
            this.sessionToken = results[0][1];
            this.storeName = results[1][1];
            this.storeId = results[2][1];
            this.LOGLEVEL = results[3][1];

            // If the first time running, or the sessionToken is blank, send the user back to the login screen.
            // TODO: Also check the validity of the token and the expiration, against Google.
            if (this.sessionToken === '') {
                Config.log(5, "Config: initializeConfig: No sessionToken. Sending back to Login.");
                const resetAction = NavigationActions.reset({
                    index: 0,
                    actions: [NavigationActions.navigate({ routeName: 'Login' })]
                });
                this.props.navigation.dispatch(resetAction);
            }
        } catch (e) {
            Config.log(1, "Config: initializeConfig: CATCH: e:", e);
        }
    }

    updateStorage = function (keyToUpdate, valueToUpdate, resetItemFlag = false) {
        if (typeof valueToUpdate === 'boolean') valueToUpdate = (valueToUpdate) ? "true" : "false";  // Do explicit casting for boolean->string.

        if (resetItemFlag == true) {
            AsyncStorage.setItem(keyToUpdate, valueToUpdate)
                .catch((error) => { console.log(1, "Config: updateStorage: setItem: error:", error); });
        }
        else {
            AsyncStorage.getItem(keyToUpdate)
                .then(value => {
                    if (value === null) {
                        AsyncStorage.setItem(keyToUpdate, valueToUpdate)
                            // .catch((error) => { Config.log(1, "Config: updateStorage: setItem: keyToUpdate: error:", error); });
                            .catch((error) => { console.log(1, "Config: updateStorage: setItem: keyToUpdate: error:", error); });
                        return 'created'
                    }
                    else {
                        return [keyToUpdate, value]
                    }
                })
                .catch((error) => { console.log(1, "Config: updateStorage: getItem: error:", error); });
        }

    };

    checkStorage = function (keyToCheck, valueToCheck = null) {
        AsyncStorage.getItem(keyToCheck)
            .then(value => {
                if (value === valueToCheck) {

                }
            })
            .catch((error) => { console.log(1, "Config: checkStorage: getItem: error:", error); });
    };

    // Considating all logging here to allow for custom handling of logging.
    // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
    log = function (inLevel, ...inMessage) {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };


    temproraryLogOut = function () {
        AsyncStorage.removeItem("alreadyLaunched")
            .catch((error) => { console.log(1, "Config: temproraryLogOut: removeItem: alreadyLaunched: error:", error); });
        AsyncStorage.removeItem("LoggedIn")
            .catch((error) => { console.log(1, "Config: temproraryLogOut: removeItem: LoggedIn: error:", error); });
    };
    TempUsers = { 'Lkispl': 'Qwe123', 'Qweasd': 'Qwe123' };
    temproraryLogInCheck = function () {
        AsyncStorage.getItem("LoggedIn")
            .then(value => {
                if (value === null) {
                    return 'NotLogged'
                }
                else {
                    return "Logged"
                }
            })
            .catch((error) => { console.log(1, "Config: temproraryLogOut: getItem: LoggedIn: error:", error); });
    };


    signIn = function (login_user_id, password) {
        // try {
        //     const response = await fetch('/damogo_store/login', {
        //         method:'POST',
        //         headers:{
        //             Accept: 'application/json',
        //             'Content-Type': 'application/json',
        //         },
        //         body: JSON.stringify({
        //             route:'login',
        //             // store_user_id:1,
        //             // store_id:1,
        //             // session_token:'1wc1',
        //             params:{
        //                 login_user_id:login_user_id,
        //                 password:password
        //             }

        //         })
        //     });
        //     const responseJson = await response.json();
        //     AsyncStorage.setItem("session_token",responseJson.session_token);
        //     return true
        // }
        // catch (error) {
        //     console.error(error);
        // }
        if (login_user_id in this.TempUsers && this.TempUsers[login_user_id] === password) {
            AsyncStorage.setItem("session_token", this.GUID())
                .catch((error) => { console.log(1, "Config: signIn: setItem: session_token: error:", error); });
            return true
        }
        else {
            return "ERROR"
        }
    };
    GUID = function () {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1);
        }
        return s4() + s4() + '-' + s4() + '-' + s4() + '-' + s4() + '-' + s4() + s4() + s4();
    };
    signedIn = async function () {
        try {
            //   await AsyncStorage.getItem("session_token").then(value => {
            //     if(value === null){
            //          return false
            //     }
            //     else{
            //          return true
            //     }})
            const value = await AsyncStorage.getItem("session_token");
            if (value === null) {
                return false
            }
            else {
                return true
            }
        }
        catch (error) {
            console.log(1, "Config: signedIn: CATCH: error:", error);
        }

    };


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
        getOrderHistory: [
            {
                supply_name: 'container',
                supply_product_id: 10,
                supply_order_id: 1234213,
                quantity: 100,
                created_time: "2014-02-02 05:23:11"
            },
            {
                supply_name: 'bags',
                supply_product_id: 22,
                supply_order_id: 67538,
                quantity: 500,
                created_time: "2014-08-24 14:42:12"
            },
            {
                supply_name: 'container',
                supply_product_id: 10,
                supply_order_id: 6458654,
                quantity: 300,
                created_time: "2012-12-12 20:12:44"
            },
            {
                supply_name: 'Damogo',
                supply_product_id: 241,
                supply_order_id: 76857645,
                quantity: 150,
                created_time: "2012-12-12 20:12:44"
            },
        ]

    };
};

export default new Config();