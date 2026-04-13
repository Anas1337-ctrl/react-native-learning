import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GoldScreen from '../screens/GoldScreen';
import TomatoScreen from '../screens/TomatoScreen';
import PurpleScreen from '../screens/PurpleScreen';
import AntDesign from '@expo/vector-icons/AntDesign';
const Tab = createBottomTabNavigator();

export default function MyTabs() {
  return (
    <Tab.Navigator
    screenOptions={{
        tabBarActiveTintColor: "dodgerBlue",
        tabBarInactiveTintColor: "#626262",
        tabBarStyle:{
            backgroundColor: "#FFFFFF"
        },
        tabBarLabelStyle:{
            fontSize: 15,
            fontWeight: "bold"
        },
    }}
    
    
    >
      <Tab.Screen options={{title: "Home", tabBarIcon: ({color}) => <AntDesign name="home" size={24} color={color} /> }}name="GoldScreen" component={GoldScreen} />
      <Tab.Screen options={{title: "Profile", tabBarIcon: ({color}) => <AntDesign name="profile" size={24} color={color} /> }}name="TomatoScreen" component={TomatoScreen} />
      <Tab.Screen options={{title: "Settings", tabBarIcon: ({color}) => <AntDesign name="setting" size={24} color={color} /> }}name="PurpleScreen" component={PurpleScreen} />
    </Tab.Navigator>
  );
}