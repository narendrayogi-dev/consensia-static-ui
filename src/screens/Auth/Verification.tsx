import { View, Text, Image, AppState } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FONT_FAMILY, IMAGES } from '../../utils/utils';
import { Formik } from 'formik';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { fontSize, marginH, marginV, moderateScale, padding, scale } from '../../utils/responsive';
import AnimatedButton from '../../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import { OtpInput } from 'react-native-otp-entry';

const VerificationPassword = () => {
    const navigation = useNavigation();
    const { theme } = useUnistyles();

    const [code, setCode] = useState("");
    const [timer, setTimer] = useState(60);

    const endTimeRef = useRef(Date.now() + 60000);
    const appState = useRef(AppState.currentState);

    /** TIMER LOGIC (Does NOT pause in background) */
    useEffect(() => {
        const interval = setInterval(() => {
            const diff = Math.max(
                0,
                Math.floor((endTimeRef.current - Date.now()) / 1000)
            );
            setTimer(diff);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    /** HANDLE BACKGROUND / FOREGROUND TIMER CORRECTLY */
    useEffect(() => {
        const subscription = AppState.addEventListener("change", (nextState) => {
            if (appState.current.match(/inactive|background/) && nextState === "active") {
                // When app comes back, timer recalculates automatically from endTimeRef
            }
            appState.current = nextState;
        });

        return () => subscription.remove();
    }, []);

    return (
        <LayoutWrapper>
            <View style={styles.container}>

                <Formik
                    initialValues={{}}
                    onSubmit={() => {
                        console.log("OTP Submitted:", code);
                    }}
                >
                    {({ handleSubmit }) => (
                        <View style={{ flex: 1 }}>
                            <KeyboardAwareScrollView
                                enableOnAndroid
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{
                                    paddingBottom: padding(20),
                                    justifyContent: "center",
                                    flexGrow: 1,
                                }}
                            >

                                {/* Main Card */}
                                <View style={styles.contentCard}>

                                    <View style={{ alignItems: "center" }}>
                                        <Image
                                            source={IMAGES.verification}
                                            style={[
                                                theme.components.authCenterImage,
                                                {
                                                    width: scale(200),
                                                    height: scale(200),
                                                    resizeMode: 'contain',
                                                    marginTop: -40,
                                                },
                                            ]}
                                        />
                                    </View>

                                    {/* Title */}
                                    <Text style={styles.titleText}>Enter Verification Code</Text>
                                    <Text style={styles.Subtitle}>Enter the 4-digit verification code</Text>

                                    {/* OTP INPUT */}
                                    <OtpInput
                                        numberOfDigits={4}
                                        focusColor={theme.colors.primary}
                                        onTextChange={setCode}
                                        theme={{
                                            containerStyle: {
                                                ...marginV(2), 
                                            },
                                            pinCodeContainerStyle: {
                                                borderWidth: 1.5,
                                                borderColor: theme.colors.primary,
                                                borderRadius: 4,
                                                width: scale(50),
                                                height: scale(55),
                                            },
                                            pinCodeTextStyle: {
                                                fontFamily: FONT_FAMILY.Bold,
                                                fontSize: fontSize(20),
                                                color: theme.colors.text,
                                            },
                                        }}
                                    />
                                    <Text style={styles.timerText}>
                                        {timer > 0
                                            ? `Resend code in ${timer}s`
                                            : "if you didn’t receive a code! Resend"}
                                    </Text>

                                </View>
                            </KeyboardAwareScrollView>

                            {/* Submit Button */}
                            <AnimatedButton
                                title="Verify"
                                onPress={()=>{
                                    navigation?.navigate('ResetPassword')
                                }}
                                containerStyle={{ marginVertical: 15 }}
                            />
                        </View>
                    )}
                </Formik>

            </View>
        </LayoutWrapper>
    );
};

export default VerificationPassword;



const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
    },

    contentCard: {
        alignItems: 'center',
        padding: 20,
        marginHorizontal: 15,
        backgroundColor: theme.colors.card,
        borderRadius: moderateScale(20),
    },

    titleText: {
        fontFamily: FONT_FAMILY.Bold,
        fontSize: fontSize(20),
        color: theme.colors.primary,
        marginTop: moderateScale(10),
        textAlign: "center",
    },

    Subtitle: {
        fontFamily: FONT_FAMILY.Light,
        color: theme.colors.primary,
        fontSize: fontSize(14),
        marginBottom: 10,
        textAlign: "center",
    },

    timerText: {
        marginTop: 15,
        fontFamily: FONT_FAMILY.Medium,
        color: theme.colors.text,
        fontSize: fontSize(14),
    },
}));
