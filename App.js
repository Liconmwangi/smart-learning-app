import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const user = await AsyncStorage.getItem('user');
      if (user) {
        const userData = JSON.parse(user);
        setUserEmail(userData.email);
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log('Error checking login:', error);
    }
  };

  const handleLogin = async (email) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify({ email }));
      setUserEmail(email);
      setIsLoggedIn(true);
    } catch (error) {
      console.log('Error saving login:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setIsLoggedIn(false);
      setUserEmail('');
    } catch (error) {
      console.log('Error logging out:', error);
    }
  };

  return (
    <NavigationContainer>
      <AppNavigator 
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </NavigationContainer>
  );
}
