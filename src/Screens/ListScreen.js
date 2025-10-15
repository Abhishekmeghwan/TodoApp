import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TextInput, Alert } from 'react-native';
import TaskCard from '../Component/TaskCard';
import FloatingButton from '../Component/FloatingButton';
import { getTasks, saveTasks } from '../Store/TaskStorage';

const ListScreen = ({ navigation }) => {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => { loadTasks(); }, []);

    const loadTasks = async () => {
        const stored = await getTasks();
        if (stored.length) setTasks(stored);
        else {
            const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
            const data = await res.json();
            const formatted = data.map(t => ({ id: t.id, title: t.title, description: '', completed: t.completed }));
            setTasks(formatted);
            await saveTasks(formatted);
        }
    };

    const handleDelete = (id) => {
        Alert.alert('Delete Task', 'Are you sure?', [
            { text: 'Cancel' },
            {
                text: 'Yes',
                onPress: async () => { const filtered = tasks.filter(t => t.id !== id); setTasks(filtered); await saveTasks(filtered); }
            }
        ]);
    };

    const handleToggle = async (id) => {
        const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        setTasks(updated);
        await saveTasks(updated);
    };

    const handleEdit = (task) => navigation.navigate('AddEditScreen', { task });

    const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <View style={{ flex: 1, padding: 10, backgroundColor: '#f8f8f8' }}>
            <Text style={{ fontSize: 18, textAlign: 'center', marginVertical: 10 }}>
                Tasks ({completedCount}/{tasks.length})
            </Text>

            <TextInput placeholder="Search..."
                value={search}
                onChangeText={setSearch}
                style={{ borderWidth: 1, borderRadius: 20, padding: 10, marginBottom: 10 }} />

            <FlatList
                data={filteredTasks}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => <TaskCard
                    task={item}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggle={handleToggle} />}
            />
            <FloatingButton onPress={() => navigation.navigate('AddEditScreen')} />
        </View>
    );
};

export default ListScreen;
