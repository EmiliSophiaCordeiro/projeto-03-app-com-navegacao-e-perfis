import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../src/screens/Home';
import Perfil from '../src/screens/Perfil';
import Config from '../src/screens/Config';

const Tab = createBottomTabNavigator();

export default function Tabs({ route }) {
  const nome = route.params?.nome;

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle:{ backgroundColor:'#1DB954' },
        headerTintColor:'#fff'
      }}
    >
      <Tab.Screen name="Home">
        {props => <Home {...props} nome={nome} />}
      </Tab.Screen>

      <Tab.Screen name="Perfil">
        {props => <Perfil {...props} nome={nome} />}
      </Tab.Screen>

      <Tab.Screen name="Config">
        {props => <Config {...props} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}