import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { TouchableOpacity } from 'react-native';

// Import all screens
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AssignmentsScreen from '../screens/AssignmentsScreen';
import ReelsScreen from '../screens/ReelsScreen';
import CommentsScreen from '../screens/CommentsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function MainTabs({ userEmail, onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Assignments') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Reels') {
            iconName = focused ? 'play-circle' : 'play-circle-outline';
          } else if (route.name === 'Comments') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#4A90E2',
        },
        headerTintColor: '#fff',
        headerRight: () => (
          <TouchableOpacity onPress={onLogout} style={{ marginRight: 15 }}>
            <Icon name="log-out-outline" size={24} color="#fff" />
          </TouchableOpacity>
        ),
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        initialParams={{ userEmail }}
      />
      <Tab.Screen name="Assignments" component={AssignmentsScreen} />
      <Tab.Screen name="Reels" component={ReelsScreen} />
      <Tab.Screen name="Comments" component={CommentsScreen} />
    </Tab.Navigator>
  );
}

// Main Stack Navigator
export default function AppNavigator({ isLoggedIn, userEmail, onLogin, onLogout }) {
  return (
    <Stack.Navigator>
      {!isLoggedIn ? (
        <Stack.Screen 
          name="Login" 
          options={{ headerShown: false }}
        >
          {props => <LoginScreen {...props} onLogin={onLogin} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen 
          name="SmartLearning" 
          options={{ headerShown: false }}
        >
          {props => <MainTabs {...props} userEmail={userEmail} onLogout={onLogout} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}