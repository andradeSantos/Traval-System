import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { useTravel } from '../context/TravelContext';
import { Ionicons } from '@expo/vector-icons';

export default function Budget() {
  const { budget, setBudget } = useTravel();

  const formatBRL = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getBudgetCatalog = (val: number) => {
    if (val < 5000) {
      return {
        title: 'Mochileiro Econômico',
        desc: 'Ideal para quem busca explorar gastando pouco. Foco em acomodações simples e experiências locais acessíveis.',
        color: '#10B981',
      };
    } else if (val < 12000) {
      return {
        title: 'Viajante Conforto',
        desc: 'Equilíbrio perfeito entre custo e benefício. Hotéis bem avaliados, refeições completas e passeios turísticos clássicos.',
        color: '#3B82F6',
      };
    } else {
      return {
        title: 'Explorador Premium',
        desc: 'Para quem não abre mão do luxo. Resorts de alto nível, gastronomia de ponta e experiências exclusivas personalizadas.',
        color: '#8B5CF6',
      };
    }
  };

  const budgetStyle = getBudgetCatalog(budget);

  const shortcuts = [2000, 5000, 10000, 15000, 20000];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Orçamento</Text>
        <Text style={styles.subtitle}>
          Defina o limite máximo de gastos planejados para sua viagem
        </Text>
      </View>

      <View style={styles.content}>
        <View style={[styles.budgetCard, { borderColor: budgetStyle.color }]}>
          <Text style={styles.cardHeader}>Limite Planejado</Text>
          <Text style={[styles.budgetText, { color: budgetStyle.color }]}>
            {formatBRL(budget)}
          </Text>
          <View style={styles.styleBadgeContainer}>
            <View style={[styles.styleBadge, { backgroundColor: budgetStyle.color + '15' }]}>
              <Text style={[styles.styleBadgeText, { color: budgetStyle.color }]}>
                {budgetStyle.title}
              </Text>
            </View>
          </View>
          <Text style={styles.cardDesc}>{budgetStyle.desc}</Text>
        </View>

        <View style={styles.sliderContainer}>
          <View style={styles.rangeLabels}>
            <Text style={styles.rangeText}>Min: R$ 1.000</Text>
            <Text style={styles.rangeText}>Máx: R$ 20.000</Text>
          </View>

          <Slider
            style={styles.slider}
            minimumValue={1000}
            maximumValue={20000}
            step={250}
            value={budget}
            onValueChange={(val) => setBudget(val)}
            minimumTrackTintColor={budgetStyle.color}
            maximumTrackTintColor="#E1E5EB"
            thumbTintColor={budgetStyle.color}
          />
        </View>

        <View style={styles.shortcutsSection}>
          <Text style={styles.shortcutsTitle}>Atalhos Rápidos</Text>
          <View style={styles.shortcutsContainer}>
            {shortcuts.map((val) => (
              <TouchableOpacity
                key={val}
                style={[
                  styles.shortcutButton,
                  budget === val && {
                    backgroundColor: budgetStyle.color,
                    borderColor: budgetStyle.color,
                  },
                ]}
                onPress={() => setBudget(val)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.shortcutText,
                    budget === val && styles.shortcutTextActive,
                  ]}
                >
                  {val >= 1000 ? `R$ ${val / 1000}k` : `R$ ${val}`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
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
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  budgetCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    borderWidth: 2,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 30,
  },
  cardHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  budgetText: {
    fontSize: 36,
    fontWeight: '800',
    marginVertical: 12,
  },
  styleBadgeContainer: {
    marginBottom: 16,
  },
  styleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 50,
  },
  styleBadgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  cardDesc: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 18,
  },
  sliderContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9ECF0',
    marginBottom: 30,
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rangeText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  shortcutsSection: {
    marginTop: 10,
  },
  shortcutsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
  },
  shortcutsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shortcutButton: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E9ECF0',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  shortcutText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4B5563',
  },
  shortcutTextActive: {
    color: '#fff',
  },
});
