import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const FloatingButton = ({ onPress }) => (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
        <Icon name="add" size={25} color="white" />
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    btn: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: 'blue',
        height: 50,
        width: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
});

export default FloatingButton;
