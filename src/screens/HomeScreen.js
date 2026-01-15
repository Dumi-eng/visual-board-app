import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.header}>Visual Board</Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Focus of the Day</Text>
                    <Text style={styles.cardText}>Complete the project proposal.</Text>
                </View>

                <View style={styles.grid}>
                    <TouchableOpacity style={[styles.gridItem, { backgroundColor: '#4A90E2' }]} onPress={() => navigation.navigate('Goals')}>
                        <Text style={styles.gridText}>Smart Goals</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.gridItem, { backgroundColor: '#50E3C2' }]} onPress={() => navigation.navigate('Plan')}>
                        <Text style={styles.gridText}>Plan</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.gridItem, { backgroundColor: '#FF6F61' }]} onPress={() => navigation.navigate('Tracker')}>
                        <Text style={styles.gridText}>Tracker</Text>
                    </TouchableOpacity>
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
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#4A90E2',
        marginBottom: 10,
    },
    cardText: {
        fontSize: 16,
        color: '#555',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridItem: {
        width: '48%',
        height: 120,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    gridText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
