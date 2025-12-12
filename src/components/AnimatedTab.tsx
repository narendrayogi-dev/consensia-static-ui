import React, { useState, useEffect } from "react";
import {
    StyleSheet,
    View,
    TouchableOpacity,
    Text,
    Dimensions,
    ViewStyle,
    TextStyle,
} from "react-native";
import Animated, {
    useSharedValue,
    withTiming,
    useAnimatedStyle,
} from "react-native-reanimated";
import { StyleSheet as UniStyleSheet, useUnistyles } from "react-native-unistyles";
import { FONT_FAMILY } from "../utils/utils";
import { moderateScale } from "../utils/responsive";

const { width: SCREEN_WIDTH } = Dimensions.get("window");


interface AnimatedTabsProps {
    tabs: string[];
    onTabChange?: (index: number) => void;
    activeColor?: string;
    inactiveColor?: string;
    backgroundColor?: string;
    containerStyle?: ViewStyle;
    customTabStyle?: ViewStyle;
    tabButtonStyle?: ViewStyle;
    customTabWidth?: number | null;
}


const AnimatedTabs: React.FC<AnimatedTabsProps> = ({
    tabs = ["Overview", "Stats"],
    onTabChange = () => {},
    activeColor = "#0A204A",
    inactiveColor = "#000000",
    backgroundColor = "#F5F5F5",
    containerStyle = {},
    customTabStyle = {},
    tabButtonStyle = {},
    customTabWidth = null,
}) => {
    const { theme } = useUnistyles();

    const [activeIndex, setActiveIndex] = useState(0);
    const indicator = useSharedValue(0);

    const tabWidth =
        customTabWidth ??
        SCREEN_WIDTH / tabs.length -
            moderateScale(30);

    useEffect(() => {
        indicator.value = withTiming(activeIndex, { duration: 350 });
    }, [activeIndex]);

    const slidingBgStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: indicator.value * tabWidth }],
    }));

    return (
        <View
            style={[
                styles.container,
                { backgroundColor },
                customTabStyle,
                containerStyle,
            ]}
        >
            <Animated.View
                style={[
                    styles.slidingBg,
                    slidingBgStyle,
                    {
                        width: tabWidth,
                        backgroundColor: activeColor,
                    },
                ]}
            />

            <View style={styles.tabRow}>
                {tabs.map((label, index) => {
                    const isActive = index === activeIndex;

                    return (
                        <TouchableOpacity
                            key={index}
                            style={[styles.tabButton, { width: tabWidth }, tabButtonStyle]}
                            activeOpacity={0.8}
                            onPress={() => {
                                setActiveIndex(index);
                                onTabChange(index);
                            }}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    {
                                        color: isActive ? "#fff" : inactiveColor,
                                        fontFamily: isActive
                                            ? FONT_FAMILY.Bold
                                            : FONT_FAMILY.Medium,
                                    },
                                ]}
                            >
                                {label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

export default AnimatedTabs;


const styles = UniStyleSheet.create((theme) => ({
    container: {
        // borderRadius: moderateScale(12),
        borderRadius: moderateScale(99),
        overflow: "hidden",
        borderWidth: 1,
        borderColor: theme.colors.inputBorder ?? "#E0E0E0",
        alignSelf: "center",
        marginVertical: moderateScale(10),
    },

    tabRow: {
        flexDirection: "row",
        position: "relative",
    },

    tabButton: {
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: moderateScale(8),
    },

    tabText: {
        fontSize: moderateScale(16),
    },

    slidingBg: {
        position: "absolute",
        top: 0,
        bottom: 0,
        borderRadius: moderateScale(99),
    },
}));
