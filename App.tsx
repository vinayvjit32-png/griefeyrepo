import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import SubmitGrievanceScreen from './src/screens/SubmitGrievanceScreen';
import TicketDetailsScreen from './src/screens/TicketDetailsScreen';

const Stack = createStackNavigator();

// Type assertion to handle the navigation props properly
const TicketDetailsScreenWithProps = TicketDetailsScreen as React.ComponentType<any>;

function App(): JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen}
          options={{ title: 'Grievance Dashboard' }}
        />
        <Stack.Screen 
          name="SubmitGrievance" 
          component={SubmitGrievanceScreen}
          options={{ title: 'Submit Grievance' }}
        />
        <Stack.Screen 
          name="TicketDetails" 
          component={TicketDetailsScreenWithProps}
          options={{ title: 'Ticket Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;