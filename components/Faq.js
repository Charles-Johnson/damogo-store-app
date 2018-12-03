Faq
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
class Faq extends React.Component {

    static navigationOptions = {
        title:"FAQ",
        header:null
    }

    render() {
        return(
            <View style={Styles.colors.textBlue}>
                <Header style={styles.headerText} title="FAQ" navigation={this.props.navigation} goBack={true} />
            
                <Text style={{ color: 'white', fontSize:15}}>Faq</Text>
            </View>
        )
    }
}


export const FaqStackNav = createStackNavigator({
    Faq: Faq,
})

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    }
})