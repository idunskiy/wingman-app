import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';

// Screens
import AuthScreen from '../screens/AuthScreen';
import CreateCircleScreen from '../screens/CreateCircleScreen';
import SelectInterestsScreen from '../screens/SelectInterestsScreen';
import SelectLocationsScreen from '../screens/SelectLocationsScreen';
import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Auth"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#007AFF',
          headerTitleStyle: {
            fontWeight: '600',
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: '#fff',
          },
        }}>
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="CreateCircle"
          component={CreateCircleScreen}
          options={{
            title: 'Create Circle',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="SelectInterests"
          component={SelectInterestsScreen}
          options={{
            title: 'Select Interests',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="SelectLocations"
          component={SelectLocationsScreen}
          options={{
            title: 'Select Locations',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
