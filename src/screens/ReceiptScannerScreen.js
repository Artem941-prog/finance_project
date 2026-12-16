import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function ReceiptScannerScreen({ navigation, route }) {
  const handleSimulateScan = () => {
    if (route.params?.onScanned) {
      route.params.onScanned({ title: 'Кофейня Coffee Corner', amount: '480', category: 'Продукты' });
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={26} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Сканер чека</Text>
        <Ionicons name="help-circle-outline" size={24} color={COLORS.white} />
      </View>

      <Text style={styles.hint}>Поместите чек в рамку</Text>

      <TouchableOpacity style={styles.frame} onPress={handleSimulateScan} activeOpacity={0.8}>
        <View style={[styles.corner, styles.tl]} />
        <View style={[styles.corner, styles.tr]} />
        <View style={[styles.corner, styles.bl]} />
        <View style={[styles.corner, styles.br]} />
        <Text style={styles.tapHint}>Нажмите на рамку, чтобы распознать чек</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.manualBtn}>
        <Text style={styles.manualText}>Ввести вручную</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1120', padding: 24, paddingTop: 50, justifyContent: 'space-between', alignItems: 'center' },
  header: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: COLORS.white, fontSize: 18, fontWeight: '600' },
  hint: { color: '#CBD5E1', fontSize: 14 },
  frame: { width: '85%', height: 340, borderRadius: 16, backgroundColor: 'rgba(30, 41, 59, 0.5)', justifyContent: 'center', alignItems: 'center' },
  corner: { position: 'absolute', width: 28, height: 28, borderColor: COLORS.primary, borderWidth: 3 },
  tl: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 12 },
  tr: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 12 },
  bl: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 12 },
  br: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 12 },
  tapHint: { color: '#94A3B8', fontSize: 13, textAlign: 'center', paddingHorizontal: 20 },
  manualBtn: { paddingVertical: 14 },
  manualText: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
});
