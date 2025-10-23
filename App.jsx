import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import store from './src/redux/redux';
import { SafeAreaView,} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import 'react-native-gesture-handler';
import StackNavigation from './src/navigations/StackNavigation';

import LoadCart from './src/components/LoadCart';




function App() {
  return (
    <Provider store={store}>
      <LoadCart>
        <NavigationContainer>
          <SafeAreaView style={styles.container}>
            <StatusBar barStyle={'dark-content'} />
            <StackNavigation />
          </SafeAreaView>
        </NavigationContainer>
      </LoadCart>
    </Provider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
