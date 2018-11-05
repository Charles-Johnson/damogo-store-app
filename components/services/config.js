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
    
    
    temproraryLogOut: function () {
        AsyncStorage.removeItem("alreadyLaunched");
        AsyncStorage.removeItem("LoggedIn");
    },
    TempUsers: {'Lkispl':'Qwe123', 'Qweasd':'Qwe123'},
    temproraryLogInCheck: function () {
        AsyncStorage.getItem("LoggedIn").then(value => {
            if(value === null){
                 return 'NotLogged'
            }
            else{
                 return "Logged"
            }})
    },
    


    // checkStorage: function (keyToCheck, valueToCheck = null) {
    //     AsyncStorage.getItem(keyToCheck).then(value => {
    //         if (value === valueToCheck){

    //         }
    //     })
    // },
    signIn: function(login_user_id, password){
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
        if (login_user_id in this.TempUsers && this.TempUsers[login_user_id] === password){
            AsyncStorage.setItem("session_token", this.GUID()); 
            return true
        }
        else{
            return "ERROR"
        }
      },
      GUID: function(){
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
              .toString(16)
              .substring(1);
          }
          return s4() + s4() + '-' + s4() + '-' + s4() + '-' + s4() + '-' + s4() + s4() + s4();
      },
      signedIn: async function () {
          try{
            //   await AsyncStorage.getItem("session_token").then(value => {
            //     if(value === null){
            //          return false
            //     }
            //     else{
            //          return true
            //     }})
            const value = await AsyncStorage.getItem("session_token");
            if(value === null){
                    return false
                }
                else{
                    return true
                }
          }
          catch (error) {
            console.error(error);
          }
        
    },
    
};



