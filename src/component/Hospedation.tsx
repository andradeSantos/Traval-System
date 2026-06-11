import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useTravel } from '../context/TravelContext';
import { AccommodationType } from '../types/travel';
import { Ionicons } from '@expo/vector-icons';

interface AccommodationOption {
  type: AccommodationType;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  priceEstimate: number;
}

const ACCOMMODATIONS: AccommodationOption[] = [
  {
    type: 'Hotel',
    title: 'Hotel',
    description: 'Conforto e serviços inclusos no centro da cidade.',
    icon: 'business',
    priceEstimate: 250,
  },
  {
    type: 'Hostel',
    title: 'Albergue (Hostel)',
    description: 'Econômico e excelente para conhecer novas pessoas.',
    icon: 'people',
    priceEstimate: 80,
  },
  {
    type: 'Airbnb',
    title: 'Apartamento (Airbnb)',
    description: 'Privacidade e sensação de estar em casa.',
    icon: 'home',
    priceEstimate: 180,
  },
  {
    type: 'Resort',
    title: 'Resort Tudo Incluso',
    description: 'Lazer completo e luxo para relaxar sem preocupações.',
    icon: 'sunny',
    priceEstimate: 500,
  },
];

export default function Hospedation() {
  const { accommodation, setAccommodation } = useTravel();

  const handleSelect = (value: AccommodationType) => {
    setAccommodation(value);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Hospedagem</Text>
          <Text style={styles.subtitle}>
            Escolha o tipo de acomodação ideal para sua viagem e orçamento
          </Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Selecione a Acomodação</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={accommodation || ''}
              onValueChange={(itemValue) => {
                if (itemValue) {
                  handleSelect(itemValue as AccommodationType);
                } else {
                  setAccommodation(null);
                }
              }}
              style={styles.picker}
              dropdownIconColor="#3B82F6"
              mode="dropdown"
            >
              <Picker.Item label="Escolha uma opção..." value="" color="#9CA3AF" />
              {ACCOMMODATIONS.map((item) => (
                <Picker.Item key={item.type} label={item.title} value={item.type} color="#1A1C20" />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.cardsContainer}>
          <Text style={styles.sectionTitle}>Opções Disponíveis</Text>
          {ACCOMMODATIONS.map((item) => {
            const isSelected = accommodation === item.type;

            return (
              <TouchableOpacity
                key={item.type}
                style={[styles.card, isSelected && styles.selectedCard]}
                onPress={() => handleSelect(item.type)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, isSelected && styles.selectedIconContainer]}>
                  <Ionicons
                    name={item.icon}
                    size={24}
                    color={isSelected ? '#fff' : '#3B82F6'}
                  />
                </View>
                <View style={styles.infoContainer}>
                  <Text style={[styles.cardTitle, isSelected && styles.selectedCardTitle]}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardDescription}>{item.description}</Text>
                  <Text style={styles.cardPrice}>Custo médio: R$ {item.priceEstimate}/noite</Text>
                </View>
                {isSelected && (
                  <View style={styles.badge}>
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 1,
    paddingBottom: 10,
  },
  header: {
    marginBottom: 24,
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
  formGroup: {
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9ECF0',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    ...Platform.select({
      ios: {
        height: 180,
      },
      android: {
        height: 55,
        justifyContent: 'center',
      },
    }),
  },
  picker: {
    width: '100%',
    ...Platform.select({
      ios: {
        height: 200,
      },
      android: {
        height: 55,
      },
    }),
  },
  cardsContainer: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E9ECF0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  selectedCard: {
    borderColor: '#3B82F6',
    borderWidth: 2,
    backgroundColor: '#EFF6FF',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  selectedIconContainer: {
    backgroundColor: '#3B82F6',
  },
  infoContainer: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1C20',
  },
  selectedCardTitle: {
    color: '#1E40AF',
  },
  cardDescription: {
    fontSize: 12,
    color: '#6E7682',
    marginTop: 2,
    lineHeight: 16,
  },
  cardPrice: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: '600',
    marginTop: 4,
  },
  badge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
