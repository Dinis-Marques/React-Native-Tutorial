import { View, Text, TouchableOpacity, TextInput, StyleSheet, Alert } from "react-native";
import { globalStyles, colors } from "../styles/global";
import { useState } from "react";
import { setGoals } from "../storage/goals";
import * as Haptics from 'expo-haptics';
import { router } from "expo-router";

export default function SettingsScreen() {
    const [calGoal, setCalGoal] = useState('');
    const [proGoal, setProGoal] = useState('');
    const [carbGoal, setCarbGoal] = useState('');
    const [fatGoal, setFatGoal] = useState('');
    

    const handleUpdateGoals = async () => {
        console.log(`Current Values: {Calories: ${calGoal}; Protein: ${proGoal}g; Carb: ${carbGoal}g; Fat: ${fatGoal}g}`)

        await setGoals({
            calGoal: Number(calGoal),
            proGoal: Number(proGoal),
            carbGoal: Number(carbGoal),
            fatGoal: Number(fatGoal)
        })

        setCalGoal('')
        setProGoal('')
        setCarbGoal('')
        setFatGoal('')

        Alert.alert('Sucess', 'Goals updated sucessfully');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.push('/')
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Settings Tab</Text>
            <Text style={styles.settingsCategory}>Define Goals</Text>
            <Text style={styles.infoText}>Calories: </Text>
            <TextInput
                style={styles.input}
                placeholder="Calories Goal"
                placeholderTextColor={colors.textSecondary}
                keyboardType='numeric'
                value={calGoal}
                onChangeText={setCalGoal}
            />
            
            <View style={styles.row}>
                <TextInput
                    style={[styles.input, styles.rowInput]}
                    placeholder="Protein Goal (g)"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType='numeric'
                    value={proGoal}
                    onChangeText={setProGoal}
                />
                <TextInput
                    style={[styles.input, styles.rowInput]}
                    placeholder="Carbs Goal (g)"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType='numeric'
                    value={carbGoal}
                    onChangeText={setCarbGoal}
                />
                <TextInput
                    style={[styles.input, styles.rowInput]}
                    placeholder="Fat Goal (g)"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType='numeric'
                    value={fatGoal}
                    onChangeText={setFatGoal}
                />
            </View>
            
            <TouchableOpacity style={styles.button} onPress={handleUpdateGoals}>
                <Text style={styles.buttonText}>Update Goals</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    infoText: {
        color: colors.text,
        fontSize: 16,
        padding: 5,
    },
    buttonText: {
        color: colors.background,
        fontSize: 16,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 24,
      },

    settingsCategory: {
        fontSize: 18,
        color: colors.text,
        marginTop: 8,
        marginBottom: 10,
    },
    input: {
        backgroundColor: colors.surface,
        color: colors.text,
        padding: 16,
        borderRadius: 10,
        fontSize: 16,
        marginTop: 10,
    row: {
        flexDirection: 'row',
        gap: 10,
    },
    rowInput: {
        flex: 1,
    },
  },
})
