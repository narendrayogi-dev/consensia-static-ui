import { View, Text, StatusBar } from 'react-native'
import React from 'react'
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FONT_FAMILY, RootStackParamList } from '../../utils/utils';
import Header from '../../components/CustomHeader';
import LayoutWrapper from '../../components/_layoutWrapper';
import { fontSize } from '../../utils/responsive';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const ContactUs = () => {
  const { theme } = useUnistyles();
  type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<NavigationProp>();

  return (
    <LayoutWrapper>
      <StatusBar
        backgroundColor={theme.colors.statusBarColor}
        barStyle="light-content"
      />

      <Header title="Contact Us" navigation={navigation} />

      <View style={styles.container}>
        <View style={[theme.components.contentContainer, { gap: 12 }]}>

          {/* CALL CARD */}
          <View style={styles.card}>
            <View style={styles.infoSection}>
              <Text style={styles.label}>Call</Text>
              <Text style={styles.value}>987-654-3210</Text>
            </View>

            <View style={styles.iconContainer}>
              <MaterialDesignIcons name="cellphone" size={22} color="#07C168" />
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.infoSection}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>info@gmail.com</Text>
            </View>

            <View style={[styles.iconContainer, { backgroundColor: "#E8F0FF" }]}>
              <MaterialDesignIcons name="mail" size={22} color="#2153AD" />
            </View>
          </View>
          <View style={styles.card}>
            <View style={styles.infoSection}>
              <Text style={styles.label}>Location</Text>
              <Text style={styles.value}>1258 Evergreen Drive, Springfield, Illinois 62704, USA</Text>
            </View>

            <View style={[styles.iconContainer, { backgroundColor: "#E8F0FF" }]}>
              <MaterialDesignIcons name="map" size={22} color="#2153AD" />
            </View>
          </View>

        </View>
      </View>
    </LayoutWrapper>
  )
}

export default ContactUs;


const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: "#E0E0E0",
    backgroundColor: "#FFF",
  },

  infoSection: {
    flex: 1,
  },

  label: {
    fontSize: fontSize(13),
    fontFamily: FONT_FAMILY.Light,
    color: theme.colors.text,
  },

  value: {
    fontSize: fontSize(16),
    marginTop: 2,
    fontFamily: FONT_FAMILY.Bold,
    color: theme.colors.text,
  },

  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#E7F3EF",
    justifyContent: "center",
    alignItems: "center",
  },
}));
