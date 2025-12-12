import { View, Text, Image } from 'react-native'
import React, { useState } from 'react'
import LayoutWrapper from '../../components/_layoutWrapper'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import { FONT_FAMILY, IMAGES } from '../../utils/utils'
import { Formik } from "formik";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { fontSize, margin, marginV, moderateScale, padding, scale } from '../../utils/responsive'
import AnimatedButton from '../../components/CustomButton'
import CustomInput from '../../components/CustomInput'
import { registerSchema } from '../../utils/validations'
import { useNavigation } from '@react-navigation/native'


const Register = () => {
    const navigation = useNavigation();
    const { theme } = useUnistyles();
    const [passwordHide, setPasswordHide] = useState(true)

    return (
        <LayoutWrapper>
            <View style={styles.container}>

                <Formik
                    initialValues={{ email: '', password: '' }}
                    onSubmit={values => { }}
                    validationSchema={registerSchema}
                >
                    {({ handleChange, handleSubmit, values, errors }) => (
                        <>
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
                                        <Text style={styles.cardTitle}>Create Your Account</Text>
                                        <Text style={styles.cardSubtitle}>It only takes a moment to join us.</Text>
                                    </View>

                                    <CustomInput
                                        label="Your Name"
                                        placeholder="Enter Your Name"
                                    />
                                    <CustomInput
                                        label="Your Email"
                                        placeholder="Enter Your Email"
                                    />

                                    <CustomInput
                                        label="Password"
                                        placeholder="Enter Password"
                                        secureTextEntry={passwordHide}
                                        rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                        onRightIconPress={() => setPasswordHide(!passwordHide)}
                                    />

                                    {/* <Text style={styles.forgotText}>Forgot Password</Text> */}

                                    <AnimatedButton
                                        title="Create Account"
                                        containerStyle={{ marginVertical: 10 }}
                                    />
                                </View>
                            </KeyboardAwareScrollView>

                            <Text style={styles.footerText}>
                                Already have an account?{" "}
                                <Text style={{
                                    fontFamily: FONT_FAMILY.Bold,
                                    color: theme.colors.primary
                                }}
                                    onPress={() => {
                                        navigation.reset({
                                            index: 0,
                                            routes: [{ name: "Login" }],
                                        });
                                    }}

                                >
                                    Login
                                </Text>
                            </Text>
                        </>
                    )}
                </Formik>

            </View>
        </LayoutWrapper>

    )
}

export default Register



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