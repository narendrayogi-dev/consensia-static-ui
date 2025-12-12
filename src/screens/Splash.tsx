import { View, Image } from 'react-native';
import React from 'react';
import LayoutWrapper from '../components/_layoutWrapper';
import { IMAGES } from '../utils/utils';
import { StyleSheet } from 'react-native-unistyles';
import Animated, { FadeIn } from 'react-native-reanimated';

const Splash = () => {
    
  return (
    <LayoutWrapper>
      <View style={styles.container}>
        
        <Animated.Image
          entering={FadeIn.duration(3000)} 
          source={IMAGES.logo}
          style={styles.logo}
        />

      </View>
    </LayoutWrapper>
  );
};

export default Splash;



const styles = StyleSheet.create(( theme, rt):any => ({
container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo:{
    ...theme?.components?.logoImage
  }
 
}));