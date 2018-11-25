import Config from '../common/Config';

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
                        response.json()
                            .then((body) => {
                                if (body !== null) {
                                    if (body.status === "OK") resolve(body.result);
                                    else reject("Data Error: Server has problems.");
                                }
                            })
                            .catch((err) => {
                                Config.log(1, "ApiService: fetchJson: fetch: JSON ERROR: address:", address, "response:", response, "err:", err);
                                reject("Data Error: Bad format.");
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
    // The filtes params is an array containing any/all of the following:
    // S: Sold items
    // U: Unsold items
    // P: Picked-up items
    //
    // Returns a Promise.
    getListOfUploads = function (inDate, inFilters) {
        Config.log(3, "ApiConn: getListOfUploads: inDate:", inDate, "inFilters:", inFilters);
        const jsonObj = {
            route: 'get_offer',
            store_user_id: 0,
            store_id: 0,
            session_token: Config.sessionToken,
            params: {
                offer_date: inDate.getFullYear() + "-" + (inDate.getMonth() + 1) + "-" + inDate.getDate(),
                filter: inFilters,
            }
        }

        if (Config.STUB_DATA) {
            Config.log(5, "ApiConn: getListOfUploads: STUB_DATA!");
            this._newUploadsReceived(Config.testData.get_offer);
        }
        else {
            this.fetchJson('/damogo-store/offer', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getListOfUploads: result:", result);
                    this._newUploadsReceived(result);
                })
                .catch((error) => {
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", JSON.stringify(error));
                    else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
                });
        }
    }

    _newUploadsReceived = function (inUploads) {
        Config.log(3, "ApiConn: newUploadsReceived: inUploads:", inUploads);

        // First, empty out the existing lists.
        Config.allSold = [];
        Config.allUnsold = [];
        Config.allPickedup = [];

        // Then, fill in the various lists.
        for (let i = 0; i < inUploads.length; i++) {
            if (inUploads[i].offer_state === 'S') Config.allSold.push(inUploads[i]);
            else if (inUploads[i].offer_state === 'U') Config.allUnsold.push(inUploads[i]);
            else if (inUploads[i].offer_state === 'P') Config.allPickedup.push(inUploads[i]);
            else Config.log(1, "ApiConn: newUploadsReceived: UNKNOWN RESULT ITEM:", inUploads[i]);
        }

        Config.notifyListUpdatedListeners();  // Let everyone know there's new data!
    }
}

export default new ApiConn();