import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet } from 'react-native';
import { getTasks, saveTasks } from '../Store/TaskStorage'

const AddEditScreen = ({ navigation, route }) => {
    const editTask = route.params?.task;
    const [task, setTask] = useState({ title: '', description: '' });

    useEffect(() => {
        if (editTask)
            setTask({ title: editTask.title, description: editTask.description });
    }, [editTask]);

    const handleSave = async () => {
        if (!task.title.trim()) return Alert.alert('Enter task title');
        const tasks = await getTasks();
        if (editTask) {
            const updated = tasks.map(t => t.id === editTask.id ? { ...t, ...task } : t);
            await saveTasks(updated);
        } else {
            const newTask = { ...task, id: Date.now(), completed: false };
            await saveTasks([...tasks, newTask]);
        }
        navigation.goBack();
    };

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <TextInput
                placeholder="Title"
                value={task.title}
                onChangeText={t => setTask({ ...task, title: t })}
                style={styles.TextInput}
            />
            <TextInput
                placeholder="Description"
                value={task.description}
                onChangeText={t => setTask({ ...task, description: t })}
                multiline style={styles.description} />

            <TouchableOpacity onPress={handleSave} style={{ backgroundColor: 'blue', padding: 15, borderRadius: 10, alignItems: 'center' }}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>{editTask ? 'Update' : 'Add'} Task</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    TextInput: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        marginVertical: 10
    },
    description: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        marginVertical: 10,
        height: 100
    }
})
export default AddEditScreen;
