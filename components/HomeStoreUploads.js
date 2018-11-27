// import React from 'react';
// import {
//     Platform,
//     StyleSheet,
//     Text,
//     View,
//     FlatList,
//     Dimensions,
//     Image,
//     TouchableOpacity,
//     Button,
//     Modal,
//     Alert,
//     TouchableWithoutFeedback
//         } from 'react-native';
// import {DrawerNavigator} from 'react-navigation'
// import SettingsScreen from './SettingsScreen'
// // import {hamburgerIcon} from './../App'
// import Header from './_Headerbar'
// import Config from './services/apiConn';
// import TabNav from './_TabNav';
// const monthNames = ["January", "February", "March", "April", "May", "June",
//   "July", "August", "September", "October", "November", "December"
// ];


// export default class HomeStoreUploads extends React.Component {

    

//     constructor(props){
//         super(props);
//         this.state={
//             isLoading: true,
//             currentFilters:['S','P'],
//             modalVisible: false

//         }
//     }

//     componentDidMount = () => {
//             let asyncFilters = Config.updateStorage('HomeStoreUploadsFilter', this.state.currentFilters)
//             let dateObj = new Date();
//             let dateInt = parseInt("" + dateObj.getFullYear() + dateObj.getMonth() + dateObj.getDate()) 
//             if (asyncFilters==='created'){
//                 this.applyFilter(dateInt,this.state.currentFilters)
//             }
//             else{
//                 this.applyFilter(dateInt,asyncFilters)
//             }

//       }

//     applyFilter = async (date, filterList) => {
//         let asyncFilters = Config.updateStorage('HomeStoreUploadsFilter', this.state.currentFilters)
        
//         this.setState({
//             isLoading: true,
//             modalVisible: false,

//         })
//         try{
//             const response = await fetch('http://damogoapi.wcoding.com:8880/damogo_store/offer', {
//                 method:'POST',
//                 headers:{
//                     Accept: 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     route:'get_offers',
//                     session_token:'1wc1',
//                     params:{
//                         offer_date:20160101,
//                         filter:['U','S','P']
//                     }
//                 })
//             });
//             const responseJson = await response.json();
//             this.setState({
//                 isLoading: false,
//                 dataSource: responseJson,
//             }, function () {
//             });
//         }
//         catch (error) {
//             console.error(error);
//         }
//         console.log(this.state.dataSource)
//     }

//     setModalVisible = (visible) => {
//         this.setState({modalVisible: visible});
//       }

//     filterHandler = (letter) => {
//         this.setState({
//             currentFilters:this.state.currentFilters.filter(item=>item !== letter)
//         })
//     }
//     addHandler = (letter) => {
//         this.setState({
//             currentFilters:this.state.currentFilters.push(letter)
//         })
//     }
    
//     render(){
//         return(
//             <View style={styles.container}>
//                 <Header 
//                     screen='MY UPLOADS' 
//                     filter='true' 
//                     setModalVisible={this.setModalVisible}/>
//                 <Modal 
//                     transparent={true} 
//                     visible={this.state.modalVisible} 
//                     onRequestClose={()=>{this.setModalVisible(!this.state.modalVisible)}}>
//                     <TouchableOpacity 
//                         style={styles.modalOpacity} 
//                         onPress={()=>{this.setModalVisible(!this.state.modalVisible)}}>
//                             <TouchableWithoutFeedback >
//                                 <View style={styles.modalView}>
//                                     <View>
//                                         <Text>
//                                             Date: 
//                                         </Text>
//                                     </View>
//                                     <View>
//                                         <TouchableOpacity><Text>Unsold</Text></TouchableOpacity>
//                                         <TouchableOpacity><Text>Sold but not Picked Up</Text></TouchableOpacity>
//                                         <TouchableOpacity><Text>Sold</Text></TouchableOpacity>
//                                     </View>
//                                     <TouchableOpacity
//                                         onPress={()=>this.applyFilter()}>
//                                             <Text>
//                                                 Apply
//                                             </Text>
//                                     </TouchableOpacity>
//                                 </View>
                                
