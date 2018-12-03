import React from 'react';
import {
    View,
    Text,
    Switch,
    StyleSheet
} from 'react-native'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
export default class NotificationSettings extends React.Component {

    static navigationOptions = {
        header: null
        // title: 'Notifications'
    }

    constructor(props) {
        super(props);
        this.state = {
            switchValuePush: false,
            switchValueMute: false
        }
    }

    render() {
        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Notification Settings" navigation={this.props.navigation} goBack={"goBack"}/>

                <View style={styles.container}>
                    <Text style={styles.descriptionText}>
                        You will receive notifications when a customer makes a purchase
                    </Text>
                    <View style={styles.itemContainer}>
                        <Text>
                            Push Notifications
                        </Text>
                        <Switch
                            onValueChange={(val) => { this.setState({ switchValuePush: val }) }}
                            value={this.state.switchValuePush} />
                    </View>
                    <View style={styles.itemContainer}>
                        <Text>ICON</Text>
                        <Text>Mute Notifications</Text>
                        <Switch
                            onValueChange={(val) => { this.setState({ switchValueMute: val }) }}
                            value={this.state.switchValueMute} />
                    </View>
                </View>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10,
        alignItems: 'center',
    },
    descriptionText: {
        color: 'white',
        fontSize: 15
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    }
})