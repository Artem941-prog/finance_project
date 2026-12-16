import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../theme';

const CATEGORIES = [
  { name: 'Продукты', spent: 34500, color: COLORS.primary },
  { name: 'Транспорт', spent: 18200, color: COLORS.warning },
  { name: 'Кафе и рестораны', spent: 16400, color: COLORS.success },
  { name: 'Дом и связь', spent: 12140, color: COLORS.danger },
];

export default function AnalyticsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Аналитика</Text>
      <Text style={styles.period}>Июнь 2025</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Общие расходы за месяц</Text>
        <Text style={styles.total}>81 240 ₽</Text>

        <Text style={styles.subHeader}>Траты по неделям</Text>
        <View style={styles.bars}>
          {[55, 85, 45, 95].map((h, i) => (
            <View key={i} style={styles.barWrap}>
              <View style={[styles.bar, { height: h }]} />
              <Text style={styles.barLabel}>{i + 1} нед.</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>По категориям</Text>
      {CATEGORIES.map((cat) => (
        <View key={cat.name} style={styles.catRow}>
          <View style={styles.catInfo}>
            <View style={[styles.dot, { backgroundColor: cat.color }]} />
            <Text style={styles.catName}>{cat.name}</Text>
          </View>
          <Text style={styles.catAmount}>{cat.spent.toLocaleString('ru-RU')} ₽</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20, paddingTop: 50 },
  header: { fontSize: 22, fontWeight: '700', color: COLORS.textDark },
  period: { fontSize: 14, color: COLORS.textGray, marginBottom: 16 },
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border },
  label: { fontSize: 13, color: COLORS.textGray },
  total: { fontSize: 30, fontWeight: '700', color: COLORS.textDark, marginVertical: 6 },
  subHeader: { fontSize: 14, fontWeight: '600', color: COLORS.textDark, marginTop: 14, marginBottom: 12 },
  bars: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 115 },
  barWrap: { alignItems: 'center' },
  bar: { width: 36, backgroundColor: COLORS.primary, borderRadius: 8 },
  barLabel: { fontSize: 12, color: COLORS.textGray, marginTop: 6 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginBottom: 12 },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.white, padding: 16, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  catInfo: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  catName: { fontSize: 15, fontWeight: '500', color: COLORS.textDark },
  catAmount: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
});
