import React from 'react';
import {Platform, StyleSheet, Text, View, FlatList, Dimensions, Image, TouchableOpacity, Button} from 'react-native';
import {DrawerNavigator} from 'react-navigation'
import SettingsScreen from './SettingsScreen'
// import {hamburgerIcon} from './../App'
import Header from './_Headerbar'
import Config from './services/config';
import TabNav from './_TabNav';
const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];


export default class HomeStoreUploads extends React.Component {

    

    constructor(props){
        super(props);
        this.state={
            dsa:"dsa"
        }
    }

    // async componentDidMount(){
    //     try {
    //         const response = await fetch('somewhere');
    //         const responseJson = await response.json();
    //         this.setState({
    //             isLoading: false,
    //             dataSource: responseJson.offers,
    //         }, function () {
    //         });
    //     }
    //     catch (error) {
    //         console.error(error);
    //     }
    //   }

    render(){
        return(
            <View style={{ flex:1, backgroundColor:'#34495e'}}>
                <Header screen='MY UPLOADS' />
                {/* <Button title="das" onPress={({navigation})=>navigation.navigate("DrawerOpen")}></Button> */}
                <View style={{borderWidth:2, borderColor:'black', backgroundColor:'lightgrey', width:Dimensions.get('window').width-10, paddingVertical:5}}>
                    <Text style={{marginLeft:10, fontWeight:'bold', color:'black'}}>Today, {monthNames[new Date().getMonth()] +' '+ new Date().getDate() +', '+ new Date().getFullYear()}</Text>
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
                    <View style={{flexDirection:'row'}}>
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
                                                        marginLeft:2,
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
                {/* <TabNav/> */}
            </View>
        )
    }
}