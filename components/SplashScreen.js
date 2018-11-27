import React from 'react';
import {
    StatusBar,
    View,
    Text,
    Image,
    ActivityIndicator
} from 'react-native'

import Config from './common/Config';

export default class SplashScreen extends React.Component {
    render() {
        return(
            <View 
                style={{ 
                    flex:1,
                    alignItems: 'center',
                    justifyContent:'center', 
                    backgroundColor:'#ffffff'}}>
                {/* <StatusBar backgroundColor="#2c3e50" barStyle="light-content"/> */}
                    {/* <Text 
                        style={{ 
                            color: 'white', 
                            fontSize:50}}>
                                DamoGO
                    </Text> */}
                    <View 
                        style={{
                            alignItems: 'center',
                            justifyContent:'center', 
                        }}>
                        <Image 
                            source={Config.images.damogoLogo}/>
                        <Text 
                            style={{ 
                                color: '#817d7d', 
                                fontSize:22, 
                                marginTop:10}}>
                                    Create taste, not waste
                        </Text>
                    </View>
                    
                    {/* <ActivityIndicator color={'white'} style={{paddingTop:15}}/> */}
            </View>
        )
    }
}