import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function PlanScreen() {
    const [plans, setPlans] = useState([
        { id: '1', task: 'Research Market', date: '2026-01-20', completed: false },
        { id: '2', task: 'Draft Proposal', date: '2026-01-22', completed: false },
    ]);
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
        if (newTask) {
            setPlans([...plans, { id: Date.now().toString(), task: newTask, date: 'Today', completed: false }]);
            setNewTask('');
        }
    };

    const toggleComplete = (id) => {
        setPlans(plans.map(p => p.id === id ? { ...p, completed: !p.completed } : p));
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => toggleComplete(item.id)}>
            <Ionicons
                name={item.completed ? "checkbox" : "square-outline"}
                size={24}
                color={item.completed ? "#50E3C2" : "#ccc"}
            />
            <View style={styles.itemTextContainer}>
                <Text style={[styles.itemText, item.completed && styles.itemCompleted]}>{item.task}</Text>
                <Text style={styles.itemDate}>{item.date}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.header}>Plan</Text>

                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        placeholder="Add a new task..."
                        value={newTask}
                        onChangeText={setNewTask}
                    />
                    <TouchableOpacity style={styles.addButton} onPress={addTask}>
                        <Ionicons name="add" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={plans}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    style={styles.list}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    inputRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        backgroundColor: '#FFF',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        marginRight: 10,
        elevation: 2,
    },
    addButton: {
        backgroundColor: '#50E3C2',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
    },
    list: {
        flex: 1,
    },
    item: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 2,
    },
    itemTextContainer: {
        marginLeft: 15,
    },
    itemText: {
        fontSize: 16,
        color: '#333',
    },
    itemCompleted: {
        textDecorationLine: 'line-through',
        color: '#AAA',
    },
    itemDate: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
});
