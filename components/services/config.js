import {AsyncStorage} from 'react-native'
export default {
    // asyncKey: '@Seeq:',
    // loginForAsync: '',
    // passwordForAsync: '',

    images: {
        generalFirstLaunch1: require('../../assets/images/Placeholder.png'),
        generalFirstLaunch2: require('../../assets/images/Placeholder.png'),
        generalFirstLaunch3: require('../../assets/images/Placeholder.png'),

    },

    // TODO Temprorary function need to change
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
    
    // checkStorage: function (keyToCheck, valueToCheck = null) {
    //     AsyncStorage.getItem(keyToCheck).then(value => {
    //         if (value === valueToCheck){

    //         }
    //     })
    // },
    temproraryLogOut: function () {
        AsyncStorage.removeItem("alreadyLaunched");
        AsyncStorage.removeItem("LoggedIn");
    },
    temproraryLogIn: function (Login, Pass) {
        if (Login in this.TempUsers && this.TempUsers[Login] === Pass){
            AsyncStorage.setItem("LoggedIn"); 
            return "Logged"  
        }
        else{
            return "NotLogged"
        }
    },
    TempUsers: {'Lkispl':'Qwe123', 'qweasd':'qwe123'},
    temproraryLogInCheck: function () {
        AsyncStorage.getItem("LoggedIn").then(value => {
            if(value === null){
                 return 'NotLogged'
            }
            else{
                 return "Logged"
            }})
    },
};



