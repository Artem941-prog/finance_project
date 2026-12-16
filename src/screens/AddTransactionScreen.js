import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function AddTransactionScreen({ navigation, onAdd }) {
  const [type, setType] = useState('expense'); // 'expense' | 'income'
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('2450');
  const [category, setCategory] = useState('Продукты');

  const handleSave = () => {
    if (!amount) return;
    const numeric = Math.abs(Number(amount));
    onAdd({
      id: Date.now().toString(),
      title: title || (type === 'expense' ? category : 'Зачисление'),
      amount: type === 'expense' ? -numeric : numeric,
      category,
      date: 'Сегодня, 18 июня',
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Новая операция</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={COLORS.textGray} />
        </TouchableOpacity>
      </View>

      {/* Переключатель Расход / Доход */}
      <View style={styles.typeRow}>
        <TouchableOpacity
          style={[styles.typeBtn, type === 'expense' && styles.typeActive]}
          onPress={() => setType('expense')}
        >
          <Text style={[styles.typeText, type === 'expense' && { color: COLORS.white }]}>Расход</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.typeBtn, type === 'income' && styles.typeActive]}
          onPress={() => setType('income')}
        >
          <Text style={[styles.typeText, type === 'income' && { color: COLORS.white }]}>Доход</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Сумма</Text>
      <TextInput
        style={styles.input}
        placeholder="2 450 ₽"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Название / Заметка</Text>
      <TextInput
        style={styles.input}
        placeholder="Например: Супермаркет «Лента»"
        value={title}
        onChangeText={setTitle}
      />

      <View style={styles.rowTwo}>
        <View style={styles.boxHalf}>
          <Text style={styles.label}>Категория</Text>
          <Text style={styles.valText}>{category}</Text>
        </View>
        <View style={styles.boxHalf}>
          <Text style={styles.label}>Дата</Text>
          <Text style={styles.valText}>18 июня</Text>
        </View>
      </View>

      <View style={styles.accountBox}>
        <Text style={styles.label}>Счёт</Text>
        <Text style={styles.valText}>Основная карта •• 2841</Text>
      </View>

      <TouchableOpacity
        style={styles.scanBtn}
        onPress={() =>
          navigation.navigate('ReceiptScanner', {
            onScanned: (data) => {
              setTitle(data.title);
              setAmount(data.amount);
              setCategory(data.category);
            },
          })
        }
      >
        <Ionicons name="scan-outline" size={18} color={COLORS.primary} style={{ marginRight: 8 }} />
        <Text style={styles.scanBtnText}>Сканировать чек</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnPrimary} onPress={handleSave}>
        <Text style={styles.btnText}>Сохранить операцию</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, padding: 22, paddingTop: 50 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  header: { fontSize: 22, fontWeight: '700', color: COLORS.textDark },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  typeBtn: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.background },
  typeActive: { backgroundColor: COLORS.primary },
  typeText: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  label: { fontSize: 12, color: COLORS.textGray, marginBottom: 6 },
  input: { backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 14 },
  rowTwo: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  boxHalf: { flex: 1, backgroundColor: COLORS.background, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  accountBox: { backgroundColor: COLORS.background, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, marginBottom: 16 },
  valText: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  scanBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.primaryLight, padding: 14, borderRadius: 12, marginBottom: 10 },
  scanBtnText: { color: COLORS.primary, fontSize: 15, fontWeight: '600' },
  btnPrimary: { backgroundColor: COLORS.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
});
