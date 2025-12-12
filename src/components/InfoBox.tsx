import React from "react";
import { View, Text, Image } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { variationStyles } from "../utils/utils";
import { FONT_FAMILY } from "../utils/utils";
import { fontSize, moderateScale, paddingH } from "../utils/responsive";

interface InfoBoxProps {
    variant: "go" | "warn" | "stop";
    title: string;
    description: string;
}

const InfoBox: React.FC<InfoBoxProps> = ({ variant, title, description }) => {
    const { theme } = useUnistyles();
    const type = variationStyles(theme)[variant];

    return (
        <View
            style={[
                styles.box,
                {
                    backgroundColor: type.bg,
                    borderColor: type.border,
                },
            ]}
        >
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                ...paddingH(2)
            }}>
                <View
                    style={[
                        styles.iconCircle,
                        {
                            backgroundColor: type.text,
                        },
                    ]}
                >
                    <Image source={type.icon} style={styles.icon} resizeMode="contain" />
                </View>

                <Text style={[styles.title, { color: type.text }]}>
                    {variant?.toUpperCase()}
                </Text>
            </View>

            <Text style={styles.desc}>{description}</Text>
        </View>
    );
};

export default InfoBox;
const styles = StyleSheet.create((theme, rt) => ({
    box: {
        width: "100%",
        borderWidth: 1,
        borderRadius: moderateScale(12),
        paddingVertical: moderateScale(12),
        // alignItems: "center",
    },

    iconCircle: {
        width: moderateScale(30),
        height: moderateScale(30),
        borderRadius: moderateScale(30),
        justifyContent: "center",
        alignItems: "center",
        marginBottom: moderateScale(8),
    },

    icon: {
        width: moderateScale(22),
        height: moderateScale(22),
    },

    title: {
        fontFamily: FONT_FAMILY.Bold,
        fontSize: fontSize(18),
        marginBottom: 4,
    },

    desc: {
        fontFamily: FONT_FAMILY.Medium,
        fontSize: fontSize(12),
        // textAlign: "center",
        marginLeft:10,
        color: theme.colors.text,
        paddingHorizontal: 6,
    },
}));
