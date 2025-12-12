import { View, Text, TextInput, Button } from 'react-native';
import React from 'react';
import { StyleSheet } from 'react-native-unistyles';
import { Searchbar } from "react-native-paper";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { RootState } from './store/store'; 

const Demo = () => {
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );


  const showToast = () => {
    Toast.show({
      type: 'success',
      text1: 'Hello',
      text2: 'This is some something 👋'
    });
  };

  return (
    <View style={styles.container}>
      <Searchbar value='hello' />
      <Button title='Show toast' onPress={showToast} />
    </View>
  );
};

export default Demo;

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: theme?.colors?.background,
  },
  input: {
    width: '100%',
  }
}));
