import { View, Text, StatusBar } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';  // RootState should return from store
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import Splash from '../screens/Splash';

const RootNavigator = () => {
  const { isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );
  const [showSplash, setShowSplash] = useState(true);




   useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);

    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
  StatusBar.setBarStyle("dark-content");
  StatusBar.setBackgroundColor("#0E2B60");
  StatusBar.setTranslucent(false);
}, []);

  
   if (showSplash) {
    return <Splash />;
  }

  return (
    <>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </>
  );
};

export default RootNavigator;
