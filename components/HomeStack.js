import { createStackNavigator } from 'react-navigation'

import AllOffers from './AllOffers';
import AllTemplates from './AllTemplates';
import EditTemplate from './EditTemplate';
import ScanQR from './ScanQR';
import CameraPic from './CameraPic';
import OfferDetail from './OfferDetail';

const HomeStack = createStackNavigator({
    AllOffers,
    AllTemplates,
    EditTemplate,
    ScanQR,
    CameraPic,
    OfferDetail,
}, {
        initialRouteName: 'AllOffers',
        // initialRouteName: 'CameraPic',
        // initialRouteName: 'AllTemplates',
        // initialRouteName: 'EditTemplate',
        mode: 'card',
        headerMode: 'none',
        // cardOverlayEnabled: true,
    });

export default HomeStack;