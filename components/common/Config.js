import { AsyncStorage } from 'react-native'

class Config {
    // Root name to differentiate from other stuff stored in Async.
    asyncKey = '@damogo-store:';
    sessionToken = "";
    storeName = "";
    storeId = "";
    LOG_LEVEL = 5;
    STUB_DATA = true;
    STUB_DATA = false;
    SHOW_ERROR_ALERTS = true;

    // Drawer navigator object for easy opening of the drawer. Not pretty as a global, but does the business.
    drawerNavigator = null;

    // Used by the ApiConn to point to the API server.
    apiUrl = "http://damogoapi.wcoding.com:8880/";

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
    uploadsListUpdated = [];

    // Convenience function to add to uploadsListUpdated. The newListeners should be handlers (functions!).
    addListUpdatedListener = function (newListener) {
        this.log(3, "Config: addListUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the uploadsListUpdated array.
        const idxListener = this.uploadsListUpdated.indexOf(newListener);  // Check to see if the newListener is already in the uploadsListUpdated list.
        this.log(5, "Config: addListUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.uploadsListUpdated.splice(idxListener, 1); }  // If it exists, remove it.
        else { this.uploadsListUpdated.push(newListener); }  // Else, add it.
    };

    // Convenience function to notify everyone on the uploadsListUpdated list.
    notifyListUpdatedListeners = function () {
        this.log(3, "Config: notifyListUpdatedListeners.");
        for (let i = 0; i < this.uploadsListUpdated.length; i++) {
            if (typeof this.uploadsListUpdated[i] === 'function') this.uploadsListUpdated[i]();
        }
    };


    images = {
        generalFirstLaunch1: require('../../assets/images/Placeholder.png'),
        generalFirstLaunch2: require('../../assets/images/Placeholder.png'),
        genaralFirstLaunch3: require('../../assets/images/Placeholder.png'),
        damogoLogo: require('../../assets/images/logo.png')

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
            if (this.sessionToken === '') {
                this.log(5, "Config: initializeConfig: No sessionToken. Sending back to Login.");
                const resetAction = NavigationActions.reset({
                    index: 0,
                    actions: [NavigationActions.navigate({ routeName: 'Login' })]
                });
                this.props.navigation.dispatch(resetAction);
            }
        } catch (e) {
            this.log(1, "Config: initializeConfig: CATCH: e:", e);
        }
    }

    updateStorage = function (keyToUpdate, valueToUpdate, resetItemFlag = false) {
        if (resetItemFlag == true) {
            AsyncStorage.setItem(keyToUpdate, valueToUpdate);
        }
        else {
            AsyncStorage.getItem(keyToUpdate).then(value => {
                if (value === null) {
                    AsyncStorage.setItem(keyToUpdate, valueToUpdate);
                    return 'created'
                }
                else {
                    return [keyToUpdate, value]
                }
            });
        }

    };

    checkStorage = function (keyToCheck, valueToCheck = null) {
        AsyncStorage.getItem(keyToCheck).then(value => {
            if (value === valueToCheck) {

            }
        })
    };

    // Considating all logging here to allow for custom handling of logging.
    // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
    log = function (inLevel, ...inMessage) {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };


    temproraryLogOut = function () {
        AsyncStorage.removeItem("alreadyLaunched");
        AsyncStorage.removeItem("LoggedIn");
    };
    TempUsers = { 'Lkispl': 'Qwe123', 'Qweasd': 'Qwe123' };
    temproraryLogInCheck = function () {
        AsyncStorage.getItem("LoggedIn").then(value => {
            if (value === null) {
                return 'NotLogged'
            }
            else {
                return "Logged"
            }
        })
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
            AsyncStorage.setItem("session_token", this.GUID());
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
            console.error(error);
        }

    };


    // Dummy data for when STUB_DATA === true. This is used to bypass the API calls.
    testData = {
        get_offer: [
            {
                product_name: "Cheese Pizza",
                store_id: 0,
                offer_state: 'S',
                product_id: 1,
                offer_id: 1,
                num_offers: 1,
            },
            {
                product_name: "Pepperoni Pizza",
                store_id: 0,
                offer_state: 'S',
                product_id: 1,
                offer_id: 1,
                num_offers: 2,
            },
            {
                product_name: "Mushroom Pizza",
                store_id: 0,
                offer_state: 'U',
                product_id: 1,
                offer_id: 1,
                num_offers: 3,
            },
            {
                product_name: "Calzone",
                store_id: 0,
                offer_state: 'U',
                product_id: 1,
                offer_id: 1,
                num_offers: 4,
            },
            {
                product_name: "Cobb Salad",
                store_id: 0,
                offer_state: 'U',
                product_id: 1,
                offer_id: 1,
                num_offers: 5,
            },
            {
                product_name: "Bread Sticks",
                store_id: 0,
                offer_state: 'P',
                product_id: 1,
                offer_id: 1,
                num_offers: 6,
            },
        ],
        get_templates: [
            {
                key: 'Kimbap',
                status: 'Sold But Not picked up'
            },
            {
                key: 'Sandwich',
                status: 'Sold & Picked Up'
            },
            {
                key: 'Sausage',
                status: 'Sold & Picked Up'
            },
            {
                key: 'HotDog',
                status: 'unsold'
            },
            {
                key: 'Chocolate',
                status: 'unsold'
            },
            {
                key: 'Mandu',
                status: 'unsold'
            },
            {
                key: 'Hamburger',
                status: 'unsold'
            },
            {
                key: 'Pizza',
                status: 'unsold'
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