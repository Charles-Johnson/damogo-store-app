import React from 'react';
import {
    Platform,
    StyleSheet,
    Text,
    View,
    FlatList,
    Dimensions,
    Image,
    TouchableOpacity,
    Button,
    Modal,
    Alert,
    TouchableWithoutFeedback
        } from 'react-native';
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
            isLoading: true,
            currentFilters:['S','P'],
            modalVisible: false

        }
    }

    componentDidMount = () => {
            let asyncFilters = Config.updateStorage('HomeStoreUploadsFilter', this.state.currentFilters)
            let dateObj = new Date();
            let dateInt = parseInt("" + dateObj.getFullYear() + dateObj.getMonth() + dateObj.getDate()) 
            if (asyncFilters==='created'){
                this.applyFilter(dateInt,this.state.currentFilters)
            }
            else{
                this.applyFilter(dateInt,asyncFilters)
            }

      }

    applyFilter = async (date, filterList) => {
        let asyncFilters = Config.updateStorage('HomeStoreUploadsFilter', this.state.currentFilters)
        
        this.setState({
            isLoading: true,
            modalVisible: false,

        })
        try{
            const response = await fetch('http://damogoapi.wcoding.com:8880/damogo_store/offer', {
                method:'POST',
                headers:{
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    route:'get_offers',
                    session_token:'1wc1',
                    params:{
                        offer_date:20160101,
                        filter:['U','S','P']
                    }
                })
            });
            const responseJson = await response.json();
            this.setState({
                isLoading: false,
                dataSource: responseJson,
            }, function () {
            });
        }
        catch (error) {
            console.error(error);
        }
        console.log(this.state.dataSource)
    }

    setModalVisible = (visible) => {
        this.setState({modalVisible: visible});
      }

    filterHandler = (letter) => {
        this.setState({
            currentFilters:this.state.currentFilters.filter(item=>item !== letter)
        })
    }
    addHandler = (letter) => {
        this.setState({
            currentFilters:this.state.currentFilters.push(letter)
        })
    }
    
    render(){
        return(
            <View style={styles.container}>
                <Header 
                    screen='MY UPLOADS' 
                    filter='true' 
                    setModalVisible={this.setModalVisible}/>
                <Modal 
                    transparent={true} 
                    visible={this.state.modalVisible} 
                    onRequestClose={()=>{this.setModalVisible(!this.state.modalVisible)}}>
                    <TouchableOpacity 
                        style={styles.modalOpacity} 
                        onPress={()=>{this.setModalVisible(!this.state.modalVisible)}}>
                            <TouchableWithoutFeedback >
                                <View style={styles.modalView}>
                                    <View>
                                        <Text>
                                            Date: 
                                        </Text>
                                    </View>
                                    <View>
                                        <TouchableOpacity><Text>Unsold</Text></TouchableOpacity>
                                        <TouchableOpacity><Text>Sold but not Picked Up</Text></TouchableOpacity>
                                        <TouchableOpacity><Text>Sold</Text></TouchableOpacity>
                                    </View>
                                    <TouchableOpacity
                                        onPress={()=>this.applyFilter()}>
                                            <Text>
                                                Apply
                                            </Text>
                                    </TouchableOpacity>
                                </View>
                                
                            </TouchableWithoutFeedback>
                    </TouchableOpacity>
                </Modal>
                <View 
                    style={styles.dateTimeLine}>
                        <Text style={styles.dateTimeLineText}>
                            Today, {monthNames[new Date().getMonth()] +' '+ new Date().getDate() +', '+ new Date().getFullYear()}
                        </Text>
                </View>
                <View style={styles.showingLine}>
                    <Text 
                        style={styles.showingTitle}>
                        Showing 
                    </Text>
                    <View style={styles.flexRow}>
                        <Text
                            style={styles.showingFilters}>
                            Sold
                        </Text>
                        <Text 
                            style={styles.showingFilters}>
                            Sold but not picked up
                        </Text>
                    </View>
                </View>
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
                {/* <TabNav/> */}
            </View>
            
        )
    }
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#34495e'
    },
    flexRow:{
        flexDirection:'row'
    },
    dateTimeLine:{
        borderWidth:2,
        borderColor:'black',
        backgroundColor:'lightgrey',
        width:Dimensions.get('window').width-10,
        paddingVertical:5
    },
    dateTimeLineText:{
        marginLeft:10,
        fontWeight:'bold',
        color:'black'
    },
    showingLine:{
        width:Dimensions.get('window').width,
        flexDirection:'row'
    },
    showingTitle:{
        paddingHorizontal:4, 
        paddingVertical:3,
        marginLeft:5,
        color:'white'
    },
    showingFilters:{
        borderWidth:2, 
        borderColor:'black', 
        backgroundColor:'cornflowerblue',
        paddingHorizontal:4, 
        paddingVertical:3
    },
    flatList:{
        width:Dimensions.get('window').width - 12
    },
    flatListItem:{
        flexDirection:'row',
        padding: 10,
        height: 44, 
        marginLeft:2,
        borderWidth:2, 
        borderColor:'black', 
        backgroundColor:'white'
    },
    flatListItemText:{
        marginLeft:100,
        fontSize:10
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

})