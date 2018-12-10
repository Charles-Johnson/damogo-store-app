import {
    AsyncStorage,
    Alert,
} from 'react-native'

class Config {
    // Root name to differentiate from other stuff stored in Async.
    asyncKey = '@damogo-store:';  // Check to see if this is still required to avoid name clash.
    sessionToken = "";
    storeName = "";
    pickupStartTime = "";
    pickupEndTime = "";
    // alreadyLaunched = false;

    LOG_LEVEL = 5;
    // STUB_DATA = true;
    STUB_DATA = false;
    SHOW_ERROR_ALERTS = true;
    // SHOW_ERROR_ALERTS = false;

    // These will typically be the same value, since the we don't know if photos are taken landscpe or portrait.
    UPLOAD_IMAGE_MAX_HEIGHT = 1200;
    UPLOAD_IMAGE_MAX_WIDTH = 1200;
    UPLOAD_IMAGE_QUALITY = 0.8;  // From 0 to 1.

    // Make sure the input values only contains numbers, letters, and choice extras.
    allowedChars = /^[0-9a-zA-Z -\(\)\*\&\/\,\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]+$/g;
    allowedNums = /^[0-9]+$/g;
    currencySymbolPrefix = "";
    currencySymbolPostfix = "₩";
    pageSize = 10;

    // Drawer navigator object for easy opening of the drawer. Not pretty as a global, but does the business.
    // drawerNavigator = null;

    // Used by the ApiConn to point to the API server.
    // apiUrl = "http://damogoapi.wcoding.com:8880/";
    // apiUrl = "https://damogoapi.wcoding.com:8844/";
    apiUrl = "http://192.168.1.102/";
    // apiUrl = "http://10.0.0.115/";


    // Saving Navigation container to navigate in certain navigation
    // reason is, there are a lot of different stack navs and need to navigate within one that is
    // deeper and cannot be reached by calling this.props.navigate
    // navigatorContainer
    // setNavigatorContainer = (container) => {
    //     this.navigatorContainer = container;
    // }
    // navigate = (nameOfScreen, moreProps) => {
    //     this.navigatorContainer.navigate(nameOfScreen, moreProps);
    // }

    mainNavigation = null;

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


    // Just returns a date in the ISO (YYYY-MM-DD) format.
    formatISODate(inDate) {
        if (typeof inDate === "undefined") { inDate = new Date(); }
        const d = new Date(inDate);

        let month = '' + (d.getMonth() + 1);
        if (month.length < 2) month = '0' + month;

        let day = '' + d.getDate();
        if (day.length < 2) day = '0' + day;

        const year = d.getFullYear();

        return [year, month, day].join('-');
    }

    images = {
        generalSlideShow1: require('../../assets/images/Placeholder.png'),
        generalSlideShow2: require('../../assets/images/Placeholder.png'),
        genaralSlideShow3: require('../../assets/images/Placeholder.png'),
        placeholderPic: require('../../assets/images/Placeholder.png'),
        damogoLogo: require('../../assets/images/logo.png'),
        defaultFoodPicSmall: require('../../assets/images/uploads/default_sm.jpg'),
        defaultFoodPic: require('../../assets/images/uploads/default.jpg'),
        noFoodPic: require('../../assets/images/logogrey.png'),
        bowlIcon: require('../../assets/images/damogo_bowl_icon.png')
    };

    // Makes sure the Config is in sync with the Async Storage. This should be first thing called as app loads.
    initializeConfig = function () {
        this.log(3, "Config: initializeConfig.");

        return new Promise(async (resolve, reject) => {
            // async function () {
            // NOTE: LOGLEVEL hasn't been properly intialized when first starting up, so compare against hardcoded inital value.

            try {
                // Because I'm curious. Not needed in production.
                // await AsyncStorage.removeItem(this.asyncKey + "store_name");  // Removing random keys.
                const allKeys = await AsyncStorage.getAllKeys();
                this.log(5, "Config: initializeConfig: allKeys:", allKeys);

                // Using await, since it makes sense to block while loading this stuff.
                const results = await AsyncStorage.multiGet(
                    [
                        `${this.asyncKey}sessionToken`
                        , `${this.asyncKey}storeName`
                        , `${this.asyncKey}pickupStartTime`
                        , `${this.asyncKey}pickupEndTime`
                        // , `${this.asyncKey}alreadyLaunched`
                    ]
                );

                this.log(5, "Config: initializeConfig: results:", results);
                this.sessionToken = results[0][1];
                this.storeName = results[1][1];
                this.pickupStartTime = results[2][1];
                this.pickupEndTime = results[3][1];
                // this.alreadyLaunched = results[2][1] === "true";

                this.log(5, "Config: initializeConfig:",
                    "\n sessionToken: ", this.sessionToken,
                    "\n storeName: ", this.storeName,
                    // "\n alreadyLaunched: ", this.alreadyLaunched
                );

                resolve(this.sessionToken);
            } catch (e) {
                this.log(1, "Config: initializeConfig: CATCH: e:", e);
                reject();
            }
        });
    }

    // Promise that resolves with value of getItem(key)/this[key]
    checkStorage = function (key) {
        this.log(3, "Config: initializeConfig.");

        return new Promise((resolve, reject) => {
            // if (this[key] !== "" && this[key] !== null && this[key] !== undefined) {
            if (this.exists('key', this) && this[key] !== "") {  // If the key exists in Config already and has a value.
                this.log(5, "Config: checkStorage: found in Config.");
                resolve(this[key]);
            }
            else {
                this.log(5, "Config: checkStorage: not found in Config. Looking in AsyncStorage.");
                AsyncStorage.getItem(`${this.asyncKey}${key}`)
                    .then(response => {
                        this.log(5, "Config: checkStorage: getItem: then: response:", response);
                        this[key] = response;  // Add key to the Config.
                        resolve(response);  // Return a copy to the caller.
                    })
                    .catch((error) => {
                        this.log(1, "Config: checkStorage: getItem: CATCH: error:", error);
                        reject(error);
                    })
            }
        });
    }


    //Setting to AsyncStorage regardless of its existence
    setToStorage = function (keyToUpdate, valToUpdate) {
        this.log(3, "Config: setToStorage: keyToUpdate:", keyToUpdate, "valToUpdate:", valToUpdate);

        return new Promise((resolve, reject) => {
            AsyncStorage.setItem(`${this.asyncKey}${keyToUpdate}`, valToUpdate)
                .then(() => {
                    this[keyToUpdate] = valToUpdate;
                    this.log(5, "Config: setToStorage: setItem: then: SUCCESS.");
                    resolve();
                })
                .catch((error) => {
                    this.log(1, "Config: setToStorage: setItem: CATCH: error:", error);
                });
        });
    };

    // Considating all logging here to allow for custom handling of logging.
    // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
    log = function (inLevel, ...inMessage) {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };

    logOut = function () {
        this.log(3, "Config: logOut.");

        return new Promise((resolve, reject) => {
            // await AsyncStorage.removeItem(`${this.asyncKey}alreadyLaunched`);
            AsyncStorage.multiRemove([
                `${this.asyncKey}sessionToken`
                , `${this.asyncKey}storeName`
            ])
                .then(() => {
                    this.log(5, "Config: logOut: removeItem: then: SUCCESS.");
                    resolve();
                })
                .catch((error) => {
                    this.log(1, "Config: logOut: removeItem: CATCH: error:", error);
                });
        })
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