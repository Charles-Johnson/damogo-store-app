import React from 'react';
import {
    StatusBar,
    View,
    Text,
    TouchableOpacity,
    ActivityIndicator,
    Button,
    StyleSheet
} from 'react-native'
import { DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator } from 'react-navigation'

import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

import ProfileSettings from './ProfileSettings'
import NotificationSettings from './NotificationSettings'
import PasswordSettiings from './PasswordSettiings'
import TabNav from './_TabNav';


class SettingsScreen extends React.Component {

    static navigationOptions = {
        header: null
    }

    constructor(props) {
        super(props);
    }

    render() {
        return (
            <View>
                <Header style={styles.headerText} title="Settings" navigation={this.props.navigation} goBack={true}/>
                {/*goBack === true navigation.dismiss/ goBack ==== goBack => navigation.goBack*/}
                <View style={styles.wrapper}>
                    <TouchableOpacity
                        onPress={() => this.props.navigation.navigate('Profile')}
                        style={styles.mainButtons}>
                        <Text style={styles.forText}>
                            Profile
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => this.props.navigation.navigate('Notifications')}
                        style={styles.mainButtons}>
                        <Text style={styles.forText}>
                            NotificationSettings
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => this.props.navigation.navigate('ChangePassword')}
                        style={styles.mainButtons}>
                        <Text style={styles.forText}>
                            PasswordSettiings
                        </Text>
                    </TouchableOpacity>
                </View>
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

const styles = StyleSheet.create({
    mainButtons: {
        height: 40,
        // justifyContent: 'center',
        // alignItems: 'center',
        // borderColor: 'grey',
        // borderWidth: 1,
        marginTop:30,
        marginLeft:30
    },
    wrapper:{
        marginTop:70
    },
    forText:{
        fontSize:17,
    }
    
})