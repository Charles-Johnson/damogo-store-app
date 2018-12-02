import { createStackNavigator } from 'react-navigation'

import AllOffers from './AllOffers';
import AllTemplates from './AllTemplates';
import EditTemplate from './EditTemplate';
import ScanQR from './ScanQR';

const HomeStack = createStackNavigator({
    AllOffers: AllOffers,
    AllTemplates: AllTemplates,
    EditTemplate: EditTemplate,
    ScanQR: ScanQR,
}, {
        initialRouteName: 'AllOffers',
        mode: 'card',
        headerMode: 'none',
        // cardOverlayEnabled: true,
    });

export default HomeStack;