//                             </TouchableWithoutFeedback>
//                     </TouchableOpacity>
//                 </Modal>
//                 <View 
//                     style={styles.dateTimeLine}>
//                         <Text style={styles.dateTimeLineText}>
//                             Today, {monthNames[new Date().getMonth()] +' '+ new Date().getDate() +', '+ new Date().getFullYear()}
//                         </Text>
//                 </View>
//                 <View style={styles.showingLine}>
//                     <Text 
//                         style={styles.showingTitle}>
//                         Showing 
//                     </Text>
//                     <View style={styles.flexRow}>
//                         <Text
//                             style={styles.showingFilters}>
//                             Sold
//                         </Text>
//                         <Text 
//                             style={styles.showingFilters}>
//                             Sold but not picked up
//                         </Text>
//                     </View>
//                 </View>
//                 <FlatList
//                     style={styles.flatList}
//                     data={[
//                         {key: 'Kimbap', status:'Sold But Not picked up'},
//                         {key: 'Sandwich', status:'Sold & Picked Up'},
//                         {key: 'Sausage', status:'Sold & Picked Up'},
//                         {key: 'HotDog', status:'unsold'},
//                         {key: 'Chocolate', status:'unsold'},
//                         {key: 'Mandu', status:'unsold'},
//                         {key: 'Hamburger', status:'unsold'},
//                         {key: 'Pizza', status:'unsold'},
//                       ]}
//                         renderItem={({item}) => <View style={styles.flatListItem}>
//                                                     <Text>
//                                                         {item.key}
//                                                     </Text>
//                                                     <Text style={styles.flatListItemText}>
//                                                         {item.status}
//                                                     </Text>
//                                                 </View>}/>
//                 {/* <TabNav/> */}
//             </View>
            
//         )
//     }
// }


// const styles = StyleSheet.create({
//     container:{
//         flex:1,
//         backgroundColor:'#34495e'
//     },
//     flexRow:{
//         flexDirection:'row'
//     },
//     dateTimeLine:{
//         borderWidth:2,
//         borderColor:'black',
//         backgroundColor:'lightgrey',
//         width:Dimensions.get('window').width-10,
//         paddingVertical:5
//     },
//     dateTimeLineText:{
//         marginLeft:10,
//         fontWeight:'bold',
//         color:'black'
//     },
//     showingLine:{
//         width:Dimensions.get('window').width,
//         flexDirection:'row'
//     },
//     showingTitle:{
//         paddingHorizontal:4, 
//         paddingVertical:3,
//         marginLeft:5,
//         color:'white'
//     },
//     showingFilters:{
//         borderWidth:2, 
//         borderColor:'black', 
//         backgroundColor:'cornflowerblue',
//         paddingHorizontal:4, 
//         paddingVertical:3
//     },
//     flatList:{
//         width:Dimensions.get('window').width - 12
//     },
//     flatListItem:{
//         flexDirection:'row',
//         padding: 10,
//         height: 44, 
//         marginLeft:2,
//         borderWidth:2, 
//         borderColor:'black', 
//         backgroundColor:'white'
//     },
//     flatListItemText:{
//         marginLeft:100,
//         fontSize:10
//     },
//     modalOpacity:{
//         flex: 1,
//         flexDirection: 'column',
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#00000080'
//     },
//     modalView:{
//         width: 300,
//         height: 300,
//         backgroundColor:'white',
//         justifyContent:'center',
//         alignItems:'center'
//     },
//     modalButton:{
//         width:'60%',
//         height:50,
//         borderWidth:2,
//         borderColor:'black',
//         marginBottom:15
//     },

// })

/////////////////////////////////////

import React from 'react';

import {
    View,
    ScrollView,
    Text,
    FlatList,
    TouchableOpacity,
    Alert,
    DatePickerAndroid,
    RefreshControl,
    Dimensions,
} from 'react-native';

