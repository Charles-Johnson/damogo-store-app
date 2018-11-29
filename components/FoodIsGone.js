import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator
} from 'react-native'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

export default class FoodIsGone extends React.Component {

    constructor(props){
        super(props);
        this.state = {
            requestLoading:true
        }
    }

    // was just testing it out but its giving error didnt figure it out yet.
    async componentDidMount(){
        await setTimeout(console.log('request sent from food is gone'),2000)
        this.props.navigation.navigate("Home")
        
        // this.setState({
        //     requestLoading:false
        // })

    }


    render() {
        if(this.state.requestLoading){
            return(
                <View style={Styles.common.mainContainer}>
                    <ActivityIndicator/>
                </View>
            )
        }

        
    }
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop:100,
        alignItems: 'center',
        backgroundColor:'#34495e'
    }
})