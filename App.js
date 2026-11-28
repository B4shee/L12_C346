import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Alert, Image, Button } from 'react-native'; // 1. Import Button
import { Ionicons } from '@expo/vector-icons';
import Navigation from './Navigation.js';

const App = () => {
  return (
      <Navigation/>
  );
};

export default App;
