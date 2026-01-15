import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GoalsScreen() {
    const [goals, setGoals] = useState([
        { id: 1, title: 'Learn React Native', smart: 'Specific: Build an app. Measurable: Finish in 1 week.' },
        { id: 2, title: 'Exercise', smart: 'Specific: Run 5km. Measurable: 3 times a week.' },
    ]);
    const [newTitle, setNewTitle] = useState('');
    const [newSmart, setNewSmart] = useState('');

    const addGoal = () => {
        if (newTitle && newSmart) {
            setGoals([...goals, { id: Date.now(), title: newTitle, smart: newSmart }]);
            setNewTitle('');
            setNewSmart('');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.content}>
                    <Text style={styles.header}>Smart Goals</Text>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Goal Title</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g., Save Money"
                            value={newTitle}
                            onChangeText={setNewTitle}
                        />

                        <Text style={styles.label}>S.M.A.R.T. Description</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Specific, Measurable, Achievable, Relevant, Time-bound details..."
                            multiline
                            value={newSmart}
                            onChangeText={setNewSmart}
                        />

                        <TouchableOpacity style={styles.button} onPress={addGoal}>
                            <Text style={styles.buttonText}>Add Goal</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.subHeader}>My Goals</Text>
                    {goals.map((goal) => (
                        <View key={goal.id} style={styles.card}>
                            <Text style={styles.goalTitle}>{goal.title}</Text>
                            <Text style={styles.goalSmart}>{goal.smart}</Text>
                        </View>
                    ))}
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    content: {
        padding: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    subHeader: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginVertical: 15,
    },
    inputContainer: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    label: {
        fontSize: 14,
        color: '#888',
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        backgroundColor: '#F0F0F0',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    button: {
        backgroundColor: '#4A90E2',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
        elevation: 2,
    },
    goalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    goalSmart: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
});
