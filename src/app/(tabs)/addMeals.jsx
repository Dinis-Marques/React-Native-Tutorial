import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {colors, globalStyles} from "../styles/global";
import { addMeal } from "../storage/meals";
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function AddMealScreen(){
  const [name, setName] = useState('');
  const [calories, setCalories] = useState(0);
  const [protein, setProtein] = useState(0);
  const [carbs, setCarbs] = useState(0);
  const [fat, setFat] = useState(0);
  
  const handleAddMeal = async () => { // Arrow Function
    if (!name || !calories) {
      Alert.alert('Error', 'Please enter a meal name and calories.');
      return;
    }
    await addMeal({
      name,
      calories,
      protein: protein || 0,
      carbs: carbs || 0,
      fat: fat || 0,
    })

    setName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');

    Alert.alert('Sucess', 'Meal added successfully');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.push('/')
  }

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meal</Text>
      <TextInput
        style={styles.input}
        placeholder='Meal Name'
        placeholderTextColor={colors.textSecondary}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder='Calories'
        placeholderTextColor={colors.textSecondary}
        keyboardType='numeric'
        value={calories}
        onChangeText={value => setCalories(Number(value))}
      />
      <View style={styles.row}>
        <TextInput
        style={[styles.input, styles.rowInput]}
        placeholder='Protein (g)'
        placeholderTextColor={colors.textSecondary}
        keyboardType='numeric'
        value={protein}
        onChangeText={value => setProtein(Number(value))}
      />
      <TextInput
        style={[styles.input, styles.rowInput]}
        placeholder='Carbs (g)'
        placeholderTextColor={colors.textSecondary}
        keyboardType='numeric'
        value={carbs}
        onChangeText={value => setCarbs(Number(value))}
      />
      <TextInput
        style={[styles.input, styles.rowInput]}
        placeholder='Fat (g)'
        placeholderTextColor={colors.textSecondary}
        keyboardType='numeric'
        value={fat}
        onChangeText={value => setFat(Number(value))}
      />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
        <Text style={styles.buttonText}>Add Meal</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  rowInput: {
    flex: 1,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});