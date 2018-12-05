import React from 'react';
import {
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator
} from 'react-native'
import Header from './common/Header';

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

// TODO
// upload photo
// photo from library
// API connect
export default class ProfileSettings extends React.Component {

    static navigationOptions = {
        header: null,
        title: 'Profile Settings'
    }

    constructor(props) {
        super(props);
        this.state = {
            currentOwner: "",
            currentStoreName: "",
            currentAddress: "",
            currentPhoneNumber: "",
            currentHomePage: "",
            currentOpenHours: "",
            currentOpenDays: "",
            isLoading: true,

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
    }

    refreshList = () => {

        this.setState({ refreshing: true, });

        ApiConn.getStoreProfile().then((result) => {
            this.setState({
                currentOwner: result.owner_name,
                currentStoreName: result.store_name,
                currentAddress: result.postal_address,
                currentPhoneNumber: result.phone_number,
                currentHomepage: result.homepage,
                currentOpenHours: result.open_hours,
                currentOpenDays: result.open_days,
                refreshing: false
            })
        })
    }

    saveFunction = () => {
        ApiConn.updateStoreProfile(
            this.state.currentOwner,
            this.state.currentStoreName,
            this.state.currentAddress,
            this.state.currentPhoneNumber,
            this.state.currentHomepage,
            this.state.currentOpenHours,
            this.state.currentOpenDays).then((result) => {
                this.refreshList()
            })
    }

    render() {
        if (this.state.isLoading) {
            return (
                <View style={styles.container}>
                    <ActivityIndicator />
                </View>
            )
        }

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title="Profile Settings" left={"back"} />

                <View style={styles.container}>
                    <View style={styles.lineView}>
                        <Image
                            source={Config.images.placeholderPic}
                            style={styles.imageStyle} />
                        <Text style={{ fontSize: 180 }}>
                            +
                        </Text>
                    </View>
                    <View style={styles.lineView}>
                        <Text>Owner</Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentOwner) => this.setState({ currentOwner })}
                            value={this.state.currentOwner} />
                    </View>
                    <View style={styles.lineView}>
                        <Text>
                            Store Name
                        </Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentStoreName) => this.setState({ currentStoreName })}
                            value={this.state.currentStoreName} />
                    </View>
                    <View style={styles.lineView}>
                        <Text>
                            Address
                        </Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentAddress) => this.setState({ currentAddress })}
                            value={this.state.currentAddress} />
                    </View>
                    <View style={styles.lineView}>
                        <Text>
                            Phone Number
                        </Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentPhoneNumber) => this.setState({ currentPhoneNumber })}
                            value={this.state.currentPhoneNumber} />
                    </View>
                    <View style={styles.lineView}>
                        <Text>
                            Home Page
                        </Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentHomepage) => this.setState({ currentHomepage })}
                            value={this.state.currentHomepage} />
                    </View>
                    <View style={styles.lineView}>
                        <Text>
                            Store Open Hours
                        </Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentOpenHours) => this.setState({ currentOpenHours })}
                            value={this.state.currentOpenHours} />
                    </View>
                    <View style={styles.lineView}>
                        <Text>
                            Store Open Days
                        </Text>
                        <TextInput
                            style={styles.inputElem}
                            onChangeText={(currentOpenDays) => this.setState({ currentOpenDays })}
                            value={this.state.currentOpenDays} />
                    </View>
                    <View style={styles.lineView}>
                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => this.saveFunction()}>
                            <Text>
                                SAVE
                                </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10,
        alignItems: 'center',
    },
    lineView: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    imageStyle: {
        width: 150,
        height: 150,
        resizeMode: "contain"
    },
    inputElem: {
        backgroundColor: "white",
        width: 250,
    },
    saveButton: {
        marginTop: 20,
        width: 300,
        height: 40,
        backgroundColor: "#f8981c",
        justifyContent: "center",
        borderColor: "black",
        borderWidth: 1
    }

})