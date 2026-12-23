import { StyleSheet, View } from "react-native";
import MacroCard from "./MacroCard";
import { getGoals } from "../storage/goals";
import { useState } from "react";
import { useFocusEffect } from "expo-router";

export default function MacroGrid({meals, calGoal, proGoal, carbGoal, fatGoal}){

    const totals = meals.reduce(
      (acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat
      }),
      {calories: 0, protein:0, carbs: 0, fat: 0}
    )
    return (
        <View style={styles.grid}>
            <MacroCard label='Calories' value={`${totals.calories}g`} goal={`${calGoal}g`} color='#ff6b6b' />
            <MacroCard label='Protein' value={`${totals.protein}g`}  goal={`${proGoal}g`} color='#4ecdc4' />
            <MacroCard label='Carbs' value={`${totals.carbs}g`} goal={`${carbGoal}g`} color='#ffd93d' />
            <MacroCard label='Fat' value={`${totals.fat}g`} goal={`${fatGoal}g`} color='#6bcb77' />
        </View>
    )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});