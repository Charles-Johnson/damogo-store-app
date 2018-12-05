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
                <Header style={styles.headerText} title="FAQ" left={"back"} />
                {/* <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>Faq</Text> */}
                <View style={{marginTop:10}}>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>test question number one?</Text>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>test answer number one</Text>
                </View>
                <View style={{marginTop:10}}>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>another test question with number two?</Text>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>and another test answer with number number two</Text>
                </View>
                <View style={{marginTop:10}}>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>This is very long question that is needed to be here but lorem ipsum is too absurd to be here and anyways this text is also not great so yah?</Text>
                    <Text style={{ color: Styles.colors.textBlue, fontSize:15}}>the answer for long question might be short but i will make it long so we can see where it goes in terms of sizing and where to put the question and the answer, mb on the sides mb in middle or center so this should be enough for the first time</Text>
                </View>
                
                
                
                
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