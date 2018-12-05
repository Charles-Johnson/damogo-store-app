import Config from '../common/Config';

import {
    Alert,
} from 'react-native';

class ApiConn {

    // Parameters are address (url endpoint without host), type ('GET' or 'POST'), and body (object) when type is 'POST'.
    // Returns a Promise from the JS fetch.
    fetchJson = function (address, type, bodyObj) {
        Config.log(3, "ApiService: fetchJson: address:", address);

        return new Promise((resolve, reject) => {
            fetch(
                Config.apiUrl + address,
                {
                    method: type,
                    headers: {
                        'Accept': 'application/json',
                        'Content-type': 'application/json',
                    },
                    body: JSON.stringify(bodyObj)
                }
            )
                .then((response) => {
                    Config.log(5, "ApiService: fetchJson: fetch: address:", address, "response:", response);
                    if (response.status === 200) {
                        response.text()
                            .then((bodyText) => {
                                Config.log(5, "ApiService: fetchJson: fetch: address:", address, "response: bodyText:", bodyText);
                                if (bodyText !== null && bodyText !== "") {
                                    try {
                                        let bodyObj = JSON.parse(bodyText);
                                        if (bodyObj.status === "OK") { resolve(bodyObj.result); }
                                        else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                                    }
                                    catch (err) {
                                        Config.log(1, "ApiService: fetchJson: fetch: JSON ERROR: address:", address, "bodyText:", bodyText, "err:", err);
                                        reject("Data Error: Bad format.");
                                    }
                                }
                                else reject("Data Error: Server has problems. No body!");
                            });
                    }
                    else {
                        Config.log(1, "ApiService: fetchJson: fetch: BAD RESPONSE: address:", address, "response:", response);
                        reject("Server Error: Bad response.");
                    }
                })
                .catch((err) => {
                    Config.log(1, "ApiService: fetchJson: fetch: CATCH: address:", address, "err:", err);
                    reject("Server Error: Unable to complete request.");
                })
        });
    };

