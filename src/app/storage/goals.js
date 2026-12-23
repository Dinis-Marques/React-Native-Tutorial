import AsyncStorage from '@react-native-async-storage/async-storage';

const GOALS_KEY = 'goals'

export const getGoals = async () => {
    const data = await AsyncStorage.getItem(GOALS_KEY);
    return data ? JSON.parse(data) : [];
}

export const setGoals = async (goals) => {
    console.log(goals)
    await AsyncStorage.setItem(GOALS_KEY, JSON.stringify(goals))
}

