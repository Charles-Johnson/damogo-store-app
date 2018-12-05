import React from 'react';
import {
    View,
    Text,
    Button
} from 'react-native'
import Config from './common/Config';
import { StackActions, NavigationActions, withNavigation } from 'react-navigation';

class SignOut extends React.Component {
    render() {
        return (
            <View style={{ flex: 1, paddingTop: 100, alignItems: 'center', backgroundColor: '#34495e' }}>
                <Button
                    onPress={() => {
                        Config.LogOut();
                        const resetAction = StackActions.reset({
                            index: 0,
                            actions: [NavigationActions.navigate({ routeName: 'Login' })],
                        });
                        this.props.navigation.dispatch(resetAction);
                    }} title={"Sign Out"} />
            </View>
        )
    }
}
export default withNavigation(SignOut);
