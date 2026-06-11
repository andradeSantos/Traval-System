import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Switch,
  ScrollView,
} from 'react-native';
import { useTravel } from '../context/TravelContext';
import { PreferencesState } from '../types/travel';
import { Ionicons } from '@expo/vector-icons';

interface PreferenceItem {
  key: keyof PreferencesState;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconBgColor: string;
}

const PREFERENCE_ITEMS: PreferenceItem[] = [
  {
    key: 'breakfast',
    title: 'Café da Manhã Incluso',
    description: 'Inicie os dias de viagem sem se preocupar com a primeira refeição.',
    icon: 'cafe',
    iconBgColor: '#F59E0B',
  },
  {
    key: 'pool',
    title: 'Piscina Disponível',
    description: 'Aproveite momentos de relaxamento e lazer na água.',
    icon: 'water',
    iconBgColor: '#3B82F6',
  },
  {
    key: 'gym',
    title: 'Academia / Fitness',
    description: 'Mantenha sua rotina de treinos ativa durante o período de viagem.',
    icon: 'barbell',
    iconBgColor: '#8B5CF6',
  },
  {
    key: 'petFriendly',
    title: 'Aceita Pets (Pet Friendly)',
    description: 'Viaje tranquilo na companhia do seu melhor amigo de quatro patas.',
    icon: 'paw',
    iconBgColor: '#10B981',
  },
];

export default function Preference() {
  const { preferences, togglePreference } = useTravel();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Preferências</Text>
          <Text style={styles.subtitle}>
            Personalize sua estadia selecionando comodidades essenciais para você
          </Text>
        </View>

        <View style={styles.menuContainer}>
          {PREFERENCE_ITEMS.map((item, index) => {
            const isLast = index === PREFERENCE_ITEMS.length - 1;
            const isEnabled = preferences[item.key];

            return (
              <View key={item.key}>
                <View style={styles.menuItem}>
                  <View style={[styles.iconContainer, { backgroundColor: item.iconBgColor }]}>
                    <Ionicons name={item.icon} size={20} color="#fff" />
                  </View>

                  <View style={styles.infoContainer}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <Text style={styles.itemDescription}>{item.description}</Text>
                  </View>

                  <Switch
                    trackColor={{ false: '#E5E7EB', true: '#3B82F6' }}
                    thumbColor={isEnabled ? '#fff' : '#F4F4F5'}
                    ios_backgroundColor="#E5E7EB"
                    onValueChange={() => togglePreference(item.key)}
                    value={isEnabled}
                  />
                </View>
                {!isLast && <View style={styles.divider} />}
              </View>
            );
          })}
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="information-circle-outline" size={24} color="#3B82F6" style={styles.tipIcon} />
          <View style={styles.tipTextContainer}>
            <Text style={styles.tipTitle}>Por que selecionar preferências?</Text>
            <Text style={styles.tipDesc}>
              Ajustamos as estimativas de custos da viagem baseados nas comodidades ativadas, fornecendo a você um planejamento financeiro mais realista.
            </Text>
          </View>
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
    paddingTop: 20,
    paddingBottom: 40,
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
  menuContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E9ECF0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
    paddingRight: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1C20',
  },
  itemDescription: {
    fontSize: 11,
    color: '#6E7682',
    marginTop: 3,
    lineHeight: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  tipCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  tipIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  tipTextContainer: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E40AF',
  },
  tipDesc: {
    fontSize: 12,
    color: '#1E3A8A',
    marginTop: 4,
    lineHeight: 16,
  },
});
