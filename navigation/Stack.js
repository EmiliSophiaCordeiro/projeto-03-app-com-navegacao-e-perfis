import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../src/screens/Login';
import Tabs from './Tabs';

const Stack = createNativeStackNavigator();

export default function StackRoutes() {
  return (
    <Stack.Navigator>

      {/* Tela de Login */}
      <Stack.Screen 
        name="Login" 
        component={Login}
        options={{ headerShown: false }}
      />

      {/* App principal */}
      <Stack.Screen 
        name="Tabs" 
        component={Tabs}
        options={{ headerShown: false }}
      />

    </Stack.Navigator>
  );
}