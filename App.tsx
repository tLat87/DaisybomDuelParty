/**
 * Daisybom: Duel Party
 * A two-player duel game
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { OnboardingScreen1 } from './daisybom/daisybomScreens/OnboardingScreen1';
import { OnboardingScreen2 } from './daisybom/daisybomScreens/OnboardingScreen2';
import { OnboardingScreen3 } from './daisybom/daisybomScreens/OnboardingScreen3';
import { OnboardingScreen4 } from './daisybom/daisybomScreens/OnboardingScreen4';
import { MainTabs } from './daisybom/daisybomNavigation/MainTabs';
import { AddPlayerScreen } from './daisybom/daisybomScreens/AddPlayerScreen';
import { EditPlayerScreen } from './daisybom/daisybomScreens/EditPlayerScreen';
import { ChooseCategoryScreen } from './daisybom/daisybomScreens/ChooseCategoryScreen';
import { RoundScreen } from './daisybom/daisybomScreens/RoundScreen';
import { ResultsScreen } from './daisybom/daisybomScreens/ResultsScreen';
import { WishListScreen } from './daisybom/daisybomScreens/WishListScreen';
import { Colors } from './daisybom/daisybomConstants/colors';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Onboarding1"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.background },
          }}
        >
          <Stack.Screen name="Onboarding1" component={OnboardingScreen1} />
          <Stack.Screen name="Onboarding2" component={OnboardingScreen2} />
          <Stack.Screen name="Onboarding3" component={OnboardingScreen3} />
          <Stack.Screen name="Onboarding4" component={OnboardingScreen4} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="AddPlayer" component={AddPlayerScreen} />
          <Stack.Screen name="EditPlayer" component={EditPlayerScreen} />
          <Stack.Screen name="ChooseCategory" component={ChooseCategoryScreen} />
          <Stack.Screen name="Round" component={RoundScreen} />
          <Stack.Screen name="Results" component={ResultsScreen} />
          <Stack.Screen name="WishList" component={WishListScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
