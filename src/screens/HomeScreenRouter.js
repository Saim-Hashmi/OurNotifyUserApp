import React from "react";
import { Dimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from './Home';
import SideBar from './Sidebar';

const Drawer = createDrawerNavigator();
const width = Dimensions.get("screen").width;

export default function HomeScreenRouter() {
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false }}
      drawerStyle={{ width: width * 0.83 }}
      drawerContent={(props) => <SideBar {...props} />}
    >
      <Drawer.Screen 
        name="Home" 
        component={Home} 
        options={{ title: "Home" }} 
      />
    </Drawer.Navigator>
  );
}

// export default function App() {
//   return (
//     <NavigationContainer>
//       <HomeScreenRouter />
//     </NavigationContainer>
//   );
// }
