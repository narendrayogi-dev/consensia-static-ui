import { View, Text, Image } from 'react-native';
import React from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { FONT_FAMILY, IMAGES } from '../../utils/utils';
import { StyleSheet, UnistylesValues, useUnistyles } from 'react-native-unistyles';
import { fontSize, marginH, moderateScale, paddingH, scale, verticalScale } from '../../utils/responsive';
import AnimatedButton from '../../components/CustomButton';
import { useNavigation } from '@react-navigation/native';

const OnBoarding = () => {
  const { theme } = useUnistyles();
  const navigation = useNavigation();

  return (
    <LayoutWrapper>
      <View style={styles.container}>

        <View style={theme?.components?.authImageWrapperView}>
          <Image source={IMAGES.logo} style={theme.components.logoImage} />
        </View>

        <Text style={styles.title}>
          Consensus-Based Guidance for Preoperative Medications
        </Text>
        <View style={{
          marginVertical: verticalScale(40)
        }}>
          <Text style={styles.subtitle}>
            Get one of three Recommendations
          </Text>

          <View style={styles.cardsContainer}>

            {/* GO */}
            <View style={[styles.card, styles.goCard]}>
              <View style={[styles.iconCircle, { backgroundColor: "#43A729" }]}>
                <Image source={IMAGES.correct} style={styles.cardIcon} />
              </View>
              <Text style={styles.goText}>Go</Text>
              <Text style={styles.cardDesc}>Safe To Continue</Text>
            </View>

            {/* YIELD */}
            <View style={[styles.card, styles.yieldCard]}>
              <View style={[styles.iconCircle, { backgroundColor: "#FFB402" }]}>
                <Image source={IMAGES.warn} style={styles.cardIcon} />
              </View>
              <Text style={styles.yieldText}>Yield</Text>
              <Text style={styles.cardDesc}>Special{'\n'}Considerations</Text>
            </View>

            {/* STOP */}
            <View style={[styles.card, styles.stopCard]}>
              <View style={[styles.iconCircle, { backgroundColor: "#F01414" }]}>
                <Image source={IMAGES.wrong} style={styles.cardIcon} />
              </View>
              <Text style={styles.stopText}>Stop</Text>
              <Text style={styles.cardDesc}>Hold Prior To Surgery</Text>
            </View>

          </View>
        </View>

        <AnimatedButton title="Get Started" onPress={()=>{
          navigation?.navigate('Login')
        }} />

        <Text style={styles.disclaimer}>
          This tool supports clinical decision-making but is not a substitute for clinical judgment.
        </Text>

      </View>
    </LayoutWrapper>
  );
};

export default OnBoarding;
const styles = StyleSheet.create((theme):any => ({
  container: {
    flex: 1,
    paddingHorizontal: paddingH(10),
  },

  logoWrapper: {
    ...theme?.components?.authImageWrapperView
  },

  logo: {
    ...theme.components.logoImage,
  },

  title: {
    fontSize: fontSize(16),
    fontFamily: FONT_FAMILY.Light,
    textAlign: 'center',
    color: theme.colors.primary,
    marginVertical: moderateScale(6),
    marginHorizontal: marginH(3),
    // paddingHorizontal:16,
  },

  subtitle: {
    fontSize: fontSize(16),
    fontFamily: FONT_FAMILY.SemiBold,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: moderateScale(20),
  },

  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(10),
    marginBottom: moderateScale(25),
  },

  card: {
    width: '32%',
    backgroundColor: '#FFF',
    borderRadius: moderateScale(12),
    paddingVertical: moderateScale(12),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    // elevation: 3,
  },

  iconCircle: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(8),
  },

  cardIcon: {
    width: moderateScale(22),
    height: moderateScale(22),
    resizeMode: 'contain',
  },

  cardDesc: {
    fontSize: fontSize(12),
    fontFamily: FONT_FAMILY.Medium,
    textAlign: 'center',
    color: '#000000',
    paddingHorizontal: 6,
    marginTop: moderateScale(4),
  },


  goText: {
    fontSize: fontSize(18),
    fontFamily: FONT_FAMILY.Bold,
    color: '#43A729',
  },
  yieldText: {
    fontSize: fontSize(18),
    fontFamily: FONT_FAMILY.Bold,
    color: '#FFB800',
  },
  stopText: {
    fontSize: fontSize(18),
    fontFamily: FONT_FAMILY.Bold,
    color: '#EB5757',
  },
  goCard:{
    borderColor:'#20863D30', 
    borderWidth:1,
    backgroundColor:"#20863D0D"

  },
  yieldCard:{
    borderColor:'#FCA42252', 
    borderWidth:1,
    backgroundColor:"##FEFCE8"

  },
  stopCard:{
    borderColor:'#FEF2F2', 
    borderWidth:1,
    backgroundColor:"#EF5D5A38"

  },


  // Disclaimer
  disclaimer: {
    fontSize: fontSize(12),
    fontFamily: FONT_FAMILY.Light,
    textAlign: 'center',
    color: theme.colors.text,
    marginTop: moderateScale(15),
    paddingHorizontal: paddingH(20),
  },
}));
