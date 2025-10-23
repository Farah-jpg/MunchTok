// app/(tabs)/index.js

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../index'; // import your Home screen

const Tab = createBottomTabNavigator();

function DummyScreen({ title }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{title} (Not built yet)</Text>
    </View>
  );
}

export default function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Rating" children={() => <DummyScreen title="Rating" />} />
      <Tab.Screen name="Friends" children={() => <DummyScreen title="Friends" />} />
      <Tab.Screen name="Profile" children={() => <DummyScreen title="Profile" />} />
    </Tab.Navigator>
  );
}
