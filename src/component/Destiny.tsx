import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Image,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
} from 'react-native';
import { useTravel } from '../context/TravelContext';
import { Destination } from '../types/travel';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const DESTINATIONS: Destination[] = [
    {
        id: '1',
        name: 'Paris',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
        baseCostPerDay: 450,
    },
    {
        id: '2',
        name: 'Rome',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80',
        baseCostPerDay: 400,
    },
    {
        id: '3',
        name: 'Lisbon',
        image: 'https://plus.unsplash.com/premium_photo-1677344289076-b4e8d7325e94?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        baseCostPerDay: 350,
    },
    {
        id: '4',
        name: 'Tokyo',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1194&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        baseCostPerDay: 500,
    },
    {
        id: '5',
        name: 'New York',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80',
        baseCostPerDay: 600,
    },
];

export default function Destiny() {
    const { destination: selectedDestination, setDestination } = useTravel();

    const handleSelect = (item: Destination) => {
        setDestination(item);
    };

    const renderItem = ({ item }: { item: Destination }) => {
        const isSelected = selectedDestination?.id === item.id;

        return (
            <View style={[styles.card, isSelected && styles.selectedCard]}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.infoContainer}>
                    <View>
                        <Text style={styles.destinationName}>{item.name}</Text>
                        <Text style={styles.costText}>
                            Custo estimado: R$ {item.baseCostPerDay}/dia
                        </Text>
                    </View>
                    <TouchableOpacity
                        style={[styles.selectButton, isSelected && styles.selectedButton]}
                        onPress={() => handleSelect(item)}
                        activeOpacity={0.7}
                    >
                        {isSelected ? (
                            <View style={styles.buttonContent}>
                                <Ionicons name="checkmark-circle" size={18} color="#fff" />
                                <Text style={styles.buttonTextSelected}> Selecionado</Text>
                            </View>
                        ) : (
                            <Text style={styles.buttonText}>Selecionar</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Destinos</Text>
                <Text style={styles.subtitle}>Escolha o destino perfeito para a sua próxima aventura</Text>
            </View>
            <FlatList
                data={DESTINATIONS}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A1C20',
    },
    subtitle: {
        fontSize: 14,
        color: '#6E7682',
        marginTop: 4,
        lineHeight: 20,
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 30,
        paddingTop: 10,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#E9ECF0',
    },
    selectedCard: {
        borderColor: '#3B82F6',
        borderWidth: 2,
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 6,
    },
    image: {
        width: '100%',
        height: 180,
        backgroundColor: '#E1E5EB',
    },
    infoContainer: {
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    destinationName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1C20',
    },
    costText: {
        fontSize: 12,
        color: '#6E7682',
        marginTop: 4,
    },
    selectButton: {
        backgroundColor: '#3B82F6',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedButton: {
        backgroundColor: '#10B981',
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    buttonTextSelected: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
});
