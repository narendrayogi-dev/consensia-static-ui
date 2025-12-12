import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import React from "react";
import { StyleSheet } from "react-native-unistyles";
import { FONT_FAMILY, IMAGES } from "../utils/utils";
import { fontSize, moderateScale, paddingH, paddingV } from "../utils/responsive";

interface HeaderProps {
    value?: string;
    title?: string;
    onChangeText?: (text: string) => void;
    onSearchPress?: () => void;
    onPrintIconPress?: () => void;
    isPrintIcon?: boolean
}

const Header: React.FC<HeaderProps> = ({ value = "", onChangeText, onSearchPress, onPrintIconPress, title, isPrintIcon = true }) => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={{
                    width: isPrintIcon ? "90%" : "100%",
                    height: 40,

                }}>
                    <Text style={styles.title}>{title}</Text>
                </View>
                {
                    isPrintIcon && (
                        <TouchableOpacity onPress={onPrintIconPress}>
                            <Image source={IMAGES.print} style={styles.printImage} />
                        </TouchableOpacity>
                    )
                }
            </View>

            <View style={styles.searchInput}>
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder="Type Drug Name To Search"
                    placeholderTextColor="#777"
                    style={[
                        styles.inputStyle,
                        value ? styles.filledText : styles.placeholderText
                    ]}
                />

                <TouchableOpacity style={styles.searchBar} onPress={onSearchPress}>
                    <Image source={IMAGES.searchBar} style={styles.searchBarImage} />
                </TouchableOpacity>
            </View>


        </View>
    );
};

export default Header;


const styles = StyleSheet.create((theme, rt) => ({
    container: {
        backgroundColor: "#0A204A",
        ...paddingH(1),
        ...paddingV(3),
    },

    title: {
        color: theme.colors.textInverse,
        fontFamily: FONT_FAMILY.Bold,
        marginBottom: moderateScale(6),
        fontSize: fontSize(20),
        textAlign: "center",
        // width:'90%', 
    },

    searchInput: {
        backgroundColor: "#fff",
        borderRadius: moderateScale(99),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: moderateScale(15),
        paddingRight: moderateScale(5),
        ...paddingV(1)
    },

    searchBar: {
        backgroundColor: theme.colors.secondary,
        justifyContent: "center",
        alignItems: "center",
        width: moderateScale(40),
        height: moderateScale(40),
        borderRadius: moderateScale(99),
        marginRight: moderateScale(6),
    },

    searchBarImage: {
        width: moderateScale(22),
        height: moderateScale(22),
        resizeMode: "contain",
    },

    inputStyle: {
        flex: 1,
        fontFamily: FONT_FAMILY.SemiBold,
        fontSize: fontSize(16),
        color: "#000",
    },

    placeholderText: {
        fontFamily: FONT_FAMILY.Light,
        fontSize: fontSize(13),
        color: "#777",
    },

    filledText: {
        fontFamily: FONT_FAMILY.SemiBold,
        fontSize: fontSize(16),
        color: "#000",
    },
    printImage: {
        width: 25,
        height: 25,
        resizeMode: 'contain'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        ...paddingH(2)
    }
}));
