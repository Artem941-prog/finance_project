import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from './src/screens/LoginScreen';
import OverviewScreen from './src/screens/OverviewScreen';
import TransactionsScreen from './src/screens/TransactionsScreen';
import TransactionDetailScreen from './src/screens/TransactionDetailScreen';
import AnalyticsScreen from './src/screens/AnalyticsScreen';
import BudgetsScreen from './src/screens/BudgetsScreen';
import AddTransactionScreen from './src/screens/AddTransactionScreen';
import ReceiptScannerScreen from './src/screens/ReceiptScannerScreen';
import { COLORS } from './src/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs({ transactions }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            'Главная': 'home-outline',
            'Операции': 'list-outline',
            'Аналитика': 'bar-chart-outline',
            'Бюджеты': 'wallet-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Главная">
        {(props) => <OverviewScreen {...props} transactions={transactions} />}
      </Tab.Screen>
      <Tab.Screen name="Операции">
        {(props) => <TransactionsScreen {...props} transactions={transactions} />}
      </Tab.Screen>
      <Tab.Screen name="Аналитика" component={AnalyticsScreen} />
      <Tab.Screen name="Бюджеты" component={BudgetsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: '1', title: 'Кофе и завтрак', amount: -480, category: 'Продукты', date: 'Сегодня, 09:24' },
    { id: '2', title: 'Супермаркет «Лента»', amount: -2450, category: 'Продукты', date: 'Сегодня, 12:10' },
    { id: '3', title: 'Зачисление зарплаты', amount: 62000, category: 'Доход', date: '18 июня' },
  ]);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  const addTransaction = (newTx) => setTransactions([newTx, ...transactions]);
  const deleteTransaction = (id) => setTransactions(transactions.filter((item) => item.id !== id));

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs">
          {() => <MainTabs transactions={transactions} />}
        </Stack.Screen>
        <Stack.Screen name="TransactionDetail">
          {(props) => <TransactionDetailScreen {...props} onDelete={deleteTransaction} />}
        </Stack.Screen>
        <Stack.Screen name="NewTransaction">
          {(props) => <AddTransactionScreen {...props} onAdd={addTransaction} />}
        </Stack.Screen>
        <Stack.Screen name="ReceiptScanner" component={ReceiptScannerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
