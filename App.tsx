import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet} from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createStackNavigator, StackHeaderProps } from '@react-navigation/stack'
import HomeScreen from './screens/HomeScreen';
import SecondScreen from './screens/SecondScreen';
import MyAppBar from './components/MyAppBar';

export type RootStackParamList = {
  Home: undefined
  SecondScreen: undefined
}

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            header: (props: StackHeaderProps) => (
              <MyAppBar {...props}/>
            )
          }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="SecondScreen" component={SecondScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
