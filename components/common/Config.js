import { AsyncStorage } from 'react-native'

class Config {
    // Root name to differentiate from other stuff stored in Async.
    asyncKey = '@damogo-store:';  // Check to see if this is still required to avoid name clash.
    sessionToken = "";
    storeName = "";
    storeId = "";
    LOG_LEVEL = 5;
    // STUB_DATA = true;
    STUB_DATA = false;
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
    // drawerNavigator = null;

    // Used by the ApiConn to point to the API server.
    // apiUrl = "http://damogoapi.wcoding.com:8880/";
    // apiUrl = "https://damogoapi.wcoding.com:8844/";
    apiUrl = "http://192.168.1.102/";


    // Simple existence checking for a property inside an object, and the property is not null.
    exists(inProp, inObj) {
        // this.log(3, "Config: exists: inProp:", inProp, " inObj:", inObj);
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
        this.log(3, "Config: addOffersUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the offersListUpdated array.
        const idxListener = this.offersListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the offersListUpdated list.
        this.log(5, "Config: addOffersUpdatedListener: idxListener:", idxListener, " offersListUpdated:", this.offersListUpdated);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.offersListUpdated.push(newListener);
            return newLen - 1;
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


    images = {
        generalFirstLaunch1: require('../../assets/images/Placeholder.png'),
        generalFirstLaunch2: require('../../assets/images/Placeholder.png'),
        genaralFirstLaunch3: require('../../assets/images/Placeholder.png'),
        placeholderPic: require('../../assets/images/Placeholder.png'),
        damogoLogo: require('../../assets/images/logo.png'),
        defaultFoodPicSmall: require('../../assets/images/uploads/default_sm.jpg'),
        defaultFoodPic: require('../../assets/images/uploads/default.jpg'),
        noFoodPic: require('../../assets/images/logogrey.png'),
        bowlIcon: require('../../assets/images/damogo_bowl_icon.png')
    };

    // Makes sure the Config is in sync with the Async Storage. This should be first thing called as app loads.
    initializeConfig = async function () {
        // NOTE: LOGLEVEL hasn't been properly intialized when first starting up, so compare against hardcoded inital value.
        this.log(3, "Config: initializeConfig.");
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

            this.log(5, "Config: initializeConfig: results:", results);
            this.sessionToken = results[0][1];
            this.storeName = results[1][1];
            this.storeId = results[2][1];
            this.LOGLEVEL = results[3][1];

            // If the first time running, or the sessionToken is blank, send the user back to the login screen.
            // TODO: Also check the validity of the token and the expiration, against Google.
            // if (this.sessionToken === null || this.sessionToken === '') {
            //     this.log(5, "Config: initializeConfig: No sessionToken. Sending back to Login.");
            //     const resetAction = NavigationActions.reset({
            //         index: 0,
            //         actions: [NavigationActions.navigate({ routeName: 'Login' })]
            //     });
            //     this.props.navigation.dispatch(resetAction);
            // }
        } catch (e) {
            this.log(1, "Config: initializeConfig: CATCH: e:", e);
        }
    }

    // Check if the AsyncStorage has the same key and value
    // Returns true if exist
    // await because was returning undefined for the next step after the function
    checkStorage = async function (key, value) {
        // TODO: Promise or Async.
        await AsyncStorage.getItem(key)
            .then(response => {
                if (response !== null && response === value) { return true; }
                else { return false; }
            })
            .catch((error) => { this.log(1, "Config: checkStorage: getItem: error:", error); });
    };

    //Setting to AsyncStorage regardless of its existence
    setToStorage = function (keyToUpdate, valToUpdate) {
        this.log(3, "Config: setToStorage: setted to storage: ", keyToUpdate, valToUpdate);

        AsyncStorage.setItem(this.asyncKey + keyToUpdate, valToUpdate)
            .catch((error) => { this.log(1, "Config: setToStorage: setItem: error:", error); });

        // TODO: Most likely unnecessary.
        return true;
    };

    //Get the item from AsyncStorage by key
    getFromStorage = async function (key) {
        // TODO: Promise or Async.
        await AsyncStorage.getItem(key).then(value => {
            if (value !== null) {
                return { "key": key, "value": value }
            }
        })
    };

    // Considating all logging here to allow for custom handling of logging.
    // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
    log = function (inLevel, ...inMessage) {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };

    LogOut = function () {
        // TODO: Promise or Async

        // testing first launch functionality
        AsyncStorage.removeItem("alreadyLaunched");

        //removing from config and asyncstorage
        AsyncStorage.removeItem("session_token");
        this.results = null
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
        ],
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