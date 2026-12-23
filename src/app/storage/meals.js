import AsyncStorage from '@react-native-async-storage/async-storage';

const MEALS_KEY = 'meals'

export const getMeals = async () => {
    const data = await AsyncStorage.getItem(MEALS_KEY);
    return data ? JSON.parse(data) : [];
}

export const addMeal = async (meal) => {
    const meals = await getMeals()
    
    const newMeal = {
        ...meal,
        id: Date.now().toString(),
        createdAt: new Date().toISOString,
    };

    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify([newMeal, ...meals]))
    
    return newMeal;
}

export const deleteMeal = async (id) => {
    const meals = await getMeals()
    const filtered = meals.filter((meal) => meal.id !== id)
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(filtered))
}

export const deleteAllMeals = async () => {
    await AsyncStorage.removeItem(MEALS_KEY)
}