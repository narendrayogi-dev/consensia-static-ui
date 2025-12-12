import { FlatList, StatusBar, Text, TouchableOpacity, View } from 'react-native'

import React, { useEffect } from 'react'
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import LayoutWrapper from '../../components/_layoutWrapper';
import Header from '../../components/Header';
import { fontSize, scale } from '../../utils/responsive';
import { FONT_FAMILY, RootStackParamList } from '../../utils/utils';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

interface MedicineType {
    id?: String;
    name?: string;
    category?: string;
}

const medicineData: MedicineType[] = [
    {
        id: "123",
        name: 'Paracetamol',
        category: 'Calpol',
    },
    {
        id: "3",
        name: 'Ibuprofen',
        category: 'Brufen',
    },
];
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Home = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();
     useEffect(() => {
      StatusBar.setBarStyle("light-content");
      StatusBar.setBackgroundColor("#0E2B60");
      StatusBar.setTranslucent(false);
    }, []);

    return (
        <LayoutWrapper>
            <StatusBar   backgroundColor={"#0E2B60" } barStyle={'light-content'} />

            <View style={styles.container}>
                <Header onPrintIconPress={()=>{
                    navigation?.navigate('SelectMedicine')
                }}   title='Search Medicine'/>
                <View style={theme?.components?.contentContainer}>
                    <FlatList
                        data={medicineData}
                        numColumns={2}
                        columnWrapperStyle={{ justifyContent: "space-between" }}
                        keyExtractor={(item) => item.id?.toString() ?? ""}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.box} onPress={() => {
                                navigation?.navigate("MedicineDetails")
                            }}>
                                <Text style={styles.title}>{item?.name}</Text>
                                <Text style={styles.subtitle}>{item?.category}</Text>
                            </TouchableOpacity>
                        )}
                    />

                </View>
            </View>
        </LayoutWrapper>
    )
}

export default Home

const styles = StyleSheet.create((theme, rt) => ({
    container: {
        flex: 1,
        backgroundColor: theme?.colors?.secondaryBackground,
    },
    box: {
        width: "48%",
        borderWidth: 1,
        minHeight: scale(80),
        borderColor: "#ccc",
        padding: 10,
        alignItems: 'center',
        borderRadius: 10,
        marginBottom: 12,
        backgroundColor: "#fff",
    },

    title: {

        fontSize: fontSize(18),
        fontFamily: FONT_FAMILY.SemiBold,
        color: "#282E2A",
        // marginBottom: 4,
    },

    subtitle: {
        fontSize: fontSize(14),
        fontFamily: FONT_FAMILY.Light,
        color: "#282E2A",
    },


}))

