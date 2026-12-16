import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function TransactionsScreen({ navigation, transactions }) {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('all'); // 'all' | 'expense' | 'income'
  const [offline, setOffline] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [selectedCat, setSelectedCat] = useState('Все');

  const filtered = transactions.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesTab =
      tab === 'all' ? true : tab === 'expense' ? item.amount < 0 : item.amount > 0;
    const matchesCat = selectedCat === 'Все' ? true : item.category === selectedCat;
    return matchesSearch && matchesTab && matchesCat;
  });

  if (offline) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Операции</Text>
        <View style={styles.centerBox}>
          <View style={styles.offlineIcon}>
            <Text style={{ color: COLORS.white, fontSize: 22, fontWeight: '700' }}>!</Text>
          </View>
          <Text style={styles.emptyTitle}>Нет подключения</Text>
          <Text style={styles.emptySub}>Проверьте интернет и попробуйте обновить операции.</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setOffline(false)}>
            <Text style={styles.primaryBtnText}>Повторить загрузку</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Операции</Text>
        <TouchableOpacity onPress={() => setOffline(true)}>
          <Ionicons name="cloud-offline-outline" size={20} color={COLORS.textGray} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.textGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Поиск операций"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterModal(true)}>
          <Ionicons name="options-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Чипы Все / Расходы / Доходы */}
      <View style={styles.chipsRow}>
        {[
          { key: 'all', label: 'Все' },
          { key: 'expense', label: 'Расходы' },
          { key: 'income', label: 'Доходы' },
        ].map((c) => (
          <TouchableOpacity
            key={c.key}
            style={[styles.chip, tab === c.key && styles.chipActive]}
            onPress={() => setTab(c.key)}
          >
            <Text style={[styles.chipText, tab === c.key && { color: COLORS.white }]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.length === 0 ? (
        <View style={styles.centerBox}>
          <View style={styles.emptyIcon}>
            <Ionicons name="receipt-outline" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.emptyTitle}>Пока нет операций</Text>
          <Text style={styles.emptySub}>Добавьте первый доход или расход, чтобы увидеть историю</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('NewTransaction')}>
            <Text style={styles.primaryBtnText}>Добавить операцию</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('TransactionDetail', { item })}
            >
              <View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.date}>{item.category || 'Еда'} • {item.date}</Text>
              </View>
              <Text style={[styles.amount, item.amount > 0 && { color: COLORS.success }]}>
                {item.amount > 0 ? `+ ${item.amount} ₽` : `- ${Math.abs(item.amount)} ₽`}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Шторка фильтров из макета */}
      <Modal visible={filterModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.headerRow}>
              <Text style={styles.sheetTitle}>Фильтры</Text>
              <TouchableOpacity onPress={() => setFilterModal(false)}>
                <Ionicons name="close" size={22} color={COLORS.textGray} />
              </TouchableOpacity>
            </View>
            <Text style={styles.filterLabel}>Категории</Text>
            <View style={styles.chipsRow}>
              {['Все', 'Продукты', 'Транспорт', 'Дом'].map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.chip, selectedCat === cat && styles.chipActive]}
                  onPress={() => setSelectedCat(cat)}
                >
                  <Text style={[styles.chipText, selectedCat === cat && { color: COLORS.white }]}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => setFilterModal(false)}>
              <Text style={styles.primaryBtnText}>Показать {filtered.length} операций</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setSelectedCat('Все'); setTab('all'); }} style={{ marginTop: 12, alignItems: 'center' }}>
              <Text style={{ color: COLORS.primary, fontWeight: '600' }}>Сбросить фильтры</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20, paddingTop: 48 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  header: { fontSize: 22, fontWeight: '700', color: COLORS.textDark },
  searchRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 12, paddingHorizontal: 12, borderWidth: 1, borderColor: COLORS.border },
  searchInput: { flex: 1, padding: 11, fontSize: 14 },
  filterBtn: { width: 46, backgroundColor: COLORS.white, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  chipsRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.white, padding: 15, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  title: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  date: { fontSize: 12, color: COLORS.textGray, marginTop: 4 },
  amount: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  centerBox: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 40 },
  emptyIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  offlineIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.danger, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark },
  emptySub: { fontSize: 13, color: COLORS.textGray, textAlign: 'center', marginVertical: 8, paddingHorizontal: 20 },
  primaryBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.75)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  sheetTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark },
  filterLabel: { fontSize: 13, color: COLORS.textGray, marginBottom: 8 },
});
