import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './StackNavigator';
// import DrawerNavigator from "./DrawerNavigator";

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <StackNavigator />
      {/* <DrawerNavigator /> */}
    </NavigationContainer>
  );
};

export default AppNavigator;