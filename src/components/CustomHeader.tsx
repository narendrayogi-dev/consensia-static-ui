import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useIsFocused } from '@react-navigation/native';
import { IMAGES, FONT_FAMILY } from '../utils/utils';

interface HeaderProps {
    title?: string;
    subtitle?: string;
    navigation?: any;
    onBackPress?: () => void;

    leftIcon?: any;
    leftText?: string;
    customLeftComponent?: React.ReactNode;

    rightIcon?: any;
    rightText?: string;
    onRightPress?: () => void;
    customRightComponent?: React.ReactNode;

    titleStyle?: object;
    containerStyle?: object;
    rightIconStyle?: object;
}

const Header: React.FC<HeaderProps> = ({
    title = '',
    subtitle = '',
    navigation,
    onBackPress,

    leftIcon = IMAGES.backIcon,
    leftText = '',
    customLeftComponent = null,

    rightIcon = null,
    rightText = '',
    onRightPress = ()=>{},
    customRightComponent = null,

    titleStyle = {},
    containerStyle = {},
    rightIconStyle = {}
}) => {

    const { theme } = useUnistyles();
    const isFocused = useIsFocused();

    const [showBackButton, setShowBackButton] = useState(false);

    useEffect(() => {
        if (isFocused) {
            setShowBackButton(navigation?.canGoBack?.() || !!onBackPress);
        }
    }, [isFocused, navigation, onBackPress]);

    return (
        <View style={[styles(theme).container, containerStyle]}>
            <View style={styles(theme).sideContainer}>
                {customLeftComponent ? (
                    customLeftComponent
                ) : (
                    <>
                        {showBackButton && leftIcon && (
                            <TouchableOpacity
                                style={styles(theme).button}
                                onPress={onBackPress || (() => navigation?.goBack?.())}
                            >
                                <Image
                                    source={leftIcon}
                                    style={[styles(theme).icon]}
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                        )}

                        {!!leftText && (
                            <Text style={[styles(theme).sideText]}>
                                {leftText}
                            </Text>
                        )}
                    </>
                )}
            </View>

            {/* TITLE */}
            <Text
                style={[
                    styles(theme).title,
                    titleStyle
                ]}
                numberOfLines={2}
            >
                {title}
                {subtitle && (<Text style={styles(theme).subtitle}>{'\n'}{subtitle}</Text>)}
            </Text>

            {/* RIGHT SECTION */}
            <View style={[styles(theme).sideContainer, { justifyContent: "flex-end" }]}>
                {customRightComponent ? (
                    customRightComponent
                ) : (
                    <>
                        {!!rightText && (
                            <Text style={[styles(theme).sideText]}>
                                {rightText}
                            </Text>
                        )}

                        {rightIcon && (
                            <TouchableOpacity
                                style={styles(theme).button}
                                onPress={onRightPress}
                            >
                                <Image
                                    source={rightIcon}
                                    style={[styles(theme).icon, rightIconStyle]}
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                        )}
                    </>
                )}
            </View>

        </View>
    );
};

export default Header;
const styles = (theme: any) =>
    StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 16,
            paddingVertical: 12,
            minHeight: 65,
            backgroundColor: theme.colors.secondaryBackground || "transparent",

        },

        sideContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            minWidth: 60,
        },

        button: {
            padding: 4,
        },

        icon: {
            width: 18,
            height: 18,
            tintColor: theme.colors.textInverse,
        },

        sideText: {
            fontSize: 16,
            marginLeft: 8,
            fontFamily: FONT_FAMILY.Medium,
            color: theme.colors.text,
        },

        title: {
            flex: 1,
            textAlign: 'center',
            fontSize: 18,
            fontFamily: FONT_FAMILY.Bold,
            color: theme.colors.textInverse,
        },
        subtitle: {
            flex: 1,
            textAlign: 'center',
            fontSize: 14,
            fontFamily: FONT_FAMILY.Medium,
            color: theme.colors.textInverse,
        },
    });
