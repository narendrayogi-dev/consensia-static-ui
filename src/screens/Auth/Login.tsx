import { View, Text, Image } from 'react-native'
import React, { useState } from 'react'
import LayoutWrapper from '../../components/_layoutWrapper'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import { FONT_FAMILY, IMAGES } from '../../utils/utils'
import { Formik } from "formik";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { fontSize, marginV, moderateScale, padding, scale } from '../../utils/responsive'
import AnimatedButton from '../../components/CustomButton'
import CustomInput from '../../components/CustomInput'
import { loginSchema } from '../../utils/validations'
import { useNavigation } from '@react-navigation/native'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../../features/authSlice'


const Login = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { theme } = useUnistyles();
    const [passwordHide, setPasswordHide] = useState(true)

    return (
        <LayoutWrapper>
            <View style={styles.container}>

                <Formik
                    initialValues={{ email: '', password: '' }}
                    onSubmit={values => { }}
                    validationSchema={loginSchema}
                >
                    {({ handleChange, handleSubmit, values, errors }) => (
                        <View style={{ flex: 1 }}>
                            <KeyboardAwareScrollView
                                enableOnAndroid
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{
                                    flexGrow: 1,
                                    paddingBottom: padding(20),
                                }}
                                extraScrollHeight={scale(60)}
                                enableAutomaticScroll={false}
                            >
                                <View style={theme.components.authImageWrapperView}>
                                    <Image source={IMAGES.logo} style={theme.components.logoImage} />
                                </View>

                                <View style={styles.contentCard}>
                                    <View style={styles.titleContainer}>
                                        <Text style={styles.cardTitle}>Login Your Account</Text>
                                        <Text style={styles.cardSubtitle}>Please sign in to continue</Text>
                                    </View>

                                    {/* Email Input */}
                                    <CustomInput
                                        label="Your Email"
                                        placeholder="Enter Your Email"
                                        value={values.email}
                                        onChangeText={handleChange("email")}
                                        errorText={errors?.email}

                                    />

                                    {/* Password Input */}
                                    <CustomInput
                                        label="Password"
                                        placeholder="Enter Password"
                                        secureTextEntry={passwordHide}
                                        rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                        onRightIconPress={() => setPasswordHide(!passwordHide)}
                                        value={values.password}
                                        onChangeText={handleChange("password")}
                                        errorText={errors?.password}

                                    />

                                    <Text
                                        style={styles.forgotText}
                                        onPress={() => {
                                            navigation?.navigate('ForgotPassword')
                                        }}>
                                        Forgot Password
                                    </Text>

                                    <AnimatedButton
                                        title="Login Account"
                                        onPress={() => {
                                            dispatch(loginSuccess({
                                                user: {
                                                    email: "test@yopmail.com",
                                                    id: 1,
                                                    name: "Name"
                                                },
                                                token: "123"

                                            }))
                                        }}
                                        containerStyle={{ marginVertical: 10 }}
                                    />
                                </View>
                            </KeyboardAwareScrollView>

                            {/* Footer stays at bottom */}
                            <Text style={styles.footerText}>
                                Don't have an account?{" "}
                                <Text
                                    style={{
                                        fontFamily: FONT_FAMILY.Bold,
                                        color: theme.colors.primary,
                                    }}
                                    onPress={() => navigation.navigate("Register")}
                                >
                                    Signup
                                </Text>
                            </Text>
                        </View>
                    )}
                </Formik>

            </View>
        </LayoutWrapper>
    )
}

export default Login




const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
    },
    contentCard: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: theme?.colors?.primary,
        margin: 10,
        borderRadius: moderateScale(20)
    },
    titleContainer: {
        alignItems: 'center',
        marginVertical: scale(10)

    },
    cardTitle: {
        fontFamily: FONT_FAMILY.Bold,
        fontSize: fontSize(20),

        color: theme?.colors?.textInverse,

    },
    cardSubtitle: {
        fontFamily: FONT_FAMILY.Light,
        color: theme?.colors?.textInverse,
        fontSize: fontSize(16)

    },
    inputContainer: {
        width: "100%",
        marginVertical: marginV(10)
    },
    forgotText: {
        alignSelf: 'flex-end',
        fontFamily: FONT_FAMILY.Medium,
        color: theme?.colors?.textInverse,

    },
    footerText: {
        textAlign: 'center',
        fontFamily: FONT_FAMILY.Medium,
        color: theme.colors.text,
        marginBottom: moderateScale(20),
    },


}))