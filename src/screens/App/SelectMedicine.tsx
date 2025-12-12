import {
    FlatList,
    Image,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import React, { useState } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import LayoutWrapper from "../../components/_layoutWrapper";
import Header from "../../components/Header";
import { fontSize, moderateScale, scale } from "../../utils/responsive";
import { FONT_FAMILY, IMAGES, RootStackParamList } from "../../utils/utils";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";


export interface MedicineType {
    id: string;
    name: string;
    category: string;
}

interface MedicineSelectionType {
    item: MedicineType;
}


const medicineData: MedicineType[] = [
    {
        id: "123",
        name: "Paracetamol",
        category: "Calpol",
    },
    {
        id: "3",
        name: "Ibuprofen",
        category: "Brufen",
    },
];

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;


const SelectMedicine: React.FC = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();

    const [selectedMedicine, setSelectedMedicine] = useState<
        MedicineSelectionType[]
    >([]);

    const toggleSelection = (item: MedicineType) => {
        const exists = selectedMedicine.find((m) => m.item.id === item.id);

        if (exists) {
            // remove
            setSelectedMedicine((prev) =>
                prev.filter((m) => m.item.id !== item.id)
            );
        } else {
            // add
            setSelectedMedicine((prev) => [...prev, { item }]);
        }
    };

    return (
        <LayoutWrapper>
            <StatusBar backgroundColor={"#0E2B60"} barStyle={"light-content"} />

            <View style={styles.container}>
                <Header title="Select Medicine" isPrintIcon={false} />

                <View style={theme?.components?.contentContainer}>
                    <FlatList
                        data={medicineData}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => {
                            const isSelected = selectedMedicine.some(
                                (m) => m.item.id === item.id
                            );

                            return (
                                <View style={styles.box}>
                                    {/* Checkbox */}
                                    <TouchableOpacity
                                        style={styles.checkBox}
                                        onPress={() => toggleSelection(item)}
                                    >
                                        {
                                            isSelected && (
                                                <MaterialDesignIcons
                                                    name={
                                                        "checkbox-marked-circle"

                                                    }
                                                    size={24}
                                                    color={theme?.colors?.primary}
                                                />
                                            )
                                        }
                                    </TouchableOpacity>

                                    {/* Text */}
                                    <View>
                                        <Text style={styles.title}>{item.name}</Text>
                                        <Text style={styles.subtitle}>{item.category}</Text>
                                    </View>

                                    {/* Print Icon */}
                                    <TouchableOpacity>
                                        <Image
                                            source={IMAGES.print}
                                            style={styles.printImage}
                                        />
                                    </TouchableOpacity>
                                </View>
                            );
                        }}
                    />
                </View>
            </View>
        </LayoutWrapper>
    );
};

export default SelectMedicine;


const styles = StyleSheet.create((theme, rt) => ({
    container: {
        flex: 1,
        backgroundColor: theme?.colors?.secondaryBackground,
    },
    box: {
        width: "100%",
        borderWidth: 1,
        minHeight: scale(80),
        borderColor: "#ccc",
        padding: 10,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        borderRadius: 10,
        marginBottom: 12,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: fontSize(18),
        fontFamily: FONT_FAMILY.SemiBold,
        color: "#282E2A",
    },
    subtitle: {
        fontSize: fontSize(14),
        fontFamily: FONT_FAMILY.Light,
        color: "#282E2A",
    },
    printImage: {
        width: 25,
        height: 25,
        resizeMode: "contain",
        tintColor: theme?.colors?.primary,
    },
    checkBox: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: moderateScale(8),
        padding: moderateScale(6),
        backgroundColor: "#EAF2FF",
    },
}));
