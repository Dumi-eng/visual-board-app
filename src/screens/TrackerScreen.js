import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TrackerScreen() {
    const habits = [
        { id: 1, name: 'Drink Water', progress: 0.8, color: '#4A90E2' },
        { id: 2, name: 'Read', progress: 0.5, color: '#50E3C2' },
        { id: 3, name: 'Meditate', progress: 0.3, color: '#FF6F61' },
        { id: 4, name: 'Code', progress: 1.0, color: '#9B59B6' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.header}>Tracker</Text>

                {habits.map((habit) => (
                    <View key={habit.id} style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.habitName}>{habit.name}</Text>
                            <Text style={styles.percentage}>{Math.round(habit.progress * 100)}%</Text>
                        </View>
                        <View style={styles.progressBarContainer}>
                            <View
                                style={[
                                    styles.progressBar,
                                    { width: `${habit.progress * 100}%`, backgroundColor: habit.color }
                                ]}
                            />
                        </View>
                    </View>
                ))}

                <View style={styles.statCard}>
                    <Text style={styles.statTitle}>Weekly Overview</Text>
                    <Text style={styles.statText}>You've completed 85% of your goals this week!</Text>
                </View>
            </ScrollView>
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
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    habitName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    percentage: {
        fontSize: 14,
        color: '#888',
    },
    progressBarContainer: {
        height: 10,
        backgroundColor: '#F0F0F0',
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 5,
    },
    statCard: {
        backgroundColor: '#4A90E2',
        borderRadius: 15,
        padding: 20,
        marginTop: 10,
        alignItems: 'center',
    },
    statTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 10,
    },
    statText: {
        fontSize: 16,
        color: '#FFF',
        textAlign: 'center',
    },
});
