import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FONT_FAMILY, RootStackParamList } from '../../utils/utils';
import Header from '../../components/CustomHeader';
import LayoutWrapper from '../../components/_layoutWrapper';
import AnimatedButton from '../../components/CustomButton';
import { fontSize } from '../../utils/responsive';


interface DataProps {
  id?: String;
  plan_name?: String;
  onPress?: () => void;
  date?: String;
  payment_method?: String;
  status?: String,
  plan_amount?: number;

}

const data: DataProps[] = [
  {
    id: "123",
    plan_name: 'Individual Plan',
    plan_amount: 100,
    status: "success",
    payment_method: "Card",
    date: "27 September 2025"

  },
  {
    id: "1237",
    plan_name: 'Individual Plan',
    plan_amount: 100,
    status: "failure",
    payment_method: "Card",
    date: "27 September 2025"

  },

]



const StatusBadge = ({ status }: { status?: string }) => {
  styles.useVariants({
    status: status?.toLowerCase() ?? "default"
  });

  return (
    <View style={styles.statusBtn}>
      <Text style={styles.statusText}>
        {status ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase() : ""}
      </Text>

    </View>
  );
};



const PaymentHistory = () => {
  const { theme } = useUnistyles();
  type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<NavigationProp>();




  return (
    <LayoutWrapper>
      <StatusBar
        backgroundColor={theme.colors.statusBarColor}
        barStyle="light-content"
      />

      <Header title="Payment History" navigation={navigation} />

      <View
        style={styles.container}
      >
        <View
          style={[
            theme.components.contentContainer,
            { gap: 10 },
          ]}
        >
          <FlatList
            data={data}
            renderItem={({ item }) => (
              <View style={styles.card}>

                {/* Left Section: Name + Email */}
                <View style={styles.infoSection}>
                  <Text style={styles.date}>{item?.date}</Text>
                  <Text style={styles.name}>{item?.plan_name}</Text>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between'
                  }}>
                    <Text style={styles.amount}>${item?.plan_amount}</Text>
                    <Text style={[styles.date, {
                      fontSize: fontSize(16)
                    }]}>{item?.payment_method}</Text>
                  </View>
                  <StatusBadge status={item?.status} />
                </View>
              </View>
            )}

          />
        </View>
      </View>
    </LayoutWrapper>

  )
}

export default PaymentHistory


const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    borderColor: "#0A204A33",
    shadowRadius: 4,
  },

  infoSection: {
    flex: 1,
  },
  date: {
    fontSize: fontSize(13),
    fontFamily: FONT_FAMILY.Light,
    color: theme.colors.text,
  },
  name: {
    fontSize: 16,
    fontFamily: FONT_FAMILY.Medium,
    color: theme.colors.text,
  },

  amount: {
    fontSize: fontSize(16),
    marginTop: 2,
    fontFamily: FONT_FAMILY.Bold,
    color: "#2153AD"
  },

  statusBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
    position: 'absolute',
    right: 0,
    justifyContent: "center",

    variants: {
      status: {
        success: {
          backgroundColor: "#E7F3EF",
        },
        failure: {
          backgroundColor:  "#FFECEA",
        },
        default: {
          backgroundColor: theme.colors.text ?? "#ccc",
        }
      }
    }
  },

  statusText: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.Regular,
    variants: {
      status: {
        success: {
          color: "#118550",
        },
        failure: {
          color: "#FC483A",
        },
        default: {
          color: "#000",
        }
      }
    }
  }

}));
