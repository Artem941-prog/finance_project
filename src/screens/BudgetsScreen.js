import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { COLORS } from '../theme';

export default function BudgetsScreen() {
  const [limits, setLimits] = useState([
    { name: 'Продукты', spent: 25180, limit: 32000, color: COLORS.primary },
    { name: 'Транспорт', spent: 17870, limit: 20000, color: COLORS.warning },
    { name: 'Подписки', spent: 4890, limit: 9000, color: COLORS.primary },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLimit, setNewLimit] = useState('');

  const handleAddLimit = () => {
    if (!newName || !newLimit) return;
    setLimits([...limits, { name: newName, spent: 0, limit: Number(newLimit), color: COLORS.primary }]);
    setNewName('');
    setNewLimit('');
    setModalVisible(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Бюджеты</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.label}>Потрачено в июне</Text>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <Text style={styles.total}>81 240 ₽</Text>
          <Text style={styles.label}>из 120 000 ₽</Text>
        </View>
        <Text style={styles.sub}>Осталось 38 760 ₽</Text>
      </View>

      <Text style={styles.sectionTitle}>Лимиты по категориям</Text>
      {limits.map((item, index) => {
        const percent = Math.min((item.spent / item.limit) * 100, 100);
        return (
          <View key={index} style={styles.limitCard}>
            <View style={styles.row}>
              <Text style={styles.catName}>{item.name}</Text>
              <Text style={styles.numbers}>
                {item.spent.toLocaleString('ru-RU')} ₽ из {item.limit.toLocaleString('ru-RU')} ₽
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${percent}%`, backgroundColor: item.color }]} />
            </View>
          </View>
        );
      })}

      <TouchableOpacity style={styles.createBtn} onPress={() => setModalVisible(true)}>
        <Text style={styles.createBtnText}>Создать лимит</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Новый лимит</Text>
            <TextInput style={styles.input} placeholder="Категория (например: Кафе)" value={newName} onChangeText={setNewName} />
            <TextInput style={styles.input} placeholder="Сумма лимита (₽)" keyboardType="numeric" value={newLimit} onChangeText={setNewLimit} />
            <TouchableOpacity style={styles.primaryBtn} onPress={handleAddLimit}>
              <Text style={styles.primaryBtnText}>Сохранить</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20, paddingTop: 48 },
  header: { fontSize: 22, fontWeight: '700', color: COLORS.textDark, marginBottom: 16 },
  summaryCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 18, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border },
  label: { fontSize: 13, color: COLORS.textGray },
  total: { fontSize: 28, fontWeight: '700', color: COLORS.textDark, marginVertical: 6 },
  sub: { fontSize: 13, color: COLORS.success, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginBottom: 12 },
  limitCard: { backgroundColor: COLORS.white, padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  catName: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  numbers: { fontSize: 12, color: COLORS.textGray },
  track: { height: 8, backgroundColor: COLORS.border, borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  createBtn: { backgroundColor: COLORS.primaryLight, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10, marginBottom: 40 },
  createBtnText: { color: COLORS.primary, fontSize: 15, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.75)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  sheetTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: 14 },
  input: { backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 14, marginBottom: 12 },
  primaryBtn: { backgroundColor: COLORS.primary, padding: 15, borderRadius: 12, alignItems: 'center' },
  primaryBtnText: { color: COLORS.white, fontWeight: '600' },
});
