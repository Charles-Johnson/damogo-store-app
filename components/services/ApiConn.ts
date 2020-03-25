import {Alert} from 'react-native'

import Config from '../common/Config'
import Notifications from './Notifications'

type Upload = {offer_state: 'S' | 'U' | 'P'}
type Template = {product_type: 'S' | 'P'}

class ApiConn {
  // Parameters are address (url endpoint without host), type ('GET' or 'POST'), and body (object) when type is 'POST'.
  // Returns a Promise from the JS fetch.
  fetchJson = function(address: string, type: 'POST', bodyObj: object) {
    Config.log(3, 'ApiConn: fetchJson: address:', address, 'bodyObj:', bodyObj)

    return new Promise((resolve, reject) => {
      fetch(Config.apiUrl + address, {
        method: type,
        headers: {
          Accept: 'application/json',
          'Content-type': 'application/json'
        },
        body: JSON.stringify(bodyObj)
      })
        .then(response => {
          Config.log(
            5,
            'ApiConn: fetchJson: fetch: address:',
            address,
            'response:',
            response
          )
          if (response.status === 200) {
            response.text().then(bodyText => {
              // Config.log(5, "ApiConn: fetchJson: fetch: address:", address, "response: bodyText:", bodyText);
              if (bodyText !== null && bodyText !== '') {
                try {
                  let body_obj = JSON.parse(bodyText)
                  if (body_obj.status === 'OK') {
                    resolve(body_obj.result)
                  }
                  // else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                  else {
                    reject(bodyText)
                  }
                } catch (err) {
                  Config.log(
                    1,
                    'ApiConn: fetchJson: fetch: JSON ERROR: address:',
                    address,
                    'bodyText:',
                    bodyText,
                    'err:',
                    err
                  )
                  reject('Data Error: Bad format.')
                }
              } else {
                reject('Data Error: Server has problems. No body!')
              }
            })
          } else {
            Config.log(
              1,
              'ApiConn: fetchJson: fetch: BAD RESPONSE: address:',
              address,
              'response:',
              response
            )
            reject('Server Error: Bad response.')
          }
        })
        .catch(err => {
          Config.log(
            1,
            'Start ApiConn: fetchJson: fetch: CATCH: address:',
            Config.apiUrl + address,
            'err:',
            err
          )
          reject('Server Error: Unable to complete request.')
        })
    })
  }

  // Used on the HomeStoreUploads component to get a list of offers.
  // The filters params is an array containing any/all of the following:
  // S: Sold items
  // U: Unsold items
  // P: Picked-up items
  getListOfOffers = (inDate: Date, inFilters: []) => {
    Config.log(
      3,
      'ApiConn: getListOfOffers: inDate:',
      inDate,
      'inFilters:',
      inFilters,
      'Config.sessionToken:',
      Config.sessionToken
    )
    const jsonObj = {
      route: 'get_offers',
      session_id: Config.sessionToken,
      params: {
        offer_date: Config.getStandardDate(inDate),
        filter: inFilters
      }
    }
    this.fetchJson('damogo_store/offer', 'POST', jsonObj)
      .then(result => {
        Config.log(5, 'ApiConn: getListOfOffers: result:', result)
        // if (result.length > 0) this._newOffersReceived(result);
        // else Config.log(5, "ApiConn: getListOfOffers: No new results to add.");

        this._newOffersReceived(result as Upload[]) // Notify, regardlesss if empty, since some are waiting. (Spinners)

        if (Config.getStandardDate(inDate) === Config.getStandardDate()) {
          Config.numNewSold = Config.allSold.length
          Config.notifyNewSoldUpdatedListeners()
        }
      })
      .catch(error => {
        // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
        if (Config.SHOW_ERROR_ALERTS) {
          Alert.alert('API ERROR', error)
        } else {
          Alert.alert(
            Config.i18n('alertServerErrorTitle'),
            Config.i18n('alertServerErrorText')
          )
        }

        this._newOffersReceived()
      })
  }

  _newOffersReceived = function(inUploads?: Upload[]) {
    Config.log(3, 'ApiConn: _newOffersReceived: inUploads:', inUploads)

    if (typeof inUploads === 'undefined' || inUploads === null) {
      inUploads = []
    } // Check that inUploads has a value.

    // First, empty out the existing lists.
    Config.allSold = []
    Config.allUnsold = []
    Config.allPickedup = []

    // Then, fill in the various lists.
    inUploads.forEach(inUpload => {
      if (inUpload.offer_state === 'S') {
        Config.allSold.push(inUpload as {offer_state: 'S'})
      } else if (inUpload.offer_state === 'U') {
        Config.allUnsold.push(inUpload as {offer_state: 'U'})
      } else if (inUpload.offer_state === 'P') {
        Config.allPickedup.push(inUpload as {offer_state: 'P'})
      } else {
        Config.log(
          1,
          'ApiConn: _newOffersReceived: UNKNOWN RESULT ITEM:',
          inUpload
        )
      }
    })

    Config.notifyOffersUpdatedListeners() // Let everyone know there's new data!
  }

  // Used on the AllTemplates component to get a list of templates.
  // getListOfTemplates = function (limit, offset) {
  //     Config.log(3, "ApiConn: getListOfTemplates: limit:", limit, "offset:", offset);
  getListOfTemplates = () => {
    const jsonObj = {
      route: 'get_templates',
      session_id: Config.sessionToken,
      params: {
        // limit: limit,
        // offset: offset,
      }
    }
    this.fetchJson('damogo_store/template', 'POST', jsonObj)
      .then(result => {
        // Config.log(5, "ApiConn: getListOfTemplates: result:", result);
        // if (result.length > 0) this._newTemplatesReceived(result, (offset === 0));
        // else Config.log(5, "ApiConn: getListOfTemplates: No new results to add.");
        this._newTemplatesReceived(result as Template[]) // Notify, regardlesss if empty, since some are waiting. (Spinners)
      })
      .catch(error => {
        // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
        if (Config.SHOW_ERROR_ALERTS) {
          Alert.alert('API ERROR', error)
        } else {
          Alert.alert(
            Config.i18n('alertServerErrorTitle'),
            Config.i18n('alertServerErrorText')
          )
        }

        this._newTemplatesReceived(null)
      })
  }

  _newTemplatesReceived = function(inTemplates: null | Template[]) {
    if (typeof inTemplates === 'undefined' || inTemplates === null) {
      inTemplates = []
    } // Check that inTemplates has a value.

    // First, empty out the existing lists.
    // if (listShouldReset) {
    Config.allPortions = []
    Config.allSingles = []
    // }

    // Then, fill in the various lists.
    for (let i = 0; i < inTemplates.length; i++) {
      if (inTemplates[i].product_type === 'P') {
        Config.allPortions.push(inTemplates[i] as {product_type: 'P'})
      } else if (inTemplates[i].product_type === 'S') {
        Config.allSingles.push(inTemplates[i] as {product_type: 'S'})
      } else {
        Config.log(
          1,
          'ApiConn: _newTemplatesReceived: UNKNOWN PRODUCT TYPE:',
          inTemplates[i]
        )
      }
    }

    Config.notifyTemplatesUpdatedListeners() // Let everyone know there's new data!
  }

  getNumSoldOffers = () => {
    Config.log(3, 'ApiConn: getNumSoldOffers.')

    const jsonObj = {
      route: 'get_qty_sold_offers',
      session_id: Config.sessionToken,
      params: {}
    }

    if (Config.STUB_DATA) {
      return (Config.numNewSold += 1)
    } else {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: getNumSoldOffers: result:', result)

          Config.numNewSold = result as number
          Config.notifyNewSoldUpdatedListeners()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
        })
    }
  }

  saveTemplate = (inObj: {
    product_id: number
    product_name: string
    description: string
    product_type: 'S' | 'P'
    product_unit: string
    original_price: number
    sale_price: number
    discount: number
    pickup_start_time: string
    pickup_end_time: string
    sell_by_date: string
    image_path: string
  }) => {
    Config.log(3, 'ApiConn: saveTemplate: inObj:', inObj)

    const jsonObj = {
      route: 'save_template',
      session_id: Config.sessionToken,
      params: {
        product_id: inObj.product_id || '',
        product_name: inObj.product_name || '',
        description: inObj.description || '',
        product_type: inObj.product_type || '',
        product_unit: inObj.product_unit || '',
        original_price: inObj.original_price || '',
        sale_price: inObj.sale_price || '',
        discount: inObj.discount || '',
        pickup_start_time: inObj.pickup_start_time || '',
        pickup_end_time: inObj.pickup_end_time || '',
        sell_by_date: inObj.sell_by_date || '',
        image_path: inObj.image_path || ''
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/template', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: saveTemplate: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  deleteTemplate = (inTemplateId: number) => {
    Config.log(3, 'ApiConn: deleteTemplate: inObj:', inTemplateId)

    const jsonObj = {
      route: 'delete_template',
      session_id: Config.sessionToken,
      params: {
        product_id: inTemplateId
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/template', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: deleteTemplate: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  getOfferByReceipt = (inReceipt: string) => {
    Config.log(3, 'ApiConn: getOfferByReceipt: inReceipt:', inReceipt)

    const jsonObj = {
      route: 'get_offer_by_receipt',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceipt
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: getOfferByReceipt: result:', result)
          resolve(result)
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  addOffers = (
    inProductId: number,
    inQty: number,
    sellByDate: string,
    pickupStartTime: string,
    pickupEndTime: string
  ) => {
    Config.log(
      3,
      'ApiConn: addOffers: inProductId:',
      inProductId,
      'inQty',
      inQty,
      'sellByDate',
      sellByDate
    )

    const jsonObj = {
      route: 'add_offers',
      session_id: Config.sessionToken,
      params: {
        product_id: inProductId,
        offer_qty: inQty,
        sell_by_date: sellByDate,
        pickup_start_time: pickupStartTime,
        pickup_end_time: pickupEndTime
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: addOffers: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  editOfferNum = (
    inProductId: number,
    inQty: number,
    inDate: string,
    inSellByDate: string,
    inPickupStartTime: string,
    inPickupEndTime: string
  ) => {
    Config.log(
      3,
      'ApiConn: addOffers: inProductId:',
      inProductId,
      'inQty',
      inQty,
      'inDate',
      inDate,
      'inSellByDate',
      inSellByDate,
      'inPickupStartTime',
      inPickupStartTime,
      'inPickupEndTime',
      inPickupEndTime
    )

    const jsonObj = {
      route: 'change_offer_qty',
      session_id: Config.sessionToken,
      params: {
        product_id: inProductId,
        offer_qty: inQty,
        offer_date: inDate,
        sell_by_date: inSellByDate,
        pickup_start_time: inPickupStartTime,
        pickup_end_time: inPickupEndTime
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: addOffers: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  cancelOffer = (inOfferId: number) => {
    Config.log(3, 'ApiConn: cancelOffer: inOfferId:', inOfferId)

    const jsonObj = {
      route: 'cancel_one_offer',
      session_id: Config.sessionToken,
      params: {
        offer_id: inOfferId
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: cancelOffer: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  cancelOrderByReceiptCode = (inReceiptCode: string) => {
    Config.log(
      3,
      'ApiConn: cancelOrderByReceiptCode: inReceiptCode:',
      inReceiptCode
    )

    const jsonObj = {
      route: 'cancel_order',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceiptCode
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: cancelOrderByReceiptCode: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  soldOffer = (inOfferId: number) => {
    Config.log(3, 'ApiConn: soldOffer: inOfferId:', inOfferId)

    const jsonObj = {
      route: 'sold_one_offer',
      session_id: Config.sessionToken,
      params: {
        offer_id: inOfferId
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: soldOffer: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  pickupOffer = (inOfferId: number) => {
    Config.log(3, 'ApiConn: pickupOffer: inOfferId:', inOfferId)

    const jsonObj = {
      route: 'pickedup_one_offer',
      session_id: Config.sessionToken,
      params: {
        offer_id: inOfferId
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: pickupOffer: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  pickupOrderByReceiptCode = (inReceiptCode: string) => {
    Config.log(
      3,
      'ApiConn: pickupOrderByReceiptCode: inReceiptCode:',
      inReceiptCode
    )

    const jsonObj = {
      route: 'pickedup_order',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceiptCode
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: pickupOrderByReceiptCode: result:', result)
          resolve()
        })
        .catch(error => {
          // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
          // else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
          reject(error)
        })
    })
  }

  closeAllOffers = (inDate: string) => {
    Config.log(3, 'ApiConn: closeAllOffers.')

    const jsonObj = {
      route: 'cancel_all_offers',
      session_id: Config.sessionToken,
      params: {
        offer_date: inDate
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/offer', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: closeAllOffers: result:', result)
          resolve()
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  // To get the store profile data. Only requires the sessionToken.
  checkinAndGetStoreProfile = async () => {
    Config.log(3, 'ApiConn: getStoreProfile.')

    try {
      await Notifications.getDeviceToken()
    } catch (error) {
      Config.log(
        1,
        'ApiConn: checkinAndGetStoreProfile: getDeviceToken: ERROR:',
        error
      )
    }

    const jsonObj = {
      route: 'get_store_profile',
      session_id: Config.sessionToken,
      device_id: Config.deviceToken,
      params: {}
    }

    if (Config.STUB_DATA) {
      return new Promise((resolve, _reject) => {
        resolve(Config.testData.get_storeProfile)
      })
    } else {
      return new Promise((resolve, reject) => {
        this.fetchJson('damogo_store/profile', 'POST', jsonObj)
          .then(result => {
            Config.log(5, 'ApiConn: checkinAndGetStoreProfile: result:', result)
            resolve(result)
          })
          .catch(error => {
            if (error.indexOf('ERR_06') === -1) {
              if (Config.SHOW_ERROR_ALERTS) {
                Alert.alert('API ERROR', error)
              } else {
                Alert.alert(
                  Config.i18n('alertServerErrorTitle'),
                  Config.i18n('alertServerErrorText')
                )
              }
            }
            reject(error)
          })
      })
    }
  }

  updateStoreProfile = (inObj: {
    owner_name: string
    description: string
    postal_address: string
    phone_num: string
    homepage: string
    open_hours: string
    open_days: string
    image_path: string
    pickup_start_time: string
    pickup_end_time: string
  }) => {
    Config.log(3, 'ApiConn: updateStoreProfile.')

    const jsonObj = {
      route: 'update_store_profile',
      session_id: Config.sessionToken,
      params: {
        owner_name: inObj.owner_name || '',
        description: inObj.description || '',
        postal_address: inObj.postal_address || '',
        phone_num: inObj.phone_num || '',
        homepage: inObj.homepage || '',
        open_hours: inObj.open_hours || '',
        open_days: inObj.open_days || '',
        image_path: inObj.image_path || '',
        pickup_start_time: inObj.pickup_start_time || '',
        pickup_end_time: inObj.pickup_end_time || ''
      }
    }

    if (Config.STUB_DATA) {
      // Config.testData.get_storeProfile = jsonObj.params;
      return new Promise((resolve, _reject) => {
        resolve()
      })
    } else {
      return new Promise((resolve, reject) => {
        this.fetchJson('damogo_store/profile', 'POST', jsonObj)
          .then(result => {
            Config.log(5, 'ApiConn: updateStoreProfile: result:', result)
            resolve()
          })
          .catch(error => {
            if (Config.SHOW_ERROR_ALERTS) {
              Alert.alert('API ERROR', error)
            } else {
              Alert.alert(
                Config.i18n('alertServerErrorTitle'),
                Config.i18n('alertServerErrorText')
              )
            }
            reject(error)
          })
      })
    }
  }

  submitOrderSupply = (listObj: any) => {
    Config.log(3, 'ApiConn: submitOrderSupply.')

    const jsonObj = {
      route: 'create_supply_reorder',
      session_id: Config.sessionToken,
      params: {
        supply_orders: listObj
      }
    }

    return new Promise((resolve, reject) => {
      this.fetchJson('damogo_store/supply', 'POST', jsonObj)
        .then(result => {
          Config.log(5, 'ApiConn: submitOrderSupply: result:', result)
          resolve(result)
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  getOrderHistory = (
    filters: {
      date_desc: boolean
      filter_word: string
    },
    limit: number,
    offset: number
  ) => {
    const jsonObj = {
      route: 'get_supply_list',
      session_id: Config.sessionToken,
      params: {
        filters: filters,
        limit: limit,
        offset: offset
      }
    }

    if (Config.STUB_DATA) {
      return new Promise((resolve, _reject) => {
        resolve(Config.testData.getOrderHistory)
      })
    } else {
      return new Promise((resolve, reject) => {
        this.fetchJson('damogo_store/supply', 'POST', jsonObj)
          .then(result => {
            Config.log(5, 'ApiConn: getOrderHistory: result:', result)
            resolve(result)
          })
          .catch(error => {
            if (Config.SHOW_ERROR_ALERTS) {
              Alert.alert('API ERROR', error)
            } else {
              Alert.alert(
                Config.i18n('alertServerErrorTitle'),
                Config.i18n('alertServerErrorText')
              )
            }
            reject(error)
          })
      })
    }
  }

  // Use to do the login. Only requires an id_token.
  loginRequest = async (id_token: string) => {
    Config.log(3, 'ApiConn: loginRequest: id_token:', id_token)

    try {
      await Notifications.getDeviceToken()
    } catch (error) {
      Config.log(
        1,
        'ApiConn: checkinAndGetProfile: getDeviceToken: ERRROR:',
        error
      )
    }

    const jsonObj = {
      id_token: id_token,
      device_id: Config.deviceToken,
      lang: Config.lang
    }

    if (Config.STUB_DATA) {
      // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
      return new Promise((resolve, _reject) => {
        resolve(Config.testData.loginTest)
      })
    } else {
      return this.fetchJson('damogo_store/loginStore', 'POST', jsonObj)
    }
  }

  // Use to do the login. Only requires an id_token.
  logout = () => {
    Config.log(3, 'ApiConn: logout: Config.sessionToken:', Config.sessionToken)

    if (Config.sessionToken) {
      // Assuming there is a session to logout of...
      const jsonObj = {
        id_token: Config.sessionToken
      }

      if (Config.STUB_DATA) {
        // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
        return new Promise((resolve, _reject) => {
          resolve()
        })
      } else {
        return this.fetchJson('damogo_store/logoutStore', 'POST', jsonObj)
      }
    }
  }

  // To send images to the server. Uses it's own fetch call, since it's not using JSON for server-bound transfer.
  sendPic = function(inPic: {uri: string; fileName: string}) {
    Config.log(3, 'ApiConn: sendPic: inPicUri:', inPic)

    if (!Config.sessionToken) {
      throw new Error('No sessionToken to send!')
    }

    const formData = new FormData()
    formData.append('route', 'upload_pic')
    formData.append('session_id', Config.sessionToken)
    formData.append('params', {
      uri: inPic.uri,
      type: 'image/jpeg', // or photo.type
      name: inPic.fileName
    } as any)

    const address = 'damogo_store/pic'

    return new Promise((resolve, reject) => {
      fetch(Config.apiUrl + address, {
        method: 'POST',
        body: formData
      })
        .then(response => {
          Config.log(
            5,
            'ApiConn: sendPic: fetch: address:',
            address,
            'response:',
            response
          )
          if (response.status === 200) {
            response.text().then(bodyText => {
              Config.log(
                5,
                'ApiConn: sendPic: fetch: address:',
                address,
                'response: bodyText:',
                bodyText
              )
              if (bodyText !== null && bodyText !== '') {
                try {
                  let bodyObj = JSON.parse(bodyText)
                  if (bodyObj.status === 'OK') {
                    resolve(bodyObj.result)
                  }
                  // else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                  else {
                    reject(bodyText)
                  }
                } catch (err) {
                  Config.log(
                    1,
                    'ApiConn: sendPic: fetch: JSON ERROR: address:',
                    address,
                    'bodyText:',
                    bodyText,
                    'err:',
                    err
                  )
                  reject('Data Error: Bad format.')
                }
              } else {
                reject('Data Error: Server has problems. No body!')
              }
            })
          } else {
            Config.log(
              1,
              'ApiConn: sendPic: fetch: BAD RESPONSE: address:',
              address,
              'response:',
              response
            )
            reject('Server Error: Bad response.')
          }
        })
        .catch(err => {
          Config.log(
            1,
            'ApiConn: sendPic: fetch: CATCH: address:',
            address,
            'err:',
            err
          )
          reject('Server Error: Unable to complete request.')
        })
    })
  }

  // Change Notification Permissions
  changeNotification = (notification_enable: 0 | 1) => {
    Config.log(
      3,
      'ApiConn: changeNotification: notification_enable:',
      notification_enable
    )

    if (Config.sessionToken) {
      // Assuming there is a session...
      const jsonObj = {
        route: 'change_notification',
        id_token: Config.sessionToken,
        params: {
          // user_id: Config.user_id,
          notification_enable
        }
      }

      if (Config.STUB_DATA) {
        // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
        return new Promise((resolve, _reject) => {
          resolve()
        })
      } else {
        return this.fetchJson('damogo_store/profile', 'POST', jsonObj)
      }
    }
  }

  // Change language
  changeLanguage = () => {
    Config.log(3, 'ApiConn: changeLanguage: Config.lang:', Config.lang)

    if (Config.sessionToken) {
      // Assuming there is a session...
      const jsonObj = {
        route: 'change_language',
        id_token: Config.sessionToken,
        lang: Config.lang,
        params: {}
      }

      if (Config.STUB_DATA) {
        // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
        return new Promise((resolve, _reject) => {
          resolve()
        })
      } else {
        return this.fetchJson('damogo_store/profile', 'POST', jsonObj)
      }
    }
  }
}

export default new ApiConn()
