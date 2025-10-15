import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'tasks';

export const getTasks = async () => {
    try {
        const tasks = await AsyncStorage.getItem(TASKS_KEY);
        return tasks ? JSON.parse(tasks) : [];
    } catch (e) {
        console.log('Error reading tasks', e);
        return [];
    }
};

export const saveTasks = async (tasks) => {
    try {
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (e) {
        console.log('Error saving tasks', e);
    }
};
