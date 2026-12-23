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
import { getGoals } from "../storage/goals";

export default function HomeScreen() {
  const [meals, setMeals] = useState([]);
  const [calGoal, setCalGoal] = useState(2000);
  const [proGoal, setProGoal] = useState(0);
  const [carbGoal, setCarbGoal] = useState(0);
  const [fatGoal, setFatGoal] = useState(0);



  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log('Loaded meals: ', data);
  }

  const loadGoals = async () => {
    const data = await getGoals()


    console.log('Data:', data);
    console.log('Calories:', data.calGoal);

    setCalGoal(data.calGoal)
    setProGoal(data.proGoal)
    setCarbGoal(data.carbGoal)
    setFatGoal(data.fatGoal) 
  }

  useFocusEffect(
    useCallback(() => {
      loadMeals();
      loadGoals();
    }, [])
  )

  return (
    <ScrollView style={globalStyles.container}>
        <View style={globalStyles.header}>
          <Text style={globalStyles.title}>MacroZone</Text>
          <ShareButton meals={meals} />
        </View>
        <HomeHeader/>
        <MacroGrid meals={meals}
         calGoal={calGoal}
         proGoal={proGoal}
         carbGoal={carbGoal}
         fatGoal={fatGoal}
         />
        <CopyButton meals={meals}/>
        <RecentMeals meals={meals} onDelete={loadMeals}/>
    </ScrollView>
  );
}
