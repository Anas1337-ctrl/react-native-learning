import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import IntroScreen from './src/screens/Project2/IntroScreen';
import AuthScreen from './src/screens/Project2/AuthScreen';
import { NavigationContainer } from '@react-navigation/native';
import MainStackNavigator from './src/navigation/MainStackNavigator';
import MyTabs from './src/navigation/BottomTabs';

export default function App() {
  return (
    <NavigationContainer>
      <MyTabs/>
      {/* MainStackNavigator */}
    </NavigationContainer>

  );
}

const styles = StyleSheet.create({});
