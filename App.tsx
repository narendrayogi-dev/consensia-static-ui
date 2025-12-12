import React, { useRef } from 'react';
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import { Provider } from 'react-redux';
import './src/unistyles';
import Demo from './src/Demo';
import { store } from './src/store/store';
import Toast from 'react-native-toast-message';
import RootNavigator from './src/navigator/RootNavigator';

const App = () => {
  const navigationRef = useRef<NavigationContainerRef<any>>(null);

  return (
    <Provider store={store}>
      <NavigationContainer ref={navigationRef}>
        <RootNavigator />
        <Toast />
      </NavigationContainer>
    </Provider>
  );
};

export default App;
