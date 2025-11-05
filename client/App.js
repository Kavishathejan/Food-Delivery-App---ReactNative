import { View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Navigation from './navigation';
import { Provider } from 'react-redux'
import { store } from './store';
// This registers your main App component with Expo

export default function App() {
  return (
    <Provider store={store}>
        <Navigation/>
    </Provider>
    
  );
}