// import { DrawerNavigator } from 'react-navigation'
// import SettingsScreen from './SettingsScreen'
// import {hamburgerIcon} from './../App'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/apiConn';

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default class HomeStoreUploads extends React.Component {

    constructor() {
        super();

        this.allSold = [];
        this.allUnsold = [];
        this.allPickedup = [];

        this.state = {
            refreshToggle: true,  // For refreshing on landscape/portrait rotations.
            refreshing: false,  // For refreshing on pull-down of ScrollView.
            currentDate: new Date(),
            showingItems: ["U", "S"],
        }
    }


    componentDidMount() {
        // Set the date header to today's date.
        // this.setState({ currentDate: new Date(), });

        // Get new list of items from the API Server.
        this.refreshList();

        // Event Listener for orientation changes, for the Scrollview crappiness.
        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });
    }


    // Should be refreshed on load, when hitting the refresh button or swipe up, or when notification comes in.
    refreshList() {
        Config.log(3, "HomeStoreUploads: refreshList.");

        this.setState({ refreshing: true, });

        // Get new list of uploads from the API server!
        ApiConn.getListOfUploads(this.state.currentDate, this.state.showingItems)
            .then((result) => {
                Config.log(5, "HomeStoreUploads: refreshList: getListOfUploads: result:", result);

                // First, empty out the existing lists.
                this.allSold = [];
                this.allUnsold = [];
                this.allPickedup = [];

                // Then, fill in the various lists.
                for (let i = 0; i < result.length; i++) {
                    if (result[i].offer_state === 'S') this.allSold.push(result[i]);
                    else if (result[i].offer_state === 'U') this.allUnsold.push(result[i]);
                    else if (result[i].offer_state === 'P') this.allPickedup.push(result[i]);
                    else Config.log(1, "HomeStoreUploads: refreshList: getListOfUploads: UNKNOWN RESULT ITEM:", result[i]);
                }

                this.setState({ refreshing: false, });  // Then we can reset the state.
            })
            .catch((error) => {
                // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", JSON.stringify(error));
                else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
            });
    }


    filterItemPressed(inKey) {
        Config.log(3, "HomeStoreUploads: filterItemPressed: inKey:", inKey);

        // Toggle the existence of a offer_state within the this.state.showingItems.
        const idxStatus = this.state.showingItems.indexOf(inKey);  // Check to see if the key is already in the status list.
        Config.log(5, "HomeStoreUploads: filterItemPressed: idxStatus:", idxStatus);

        let tempStatuses = this.state.showingItems;  // Have to use a temp, because splice and push changes in place and returns something else.
        if (idxStatus !== -1) { tempStatuses.splice(idxStatus, 1); }  // If it exists, remove it.
        else { tempStatuses.push(inKey); }  // Else, add it.

        this.setState({ showingItems: tempStatuses, });  // Reset the state.
    }


    async datePressed() {
        Config.log(3, "HomeStoreUploads: datePressed.");
        Config.log(5, "HomeStoreUploads: datePressed. this:", this);
        try {
            const { action, year, month, day } = await DatePickerAndroid.open({
                date: this.state.currentDate,
                maxDate: new Date(),
                mode: 'spinner',
            });
            if (action !== DatePickerAndroid.dismissedAction) {
                this.setState({ currentDate: new Date(year, month, day) });  // Set the new date.

                this.refreshList();  // Then get all the data again from the API.
            }
        }
        catch ({ code, message }) {
            Config.log(1, 'HomeStoreUploads: datePressed: Cannot open date picker:', message);
        }
    }


    renderAllFilters() {
        Config.log(3, "HomeStoreUploads: renderAllFilters.");

        // Create the date String to display in the header area.
        const dateString = monthNames[this.state.currentDate.getMonth()] + ' ' + this.state.currentDate.getDate() + ', ' + this.state.currentDate.getFullYear();

        // Create an array of <TouchableOpacity> items for each of the filter items.
        let allItems = [];
        for (let key in Config.itemStates) {
            if (Config.itemStates.hasOwnProperty(key)) {
                Config.log(5, "HomeStoreUploads: renderAllFilters: key:", key);

                // Defaults.
                let enabledFilter = null;
                let enabledFilterClose = null;
                let closeIcon = "O";

                // If the current state processed is a displayed state.
                if (this.state.showingItems.indexOf(key) !== -1) {
                    enabledFilter = Styles.common.filterToggleEnabled;
                    enabledFilterClose = Styles.common.filterToggleEnabledClose;
                    closeIcon = "X";
                }

                // Add the JSX snippets!
                allItems.push(
                    <TouchableOpacity style={[Styles.common.filterToggle, enabledFilter]} key={key} onPress={() => this.filterItemPressed(key)}>
                        <Text style={[Styles.common.filterToggleClose, enabledFilterClose]}>{closeIcon}</Text>
                        <Text style={Styles.common.filterToggleText}>{Config.itemStates[key].toUpperCase()}</Text>
                    </TouchableOpacity>
                );
            }
        }

        return (
            <View style={styles.filterWrapper}>
                <View style={Styles.common.headerSeparator}></View>
                <TouchableOpacity style={styles.dateWrapper} onPress={() => this.datePressed()}>
                    <Text style={styles.dateText}>{dateString}</Text>
                    <Text style={styles.dateTextEditIcon}></Text>
                </TouchableOpacity>
                <View style={Styles.common.filterToggleWrapper}>
                    {allItems}
                </View>
            </View>
        );
    }


    renderList(inKey, listArr) {
        Config.log(3, "HomeStoreUploads: renderList: inKey:", inKey, "listArr:", listArr);

        return (
            <View style={Styles.common.outerListWrapper}>
                <View style={Styles.common.itemsListTitleWrapper}>
                    <Text style={Styles.common.itemsListTitle}>{Config.itemStates[inKey]}</Text>
                </View>
                <View style={Styles.common.itemsListWrapper}>
                    <FlatList
                        style={[Styles.common.itemsList, Styles.common.dropShadow]}
                        data={listArr}
                        renderItem={this.renderListItem}
                        keyExtractor={(item, index) => index.toString()}
                    />
                </View>
            </View>
        );
    }


    renderListItem(thisItem) {
        Config.log(3, "HomeStoreUploads: renderListItem: thisItem:", thisItem);

        // Set the color of the left band on the item.
        let itemStateStyle = styles.itemLeftMarginUnsold;
        if (thisItem.item.offer_state === 'S') itemStateStyle = styles.itemLeftMarginSold;
        else if (thisItem.item.offer_state === 'P') itemStateStyle = styles.itemLeftMarginPickedup;

        return (
            <View style={Styles.common.itemOuterView}>
                <View style={[Styles.common.itemSideMargin, itemStateStyle]}></View>
                <View style={Styles.common.itemInnerView}>
                    <Text style={styles.itemText}>
                        {thisItem.item.product_name}
                    </Text>
                    <Text style={styles.itemText}>
                        {thisItem.item.offer_state}
                    </Text>
                </View>
                <View style={Styles.common.itemSideMargin}></View>
            </View>
        );
    }

    render() {
        Config.log(3, "HomeStoreUploads: render.");
        Config.log(5, "HomeStoreUploads: render. this.state:", this.state);

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="My Uploads" addUnderHeader={this.renderAllFilters()}></Header>
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                    <RefreshControl refreshing={this.state.refreshing} onRefresh={() => this.refreshList()}></RefreshControl>
                }>
                    <View style={Styles.common.mainBody}>
                        {(this.state.showingItems.indexOf('S') !== -1) ? this.renderList("S", this.allSold) : null}
                        {(this.state.showingItems.indexOf('U') !== -1) ? this.renderList("U", this.allUnsold) : null}
                        {(this.state.showingItems.indexOf('P') !== -1) ? this.renderList("P", this.allPickedup) : null}
                        {(this.state.showingItems.length === 0) ? <View><Text> </Text></View> : null}
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = {
    filterWrapper: {
        width: '100%',
    },
    dateWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingTop: 5,
        // backgroundColor: 'yellow',
    },
    dateText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'blue',
    },
    dateTextEditIcon: {
        marginTop: 10,
        marginHorizontal: 10,
        fontFamily: 'FontAwesome',
        fontSize: 20,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'green',
    },
    itemLeftMarginSold: { backgroundColor: Styles.colors.brightRed, },
    itemLeftMarginUnsold: { backgroundColor: Styles.colors.darkBlue1, },
    itemLeftMarginPickedup: { backgroundColor: Styles.colors.disabledGrey, },
}