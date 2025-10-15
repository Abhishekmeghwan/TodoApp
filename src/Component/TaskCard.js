import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
    return (
        <View style={styles.card}>
            <View style={{ flex: 1 }}>
                <Text style={[styles.title, task.completed && { textDecorationLine: 'line-through', color: 'gray' }]}>
                    {task.title}
                </Text>
                {task.description ? <Text style={styles.description}>{task.description}</Text> : null}
            </View>

            <View style={styles.iconRow}>

                <TouchableOpacity onPress={() => onToggle(task.id)} style={styles.iconBtn}>
                    <Icon name={task.completed ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={task.completed ? 'green' : 'gray'} />
                </TouchableOpacity>


                <TouchableOpacity onPress={() => onEdit(task)} style={styles.iconBtn}>
                    <Icon name="create-outline" size={22} color="blue" />
                </TouchableOpacity>


                <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.iconBtn}>
                    <Icon name="trash-outline" size={22} color="red" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginVertical: 6,
        elevation: 3,
        alignItems: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    description: {
        color: '#555',
        marginTop: 4,
        fontSize: 13,
    },
    iconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 10,
    },
    iconBtn: {
        marginHorizontal: 5,
    },
});

export default TaskCard;
