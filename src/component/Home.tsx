import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useTravel } from '../context/TravelContext';
import { Ionicons } from '@expo/vector-icons';

export default function Home() {
  const {
    destination,
    accommodation,
    budget,
    days,
    setDays,
    preferences,
  } = useTravel();

  const getAccommodationCost = () => {
    switch (accommodation) {
      case 'Hostel':
        return 80;
      case 'Airbnb':
        return 180;
      case 'Hotel':
        return 250;
      case 'Resort':
        return 500;
      default:
        return 0;
    }
  };

  const getPreferencesCost = () => {
    let dailyExtra = 0;
    let singleExtra = 0;

    if (preferences.breakfast) dailyExtra += 30;
    if (preferences.pool) dailyExtra += 40;
    if (preferences.gym) dailyExtra += 20;
    if (preferences.petFriendly) singleExtra += 100;

    return { dailyExtra, singleExtra };
  };

  const accommodationCostPerDay = getAccommodationCost();
  const destinationCostPerDay = destination ? destination.baseCostPerDay : 0;
  const { dailyExtra, singleExtra } = getPreferencesCost();

  const totalCostPerDay = destinationCostPerDay + accommodationCostPerDay + dailyExtra;
  const totalEstimatedCost = totalCostPerDay * days + singleExtra;

  const isOverBudget = totalEstimatedCost > budget;

  const formatBRL = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const incrementDays = () => {
    if (days < 30) setDays(days + 1);
  };

  const decrementDays = () => {
    if (days > 1) setDays(days - 1);
  };

  const activePrefsList = [];
  if (preferences.breakfast) activePrefsList.push({ name: 'Café Incluso', icon: 'cafe-outline' });
  if (preferences.pool) activePrefsList.push({ name: 'Piscina', icon: 'water-outline' });
  if (preferences.gym) activePrefsList.push({ name: 'Academia', icon: 'barbell-outline' });
  if (preferences.petFriendly) activePrefsList.push({ name: 'Pet Friendly', icon: 'paw-outline' });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.appSubtitle}>Bem-vindo ao seu</Text>
            <Text style={styles.appTitle}>Travel Planner</Text>

          </View>
          <TouchableOpacity style={styles.avatarButton}>
            <View style={styles.avatar}>
              <Ionicons name="person-circle-outline" size={36} color="#3B82F6" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={[styles.summaryCard, isOverBudget ? styles.cardOverBudget : styles.cardInBudget]}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Resumo Financeiro</Text>
            <View style={[styles.statusBadge, isOverBudget ? styles.badgeOver : styles.badgeIn]}>
              <Text style={[styles.statusText, isOverBudget ? styles.textOver : styles.textIn]}>
                {isOverBudget ? 'Acima do limite' : 'Dentro da meta'}
              </Text>
            </View>
          </View>

          <View style={styles.costRow}>
            <View>
              <Text style={styles.costLabel}>Orçamento Planejado</Text>
              <Text style={styles.budgetValue}>{formatBRL(budget)}</Text>
            </View>
            <View style={styles.dividerVertical} />
            <View>
              <Text style={styles.costLabel}>Custo Estimado</Text>
              <Text style={[styles.estimatedValue, isOverBudget ? styles.textWarning : styles.textSuccess]}>
                {formatBRL(totalEstimatedCost)}
              </Text>
            </View>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${Math.min((totalEstimatedCost / budget) * 100, 100)}%`,
                    backgroundColor: isOverBudget ? '#EF4444' : '#10B981',
                  },
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressPctText}>
                {Math.round((totalEstimatedCost / budget) * 100)}% do orçamento
              </Text>
            </View>
          </View>

          <Text style={styles.statusAdvice}>
            {isOverBudget
              ? ' Os custos estimados ultrapassam seu orçamento! Considere alterar o tipo de hospedagem ou reduzir as preferências ativas.'
              : ' Planejamento perfeito! O custo estimado cabe perfeitamente na sua carteira de viagem.'}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Detalhes do Roteiro</Text>

        <View style={styles.detailCard}>
          <View style={styles.detailRow}>
            <View style={styles.detailIconBg}>
              <Ionicons name="map" size={24} color="#3B82F6" />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Destino</Text>
              <Text style={styles.detailValue}>
                {destination ? destination.name : 'Nenhum destino selecionado'}
              </Text>
            </View>
            {destination && (
              <Image source={{ uri: destination.image }} style={styles.thumbnail} />
            )}
          </View>

          <View style={styles.dividerHorizontal} />
          <View style={styles.detailRow}>
            <View style={styles.detailIconBg}>
              <Ionicons name="bed" size={24} color="#3B82F6" />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Acomodação</Text>
              <Text style={styles.detailValue}>
                {accommodation ? accommodation : 'Nenhuma acomodação selecionada'}
              </Text>
            </View>
          </View>

          <View style={styles.dividerHorizontal} />
          <View style={styles.detailRow}>
            <View style={styles.detailIconBg}>
              <Ionicons name="calendar" size={24} color="#3B82F6" />
            </View>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Duração da Viagem</Text>
              <Text style={styles.detailValue}>{days} dias</Text>
            </View>
            <View style={styles.stepper}>
              <TouchableOpacity onPress={decrementDays} style={styles.stepperButton} activeOpacity={0.6}>
                <Text style={styles.stepperText}>-</Text>
              </TouchableOpacity>
              <View style={styles.stepperValueContainer}>
                <Text style={styles.stepperValue}>{days}</Text>
              </View>
              <TouchableOpacity onPress={incrementDays} style={styles.stepperButton} activeOpacity={0.6}>
                <Text style={styles.stepperText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Comodidades Escolhidas</Text>
        <View style={styles.preferencesCard}>
          {activePrefsList.length > 0 ? (
            <View style={styles.preferencesGrid}>
              {activePrefsList.map((pref, idx) => (
                <View key={idx} style={styles.preferenceTag}>
                  <Ionicons name={pref.icon as any} size={16} color="#1E40AF" style={styles.prefTagIcon} />
                  <Text style={styles.preferenceTagText}>{pref.name}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.noPreferencesContainer}>
              <Ionicons name="shield-checkmark" size={28} color="#9CA3AF" />
              <Text style={styles.noPreferencesText}>Nenhuma preferência ou comodidade ativada.</Text>
            </View>
          )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#6E7682',
    fontWeight: '600',
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1C20',
  },
  avatarButton: {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 2,
    borderWidth: 1,
    borderColor: '#E9ECF0',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardInBudget: {
    backgroundColor: '#fff',
    borderColor: '#E2E8F0',
  },
  cardOverBudget: {
    backgroundColor: '#FFF5F5',
    borderColor: '#FCA5A5',
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1C20',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeIn: {
    backgroundColor: '#D1FAE5',
  },
  badgeOver: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textIn: {
    color: '#065F46',
  },
  textOver: {
    color: '#991B1B',
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
  },
  costLabel: {
    fontSize: 11,
    color: '#6E7682',
    fontWeight: '600',
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: 4,
  },
  budgetValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1C20',
    textAlign: 'center',
  },
  estimatedValue: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  textSuccess: {
    color: '#10B981',
  },
  textWarning: {
    color: '#EF4444',
  },
  dividerVertical: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E7EB',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabels: {
    marginTop: 6,
    alignItems: 'flex-end',
  },
  progressPctText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '600',
  },
  statusAdvice: {
    fontSize: 12,
    color: '#4B5563',
    lineHeight: 18,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#374151',
    marginBottom: 12,
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9ECF0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailIconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  detailInfo: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1C20',
    marginTop: 2,
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#E1E5EB',
  },
  dividerHorizontal: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 2,
  },
  stepperButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  stepperText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  stepperValueContainer: {
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  preferencesCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E9ECF0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  preferencesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: -4,
  },
  preferenceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 50,
    paddingVertical: 8,
    paddingHorizontal: 14,
    margin: 4,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  prefTagIcon: {
    marginRight: 6,
  },
  preferenceTagText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E40AF',
  },
  noPreferencesContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  noPreferencesText: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
});
