import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function TransactionDetailScreen({ route, navigation, onDelete }) {
  const { item } = route.params;
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleConfirmDelete = () => {
    setConfirmVisible(false);
    onDelete(item.id);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textDark} />
          <Text style={styles.header}>Детали операции</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Карточка суммы */}
        <View style={styles.card}>
          <Text style={styles.catBadge}>{item.category || 'Еда и продукты'}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={[styles.amount, item.amount > 0 && { color: COLORS.success }]}>
            {item.amount > 0 ? `+ ${item.amount.toLocaleString('ru-RU')} ₽` : `- ${Math.abs(item.amount).toLocaleString('ru-RU')} ₽`}
          </Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        {/* Таблица деталей */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Категория</Text>
            <Text style={styles.detailVal}>{item.category || 'Еда и напитки'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Счёт</Text>
            <Text style={styles.detailVal}>Основная карта •• 2841</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Способ оплаты</Text>
            <Text style={styles.detailVal}>Apple Pay</Text>
          </View>
          <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.detailLabel}>Заметка</Text>
            <Text style={styles.detailVal}>{item.note || 'Кофе перед лекцией'}</Text>
          </View>
        </View>

        {/* Превью чека */}
        <View style={styles.card}>
          <Text style={styles.receiptLabel}>Чек receipt_0618.jpg</Text>
          <View style={styles.receiptBox}>
            <Text style={styles.receiptText}>COFFEE CORNER</Text>
            <Text style={styles.receiptText}>Капучино   240 ₽</Text>
            <Text style={styles.receiptText}>Круассан    240 ₽</Text>
            <Text style={[styles.receiptText, { fontWeight: '700', marginTop: 4 }]}>Итого: 480 ₽</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.editBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.editBtnText}>Изменить</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={() => setConfirmVisible(true)}>
          <Text style={styles.deleteBtnText}>Удалить операцию</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Модальное окно подтверждения удаления из макета */}
      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.dialog}>
            <View style={styles.warnIcon}>
              <Text style={{ color: COLORS.white, fontWeight: '700', fontSize: 18 }}>!</Text>
            </View>
            <Text style={styles.dialogTitle}>Удалить операцию?</Text>
            <Text style={styles.dialogSub}>
              Запись «{item.title}» будет удалена без возможности восстановления.
            </Text>
            <View style={styles.dialogActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setConfirmVisible(false)}>
                <Text style={styles.cancelBtnText}>Отмена</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmDelBtn} onPress={handleConfirmDelete}>
                <Text style={styles.deleteBtnText}>Удалить</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20, paddingTop: 48 },
  topBar: { marginBottom: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center' },
  header: { fontSize: 20, fontWeight: '700', color: COLORS.textDark, marginLeft: 10 },
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: COLORS.border },
  catBadge: { fontSize: 12, color: COLORS.textGray, marginBottom: 4 },
  title: { fontSize: 18, fontWeight: '600', color: COLORS.textDark },
  amount: { fontSize: 28, fontWeight: '700', color: COLORS.textDark, marginVertical: 6 },
  date: { fontSize: 12, color: COLORS.textGray },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  detailLabel: { fontSize: 13, color: COLORS.textGray },
  detailVal: { fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  receiptLabel: { fontSize: 12, color: COLORS.textGray, marginBottom: 8 },
  receiptBox: { backgroundColor: COLORS.background, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border },
  receiptText: { fontSize: 12, color: COLORS.textDark, fontFamily: 'monospace' },
  editBtn: { backgroundColor: COLORS.primaryLight, padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  editBtnText: { color: COLORS.primary, fontSize: 15, fontWeight: '600' },
  deleteBtn: { backgroundColor: COLORS.danger, padding: 15, borderRadius: 12, alignItems: 'center' },
  deleteBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.75)', justifyContent: 'center', padding: 24 },
  dialog: { backgroundColor: COLORS.white, borderRadius: 20, padding: 24 },
  warnIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.danger, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  dialogTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: 6 },
  dialogSub: { fontSize: 13, color: COLORS.textGray, marginBottom: 20, lineHeight: 18 },
  dialogActions: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, backgroundColor: COLORS.background, padding: 13, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  cancelBtnText: { color: COLORS.textDark, fontWeight: '600' },
  confirmDelBtn: { flex: 1, backgroundColor: COLORS.danger, padding: 13, borderRadius: 10, alignItems: 'center' },
});
