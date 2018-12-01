import { createStackNavigator } from 'react-navigation'

import AllOffers from './AllOffers';
import AllTemplates from './AllTemplates';
import EditTemplate from './EditTemplate';

const HomeStack = createStackNavigator({
    AllOffers: AllOffers,
    AllTemplates: AllTemplates,
    EditTemplate: EditTemplate,
}, {
        initialRouteName: 'AllOffers',
        mode: 'card',
        headerMode: 'none',
        // cardOverlayEnabled: true,
    });

export default HomeStack;