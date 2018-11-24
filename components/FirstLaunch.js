import React, { Component } from 'react';
import { Platform, StyleSheet, Text, View, Button, TouchableOpacity, Image } from 'react-native';
import Config from './common/Config'

export default class FirstLaunch extends Component {

    render() {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#34495e' }}>
                <View><Image source={Config.images.generalFirstLaunch1} /></View>
                <Text style={{ color: "orange", fontSize: 20, textAlign: 'center' }}>Make all purchases directly on our app{"\n"}and pick up your food during the{"\n"}alloted time.</Text>
                <Text style={{ color: "orange", fontSize: 20, textAlign: 'center', marginTop: 30 }}>Save on the planet and money{"\n"}with every single bite!</Text>
                <Button title="Sign Up" color="#f8981c" accessibilityLabel="Sign Up" />
                <Text style={{ color: "orange", fontSize: 20, textDecorationLine: 'underline' }}>Existung user? Log In</Text>
                <TouchableOpacity style={{ backgroundColor: "white", borderColor: 'black', borderWidth: 2, padding: 5 }}><Text>I'm a Business</Text></TouchableOpacity>

            </View>
        )
    }
}