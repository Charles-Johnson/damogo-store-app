Disclaimer
import React from 'react';
import {
    View,
    Text,
    StyleSheet
} from 'react-native'
import {DrawerNavigator, TabNavigator, createBottomTabNavigator, createStackNavigator} from 'react-navigation'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';
class Disclaimer extends React.Component {

    static navigationOptions = {
        title:"Disclaimer",
        header:null
    }

    render() {
        return(
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Disclaimer" left={"back"}/>
                <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?"</Text>
            </View>
        )
    }
}

export const DisclaimerStackNav = createStackNavigator({
    Disclaimer: Disclaimer,
})


const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center', 
        backgroundColor:'#34495e'
    }
})