import React from 'react';
import {
    StatusBar,
    View,
    Text,
    TouchableOpacity,
    ActivityIndicator,
    Button
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'


import ProfileSettings from './ProfileSettings'
import NotificationSettings from './NotificationSettings'
import PasswordSettiings from './PasswordSettiings'
import TabNav from './_TabNav';


class SettingsScreen extends React.Component {
    
    static navigationOptions = {
        //     header: null
                title:'Settings'
        }

    constructor(props){
        super(props);
    }
    render() {
        return(
            <View>
                {/* <Button title="das" onPress={()=>this.props.navigation.navigate('MainDrawer')}></Button> */}
                <TouchableOpacity onPress={()=>this.props.navigation.navigate('Profile')} style={{height:40, justifyContent:'center', alignItems:'center', borderColor:'grey', borderWidth:1}}>
                    <Text>Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>this.props.navigation.navigate('Notifications')} style={{height:40, justifyContent:'center', alignItems:'center', borderColor:'grey', borderWidth:1}}>
                    <Text>NotificationSettings</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>this.props.navigation.navigate('ChangePassword')} style={{height:40, justifyContent:'center', alignItems:'center', borderColor:'grey', borderWidth:1}}>
                    <Text>PasswordSettiings</Text>
                </TouchableOpacity>
            </View>
        )
    } 
}

export const SettingsScreenStackNav = createStackNavigator({
    Settings: SettingsScreen,
    Profile: ProfileSettings,
    Notifications: NotificationSettings,
    ChangePassword: PasswordSettiings
})