import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function OverviewScreen({ navigation, transactions }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.dateLabel}>Воскресенье, 18 июня</Text>
            <Text style={styles.greeting}>Доброе утро, Артём</Text>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color={COLORS.textGray} />
          </View>
        </View>

        {/* Баланс */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>Доступный баланс</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>↑ 8.4%</Text>
            </View>
          </View>
          <Text style={styles.balanceText}>47 260 ₽</Text>
        </View>

        {/* Движение средств */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.subTitle}>Движение средств</Text>
            <Text style={styles.dateLabel}>Июнь</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.dateLabel}>Доходы</Text>
              <Text style={[styles.statVal, { color: COLORS.success }]}>128 500 ₽</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.dateLabel}>Расходы</Text>
              <Text style={[styles.statVal, { color: COLORS.danger }]}>81 240 ₽</Text>
            </View>
          </View>
          <View style={styles.chartRow}>
            {[45, 70, 55, 85, 65, 95].map((height, idx) => (
              <View key={idx} style={[styles.bar, { height }]} />
            ))}
          </View>
        </View>

        {/* Последние операции */}
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Последние операции</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Операции')}>
            <Text style={styles.allLink}>Все</Text>
          </TouchableOpacity>
        </View>

        {transactions.slice(0, 3).map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.txCard}
            onPress={() => navigation.navigate('TransactionDetail', { item })}
          >
            <View>
              <Text style={styles.txTitle}>{item.title}</Text>
              <Text style={styles.txDate}>{item.category || 'Еда'} • {item.date}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <View style={styles.todayTag}>
                <Text style={styles.todayText}>Сегодня</Text>
              </View>
              <Text style={[styles.txAmount, item.amount > 0 && { color: COLORS.success }]}>
                {item.amount > 0 ? `+ ${item.amount} ₽` : `- ${Math.abs(item.amount)} ₽`}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('NewTransaction')}>
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingTop: 48, paddingBottom: 95 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  dateLabel: { fontSize: 12, color: COLORS.textGray },
  greeting: { fontSize: 20, fontWeight: '700', color: COLORS.textDark, marginTop: 2 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 18, marginBottom: 16, borderWidth: 1, borderColor: COLORS.border },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { fontSize: 13, color: COLORS.textGray },
  badge: { backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { color: COLORS.success, fontSize: 12, fontWeight: '700' },
  balanceText: { fontSize: 32, fontWeight: '700', color: COLORS.textDark, marginTop: 6 },
  subTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 12, marginBottom: 14 },
  statBox: { flex: 1, backgroundColor: COLORS.background, padding: 10, borderRadius: 10 },
  statVal: { fontSize: 16, fontWeight: '700', marginTop: 2 },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 95 },
  bar: { width: 32, backgroundColor: COLORS.primary, borderRadius: 6 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginBottom: 10 },
  allLink: { color: COLORS.primary, fontSize: 13, fontWeight: '600', marginBottom: 10 },
  txCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.white, padding: 15, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  txTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  txDate: { fontSize: 12, color: COLORS.textGray, marginTop: 4 },
  todayTag: { backgroundColor: COLORS.primaryLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginBottom: 4 },
  todayText: { color: COLORS.primary, fontSize: 10, fontWeight: '600' },
  txAmount: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', elevation: 4 },
});