    // Used on the HomeStoreUploads component to get a list of offers.
    // The filters params is an array containing any/all of the following:
    // S: Sold items
    // U: Unsold items
    // P: Picked-up items
    getListOfOffers = function (inDate, inFilters) {
        Config.log(3, "ApiConn: getListOfOffers: inDate:", inDate, "inFilters:", inFilters, "Config.sessionToken:", Config.sessionToken);
        const jsonObj = {
            route: 'get_offers',
            store_user_id: 0,
            store_id: 0,
            session_id: Config.sessionToken,
            idToken: 'vhqglsOEi6S0d3BrrFSzyaU97XO2',  // TODO: Replace with actual idToken!
            params: {
                offer_date: inDate.getFullYear() + "-" + (inDate.getMonth() + 1) + "-" + inDate.getDate(),
                filter: inFilters,
            }
        }

        if (Config.STUB_DATA) {
            Config.log(5, "ApiConn: getListOfOffers: STUB_DATA!");
            this._newOffersReceived(Config.testData.get_offers);
        }
        else {
            this.fetchJson('damogo_store/offer', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getListOfOffers: result:", result);
                    // if (result.length > 0) this._newOffersReceived(result);
                    // else Config.log(5, "ApiConn: getListOfOffers: No new results to add.");
                    this._newOffersReceived(result);  // Notify, regardlesss if empty, since some are waiting. (Spinners)
                })
                .catch((error) => {
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");

                    this._newOffersReceived();
                });
        }
    }

    _newOffersReceived = function (inUploads) {
        Config.log(3, "ApiConn: _newOffersReceived: inUploads:", inUploads);

        if (typeof inUploads === 'undefined' || inUploads === null) inUploads = [];  // Check that inUploads has a value.

        // First, empty out the existing lists.
        Config.allSold = [];
        Config.allUnsold = [];
        Config.allPickedup = [];

        // Then, fill in the various lists.
        for (let i = 0; i < inUploads.length; i++) {
            if (inUploads[i].offer_state === 'S') Config.allSold.push(inUploads[i]);
            else if (inUploads[i].offer_state === 'U') Config.allUnsold.push(inUploads[i]);
            else if (inUploads[i].offer_state === 'P') Config.allPickedup.push(inUploads[i]);
            else Config.log(1, "ApiConn: _newOffersReceived: UNKNOWN RESULT ITEM:", inUploads[i]);
        }

        Config.notifyOffersUpdatedListeners();  // Let everyone know there's new data!
    }


    // Used on the AllTemplates component to get a list of templates.
    getListOfTemplates = function (limit, offset) {
        Config.log(3, "ApiConn: getListOfTemplates: limit:", limit, "offset:", offset);
        const jsonObj = {
            route: 'get_products',
            store_user_id: 0,
            store_id: 0,
            session_id: Config.sessionToken,
            idToken: 'vhqglsOEi6S0d3BrrFSzyaU97XO2',  // TODO: Replace with actual idToken!
            params: {
                limit: limit,
                offset: offset,
            }
        }

        if (Config.STUB_DATA) {
            Config.log(5, "ApiConn: getListOfTemplates: STUB_DATA!");

            // this._newTemplatesReceived(Config.testData.get_templates, true);

            // Lazy-loading!
            let returnArr = [];
            for (var i = 0; i < limit && Config.testData.get_templates.length > (offset + i); i++) {  // Used var i to use after the loop.
                returnArr.push(Config.testData.get_templates[offset + i]);
            }

            this._newTemplatesReceived(returnArr, (offset === 0));
        }
        else {
            this.fetchJson('damogo_store/product', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getListOfTemplates: result:", result);
                    // if (result.length > 0) this._newTemplatesReceived(result, (offset === 0));
                    // else Config.log(5, "ApiConn: getListOfTemplates: No new results to add.");
                    this._newTemplatesReceived(result);  // Notify, regardlesss if empty, since some are waiting. (Spinners)
                })
                .catch((error) => {
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");

                    this._newTemplatesReceived(null, false);
                });
        }
    };

    _newTemplatesReceived = function (inTemplates, listShouldReset) {
        Config.log(3, "ApiConn: _newTemplatesReceived: inTemplates:", inTemplates);

        if (typeof inTemplates === 'undefined' || inTemplates === null) inTemplates = [];  // Check that inTemplates has a value.

        // First, empty out the existing lists.
        if (listShouldReset) {
            Config.allPortions = [];
            Config.allSingles = [];
        }

        // Then, fill in the various lists.
        for (let i = 0; i < inTemplates.length; i++) {
            if (inTemplates[i].product_type === 'P') Config.allPortions.push(inTemplates[i]);
            else if (inTemplates[i].product_type === 'S') Config.allSingles.push(inTemplates[i]);
            else Config.log(1, "ApiConn: _newTemplatesReceived: UNKNOWN PRODUCT TYPE:", inTemplates[i]);
        }

        Config.notifyTemplatesUpdatedListeners();  // Let everyone know there's new data!
    }


    getStoreProfile = function () {
        const jsonObj = {
            route: 'get_store_profile',
            store_user_id: 0,
            store_id: 0,
            session_id: Config.sessionToken,
            params: {
            }
        }

        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.get_storeProfile); });
        else
            return this.fetchJson('/damogo_store/profile', 'POST', jsonObj);
    };

    updateStoreProfile = function (owner_name, store_name, postal_address, phone_number, homepage, open_hours, open_days) {
        const jsonObj = {
            route: 'udpate_store_profile',
            store_user_id: 0,
            store_id: 0,
            session_id: Config.sessionToken,
            params: {
                owner_name,
                store_name,
                postal_address,
                phone_number,
                homepage,
                open_hours,
                open_days
            }
        }

        if (Config.STUB_DATA) {
            Config.testData.get_storeProfile = jsonObj.params;
            return new Promise((resolve, reject) => { resolve(Config.testData.get_storeProfile); });

        }
        else
            return this.fetchJson('/damogo_store/profile', 'POST', jsonObj);
    };
    getOrderHistory = function (order_date) {
        const jsonObj = {
            route: 'get_supply_list',
            store_user_id: 0,
            store_id: 0,
            session_id: Config.sessionToken,
            params: {
                order_date
            }
        }

        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.getOrderHistory); });
        else
            return this.fetchJson('/damogo_store/supply', 'POST', jsonObj);
    };
    loginRequest = function (idToken, device_id) {
        const jsonObj = {
            idToken: idToken,
            device_id: device_id,
        }
        console.log("ApiConn idToken on loginRequest: ", idToken)
        console.log("ApiConn device_id on loginRequest: ", device_id)
        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.loginTest); });
        else
            return this.fetchJson('/damogo_store/login', 'POST', jsonObj);
    }
}

export default new ApiConn();