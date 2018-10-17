import React from 'react';
import {Platform, StyleSheet, Text, View, FlatList, Dimensions, Image, TouchableOpacity} from 'react-native';
import {DrawerNavigator} from 'react-navigation'
import SettingsScreen from './SettingsScreen'
import { Icon, Button, Container, Header, Content, Left } from "native-base"
// import {hamburgerIcon} from './../App'
const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default class HomeStoreUploads extends React.Component {
    render(){
        return(
            <View style={{ flex:1, alignItems: 'center', backgroundColor:'#34495e'}}>
                <Text style={{fontSize:40, color:'white'}}>MY UPLOADS</Text>
                <View style={{borderWidth:2, borderColor:'black', backgroundColor:'lightgrey', width:Dimensions.get('window').width-10, paddingVertical:5}}>
                    <Text style={{marginLeft:10, fontWeight:'bold', color:'black'}}>Today, {monthNames[new Date().getMonth()+1] +' '+ new Date().getDate() +', '+ new Date().getFullYear()}</Text>
                </View>
                <View style={{width:Dimensions.get('window').width, flexDirection:'row'}}>
                    <Text 
                        style={{
                            paddingHorizontal:4, 
                            paddingVertical:3,
                            marginLeft:5,
                            color:'white'
                            }}>
                        Showing 
                    </Text>
                    <Text 
                        style={{
                            borderWidth:2, 
                            borderColor:'black', 
                            backgroundColor:'cornflowerblue', 
                            paddingHorizontal:4, 
                            paddingVertical:3
                            }}>
                        Sold
                    </Text>
                    <Text 
                        style={{
                            borderWidth:2, 
                            borderColor:'black', 
                            backgroundColor:'cornflowerblue',
                            paddingHorizontal:4, 
                            paddingVertical:3
                            }}>
                        Unsold but not picked up
                    </Text>
                </View>
                <FlatList
                    style={{width:Dimensions.get('window').width - 12}}
                    data={[
                        {key: 'Kimbap', status:'Sold But Not picked up'},
                        {key: 'Sandwich', status:'Sold & Picked Up'},
                        {key: 'Sausage', status:'Sold & Picked Up'},
                        {key: 'HotDog', status:'unsold'},
                        {key: 'Chocolate', status:'unsold'},
                        {key: 'Mandu', status:'unsold'},
                        {key: 'Hamburger', status:'unsold'},
                        {key: 'Pizza', status:'unsold'},
                      ]}
                        renderItem={({item}) => <View style={{
                                                        flexDirection:'row',
                                                        padding: 10,
                                                        height: 44, 
                                                        marginLeft:5,
                                                        borderWidth:2, 
                                                        borderColor:'black', 
                                                        backgroundColor:'white'
                                                        }}>
                                                    <Text>
                                                        {item.key}
                                                    </Text>
                                                    <Text style={{
                                                            marginLeft:100,
                                                            fontSize:10
                                                            }}>
                                                        {item.status}
                                                    </Text>
                                                </View>}/>
            </View>
        )
    }
}