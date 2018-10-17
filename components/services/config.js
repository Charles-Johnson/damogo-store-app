import {AsyncStorage} from 'react-native'
export default {
    // asyncKey: '@Seeq:',
    // loginForAsync: '',
    // passwordForAsync: '',

    images: {
        generalFirstLaunch1: require('../../assets/images/Placeholder.png'),
        generalFirstLaunch2: require('../../assets/images/Placeholder.png'),
        genaralFirstLaunch3: require('../../assets/images/Placeholder.png'),

    },

    updateStorage: function (keyToUpdate, valueToUpdate, resetItemFlag = false) {
        if (resetItemFlag == true){
            AsyncStorage.setItem(keyToUpdate, valueToUpdate);
        }
        else {
            AsyncStorage.getItem(keyToUpdate).then(value => {
                if(value === null){
                     AsyncStorage.setItem(keyToUpdate, valueToUpdate);
                     return 'created'
                }
                else{
                     return [keyToUpdate, value]
                }})
        }
        
    },
    
    checkStorage: function (keyToCheck, valueToCheck = null) {
        AsyncStorage.getItem(keyToCheck).then(value => {
            if (value === valueToCheck){

            }
        })
    }
};


