import HomeHeader from "../components/HomeHeader";
import MacroGrid from "../components/MacroGrid";
import RecentMeals from "../components/RecentMeals";
import { getMeals } from "../storage/meals"
import { Text, View, StyleSheet, Platform, ScrollView } from "react-native";
import { globalStyles } from "../styles/global";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import ShareButton from "../components/ShareButton";
import CopyButton from '../components/CopyButton';

export default function HomeScreen() {
  const [meals, setMeals] = useState([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log('Loaded meals: ', data);
  }

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  )

  return (
    <ScrollView style={globalStyles.container}>
        <View style={globalStyles.header}>
          <Text style={globalStyles.title}>MacroZone</Text>
          <ShareButton meals={meals} />
        </View>
        <HomeHeader/>
        <MacroGrid meals={meals}/>
        <CopyButton meals={meals}/>
        <RecentMeals meals={meals} onDelete={loadMeals}/>
    </ScrollView>
  );
}
