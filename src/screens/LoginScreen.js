import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function LoginScreen({ onLogin }) {
  const [showSplash, setShowSplash] = useState(true);
  const [email, setEmail] = useState('name@example.com');
  const [password, setPassword] = useState('12345678');
  const [error, setError] = useState('');
  const [recoveryVisible, setRecoveryVisible] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <View style={styles.splashContainer}>
        <View style={styles.logoBox}>
          <Ionicons name="wallet-outline" size={44} color={COLORS.primary} />
        </View>
        <Text style={styles.splashTitle}>Личный бюджет</Text>
        <Text style={styles.splashSub}>Деньги по плану — каждый день</Text>
      </View>
    );
  }

  const handleSignIn = () => {
    if (!email.includes('@') || password.length < 4) {
      setError('Неверный пароль, попробуйте еще раз');
      return;
    }
    setError('');
    onLogin();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>С возвращением</Text>
      <Text style={styles.subtitle}>Войдите, чтобы управлять бюджетом</Text>

      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="name@example.com"
          autoCapitalize="none"
        />
        {email.length > 0 && (
          <TouchableOpacity onPress={() => setEmail('')}>
            <Ionicons name="close" size={18} color={COLORS.textGray} />
          </TouchableOpacity>
        )}
      </View>

      <View style={[styles.inputWrap, error && { borderColor: COLORS.danger }]}>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={(t) => { setPassword(t); setError(''); }}
          placeholder="Пароль"
          secureTextEntry
        />
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity onPress={() => { setRecoverySent(false); setRecoveryVisible(true); }}>
        <Text style={styles.linkText}>Забыли пароль?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleSignIn}>
        <Text style={styles.primaryBtnText}>Войти</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onLogin} style={{ marginTop: 16 }}>
        <Text style={styles.linkText}>Нет аккаунта? Создать</Text>
      </TouchableOpacity>

      {/* Модальная шторка восстановления доступа */}
      <Modal visible={recoveryVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Восстановление доступа</Text>
              <TouchableOpacity onPress={() => setRecoveryVisible(false)}>
                <Ionicons name="close" size={22} color={COLORS.textGray} />
              </TouchableOpacity>
            </View>
            <Text style={styles.sheetSub}>Укажите почту, и мы отправим ссылку для смены пароля</Text>
            <View style={styles.inputWrap}>
              <Ionicons name="mail-outline" size={18} color={COLORS.textGray} style={{ marginRight: 8 }} />
              <TextInput style={styles.input} value={email} onChangeText={setEmail} />
            </View>
            {recoverySent ? (
              <Text style={{ color: COLORS.success, fontWeight: '600', marginBottom: 12 }}>
                Ссылка отправлена на {email}
              </Text>
            ) : null}
            <TouchableOpacity style={styles.primaryBtn} onPress={() => setRecoverySent(true)}>
              <Text style={styles.primaryBtnText}>Отправить ссылку</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  splashContainer: { flex: 1, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center' },
  logoBox: { width: 80, height: 80, borderRadius: 20, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  splashTitle: { fontSize: 24, fontWeight: '700', color: COLORS.textDark },
  splashSub: { fontSize: 14, color: COLORS.textGray, marginTop: 6 },
  container: { flex: 1, backgroundColor: COLORS.white, padding: 24, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '700', color: COLORS.textDark },
  subtitle: { fontSize: 14, color: COLORS.textGray, marginTop: 6, marginBottom: 24 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 14, marginBottom: 12, backgroundColor: COLORS.background },
  input: { flex: 1, paddingVertical: 14, fontSize: 15, color: COLORS.textDark },
  errorText: { color: COLORS.danger, fontSize: 12, marginBottom: 10 },
  linkText: { color: COLORS.primary, fontSize: 14, fontWeight: '500', marginBottom: 20 },
  primaryBtn: { backgroundColor: COLORS.primary, paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  primaryBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.75)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sheetTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark },
  sheetSub: { fontSize: 13, color: COLORS.textGray, marginBottom: 16 },
});
