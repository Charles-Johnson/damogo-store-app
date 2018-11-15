import React from 'react';
import {Platform, StyleSheet, Text, View, FlatList, Dimensions, Image, TouchableOpacity, Button, ActivityIndicator, Modal, TouchableHighlight, TouchableWithoutFeedback, Alert} from 'react-native';


import Header from './_Headerbar'
import Config from './services/config';


export default class OfferPage extends React.Component {

  constructor(props){
    super(props);
    this.state = {
        isLoading: true,
        modalVisible: false
    }
  }

  async componentDidMount(){
    // try {
    //       const response = await fetch('somewhere');
    //       const responseJson = await response.json();
    //       this.setState({
    //           isLoading: false,
    //           dataSource: responseJson.templates,
    //       }, function () {
    //       });
    //   }
    //   catch (error) {
    //       console.error(error);
    //   }
    await setTimeout(()=>{
        if(true){
            this.setState({
                isLoading: false
            })
        }
    }, 1000);
  }

//   addTemplate=()=>{
      
//   }

  setModalVisible = (visible) => {
    this.setState({modalVisible: visible});
  }

  render(){

    if(this.state.isLoading){
      return(
        <View style={styles.container}>
            <Header screen="PRODUCT SETUP"/>
            <TouchableOpacity style={styles.addTemplateOpacity}>
                <Text style={{}}>icon</Text>
                <Text>Add New Template</Text>
            </TouchableOpacity>
            <ActivityIndicator/>
        </View>
        
      ) 
    }

    return(
        <View style={styles.container}>
        <Header screen="PRODUCT SETUP"/>
        <TouchableOpacity 
            style={styles.addTemplateOpacity} 
            onPress={() => {this.setModalVisible(true)}} >
                <Text>icon</Text>
                <Text>Add New Template</Text>
        </TouchableOpacity>
        <Modal 
            transparent={true} 
            visible={this.state.modalVisible} 
            onRequestClose={() => {this.setModalVisible(!this.state.modalVisible)}}>
            <TouchableOpacity 
                style={styles.modalOpacity} 
                onPress={()=>{this.setModalVisible(!this.state.modalVisible)}}>
                    <TouchableWithoutFeedback >
                        <View style={styles.modalView}>
                            <TouchableOpacity 
                                onPress={()=>{Alert.alert('dsa')}} 
                                style={styles.modalButton}>
                                    <Text>
                                        Add by porion
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                onPress={()=>{Alert.alert('dsa')}} 
                                style={styles.modalButton}>
                                    <Text>
                                        Add by specific item
                                    </Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
            </TouchableOpacity>
        </Modal>
        <FlatList
            style={styles.flatList}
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
                renderItem={({item}) => <View style={styles.flatListItem}>
                                            <Text>
                                                {item.key}
                                            </Text>
                                            <Text style={styles.flatListItemText}>
                                                {item.status}
                                            </Text>
                                        </View>}/>
    </View>
    );
  }
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems: 'center',
        backgroundColor:'#34495e'
    },
    addTemplateOpacity:{
        flexDirection:'row',
        alignItems:'center',
        width:Dimensions.get('window').width-20, 
        justifyContent:'space-around',
        backgroundColor:'grey',
        height:50,
        borderRadius:10
    },
    modalOpacity:{
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#00000080'
    },
    modalView:{
        width: 300,
        height: 300,
        backgroundColor:'white',
        justifyContent:'center',
        alignItems:'center'
    },
    modalButton:{
        width:'60%',
        height:50,
        borderWidth:2,
        borderColor:'black',
        marginBottom:15
    },
    flatList:{
        width:Dimensions.get('window').width - 12
    },
    flatListItem:{
        flexDirection:'row',
        padding: 10,
        height: 44, 
        marginLeft:5,
        borderWidth:2, 
        borderColor:'black', 
        backgroundColor:'white'
    },
    flatListItemText:{
        marginLeft:100,
        fontSize:10
    }
})