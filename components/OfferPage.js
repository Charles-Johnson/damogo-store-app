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
    ActivityIndicator,
    Modal,
    TouchableHighlight,
    TouchableWithoutFeedback,
    Alert,
    ScrollView,
    RefreshControl
} from 'react-native';

import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';


export default class OfferPage extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            modalVisible: false,
            templates: [],
            page: 0,
            refreshToggle: true,
            refreshing: false
        }
    }

    async componentDidMount() {

        this.refreshList();

        await setTimeout(() => {
            if (true) {
                this.setState({
                    isLoading: false
                })
            }
        }, 1000);
        Dimensions.addEventListener('change', () => {
            this.setState({ refreshToggle: !this.state.refreshToggle, });
        });
    }

    refreshList = () => {

        this.setState({ refreshing: true, });

        ApiConn.getListOfTemplates(10, this.state.page).then((result) => {
            console.log("getLitOfTemplates: ", result)
            this.setState({
                templates: result,
                refreshing: false
            })

        })
    }

    setModalVisible = (visible) => {
        this.setState({ modalVisible: visible });
    }

    render() {

        if (this.state.isLoading) {
            return (
                <View style={styles.container}>
                    <Header style={styles.headerText} title="Product Setup" />
                    <TouchableOpacity style={styles.addTemplateOpacity}>
                        <Text style={{}}>icon</Text>
                        <Text>Add New Template</Text>
                    </TouchableOpacity>
                    <ActivityIndicator />
                </View>

            )
        }
        const fullWidth = Dimensions.get('window').width
        return (
            <View style={styles.container}>
                <Header style={styles.headerText} title="Product Setup" />
                <TouchableOpacity
                    style={styles.addTemplateOpacity}
                    onPress={() => { this.setModalVisible(true) }} >
                    <Text>icon</Text>
                    <Text>Add New Template</Text>
                </TouchableOpacity>
                <Modal
                    transparent={true}
                    visible={this.state.modalVisible}
                    onRequestClose={() => { this.setModalVisible(!this.state.modalVisible) }}>
                    <TouchableOpacity
                        style={styles.modalOpacity}
                        onPress={() => { this.setModalVisible(!this.state.modalVisible) }}>
                        <TouchableWithoutFeedback >
                            <View style={styles.modalView}>
                                <TouchableOpacity
                                    onPress={() => { Alert.alert('dsa') }}
                                    style={styles.modalButton}>
                                    <Text>
                                        Add by porion
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => { Alert.alert('dsa') }}
                                    style={styles.modalButton}>
                                    <Text>
                                        Add by specific item
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </TouchableWithoutFeedback>
                    </TouchableOpacity>
                </Modal>
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth }} refreshControl={
                    <RefreshControl refreshing={this.state.refreshing} onRefresh={() => this.refreshList()}></RefreshControl>
                }>
                    <FlatList
                        style={styles.flatList}
                        data={this.state.templates}
                        renderItem={({ item }) =>
                            <View style={Styles.common.itemOuterView}>
                                <Text>
                                    {item.key}
                                </Text>
                                <Text style={Styles.itemText}>
                                    {item.status}
                                </Text>
                            </View>} />
                </ScrollView>

            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: Styles.backgroundWhite
    },
    addTemplateOpacity: {
        flexDirection: 'row',
        alignItems: 'center',
        width: Dimensions.get('window').width - 20,
        justifyContent: 'space-around',
        backgroundColor: 'rgb(0, 117, 191)',
        height: 50,
        borderRadius: 10
    },
    modalOpacity: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#00000080'
    },
    modalView: {
        width: 300,
        height: 300,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalButton: {
        width: '60%',
        height: 50,
        borderWidth: 2,
        borderColor: 'black',
        marginBottom: 15
    },
    flatList: {
        width: Dimensions.get('window').width - 12
    },
    flatListItem: {
        flexDirection: 'row',
        padding: 10,
        height: 44,
        marginLeft: 5,
        borderWidth: 2,
        borderColor: 'black',
        backgroundColor: 'white'
    },
    flatListItemText: {
        marginLeft: 100,
        fontSize: 10
    }
})