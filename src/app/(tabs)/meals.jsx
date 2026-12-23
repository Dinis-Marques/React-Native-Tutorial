import { globalStyles } from "../styles/global";
import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import MealItem from '../components/MealItem';
import { useCallback, useState } from "react";
import { getMeals, deleteAllMeals } from "../storage/meals";
import { useFocusEffect } from "expo-router";


export default function MealsScreen(){
    const [meals, setMeals] = useState([]);

    const loadMeals = async () => {
        const data = await getMeals();
        setMeals(data)
    }

    const handleDeleteAll = async () => {
        await deleteAllMeals()
        loadMeals();
    }

    useFocusEffect(
        useCallback(() =>{
            loadMeals();
        }, [])
    )

    return (
        <ScrollView style={globalStyles.container}>
            <View style={globalStyles.header}>
                <Text style={globalStyles.title}>All Meals</Text>
                <TouchableOpacity onPress={handleDeleteAll}>
                    <Text style={styles.clearButton}>Clear All</Text>
                </TouchableOpacity>
            </View>
            
            <View style={{ marginTop: 30 }}>
            {meals.length === 0 ? (
                            <Text style={globalStyles.empty}>No meals logged yet.</Text>
                        ): (
                            meals.map((meal) => (
                                <MealItem
                                    key={meal.id}
                                    id={meal.id}
                                    name={meal.name}
                                    calories={meal.calories}
                                    protein={meal.protein}
                                    carbs={meal.carbs}
                                    fat={meal.fat}
                                    onDelete={loadMeals}
                                />
                            ))
                        )}
            </View>
        </ScrollView>
    )
}

const styles = {
  clearButton: {
    color: 'rgb(241, 58, 44)',
    fontWeight: 'bold',
    fontSize: 16,
  },
};