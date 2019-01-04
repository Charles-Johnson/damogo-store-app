import React from 'react';
import {
    View,
    Alert,
} from 'react-native'

import { NavigationActions, StackActions } from 'react-navigation';

import Config from './common/Config';
import Styles from './common/Styles';

import LoadingPopup from './common/LoadingPopup';
import ApiConn from './services/ApiConn';

export default class CloseAll extends React.Component {

    state = {
        refreshing: false,  // For spinner while logging out. 
    }

    componentDidMount() {
        Config.log(3, "CloseAll: componentDidMount.");

        this.focusListener = this.props.navigation.addListener('willFocus', () => { this.closeAllOffers(); });
    }

    componentWillUnmount() {
        Config.log(3, "CloseAll: componentWillUnmount.");

        this.focusListener.remove();
    }

    closeAllOffers() {
        try {
            Config.log(3, "CloseAll: closeAllOffers.");

            Alert.alert(Config.i18n("alertConfirmCloseTitle"), Config.i18n("alertConfirmCloseText"),
                [
                    {
                        text: Config.i18n("alertCancel"),
                        onPress: () => {
                            Config.log(5, "Config: closeAllOffers: Cancelled.");
                            this.navigateBackToAllOffers();
                        },
                        style: 'cancel'
                    },
                    {
                        text: Config.i18n("alertSubmit"), onPress: () => {
                            this.setState({ refreshing: true, });

                            ApiConn.closeAllOffers(Config.getStandardDate())  // Just use 'today' for now. Might have to use something else, if stores are open after midnight.
                                .then(() => {
                                    Config.log(5, "AllOffers: closeAllOffers: SUCCESS.");
                                    this.setState({ refreshing: false, });
                                    ApiConn.getListOfOffers(new Date(), []);  // Update AllOffers list.
                                    Alert.alert(Config.i18n("alertCloseSuccessTitle"), Config.i18n("alertCloseSuccessText"));
                                    this.navigateBackToAllOffers({ forceRefresh: true, });
                                })
                                .catch((error) => {
                                    this.setState({ refreshing: false, });
                                    Config.log(1, "AllOffers: closeAllOffers: ERROR:", error);
                                    // Assuming that the ApiConn caught and displayed the errors, so we just move back to AllOffers.
                                    this.navigateBackToAllOffers();
                                });
                        }
                    },
                ]);

        }
        catch (e) {
            Config.log(1, "SignOut: componentDidMount: CATCH: e:", e);
        }
    }

    navigateBackToAllOffers(params) {
        // const resetAction = NavigationActions.reset({
        //     index: 0,
        //     actions: [NavigationActions.navigate({ routeName: "AllOffers", params: params })],
        // });
        // this.props.navigation.dispatch(resetAction);
        this.props.navigation.navigate("AllOffers", params);
    }

    render() {
        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        return (
            <View style={{ flex: 1, paddingTop: 100, alignItems: 'center', backgroundColor: Styles.colors.backgroundWhite, }}>
                {loadingIcon}
            </View>
        )
    }
}