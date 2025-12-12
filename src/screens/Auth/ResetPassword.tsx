import { View, Text, Image } from 'react-native';
import React, { useState } from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FONT_FAMILY, IMAGES } from '../../utils/utils';
import { Formik } from 'formik';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { fontSize, marginV, moderateScale, padding, scale } from '../../utils/responsive';
import AnimatedButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { resetPasswordSchema } from '../../utils/validations';
import { useNavigation } from '@react-navigation/native';

const ResetPassword = () => {
    const navigation = useNavigation();
    const { theme } = useUnistyles();
    const [passwordHide, setPasswordHide] = useState(true)
    const [passwordHide2, setPasswordHide2] = useState(true)


    return (
        <LayoutWrapper>
            <View style={styles.container}>

                <Formik
                    initialValues={{
                        password: "",
                        confirmPassword: "",
                    }}
                    validationSchema={resetPasswordSchema}
                    onSubmit={values => {
                        navigation.reset({
                            index: 0,
                            routes: [{ name: "Login" }],
                        });
                    }}
                >
                    {({ handleChange, handleSubmit, values, errors, touched }) => (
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
                                extraScrollHeight={scale(60)}
                                enableAutomaticScroll={false}
                            >

                                {/* Main Card */}
                                <View style={styles.contentCard}>

                                    {/* Centered Image */}
                                    <View style={{ alignItems: "center" }}>
                                        <Image
                                            source={IMAGES.changePassword}
                                            style={[
                                                theme.components.authCenterImage,
                                                {
                                                    width: scale(200),
                                                    height: 200,
                                                    resizeMode: "cover",
                                                    marginTop: -40,
                                                },
                                            ]}
                                        />
                                    </View>

                                    {/* Title */}
                                    <Text style={styles.titleText}>Create New Password</Text>

                                    {/* Password */}
                                    <CustomInput
                                        label="Enter New Password"
                                        placeholder="Enter New Password"
                                        secureTextEntry={passwordHide}
                                        rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                        onRightIconPress={() => setPasswordHide(!passwordHide)}
                                        value={values.password}
                                        onChangeText={handleChange("password")}
                                        labelStyle={{
                                            color: theme.colors.primary,
                                            fontFamily: FONT_FAMILY.Bold,
                                        }}
                                        containerStyle={{
                                            marginTop: marginV(20),
                                            width: "100%",
                                        }}
                                        errorText={touched.password && errors.password}
                                    />

                                    {/* Confirm Password */}
                                    <CustomInput
                                        label="Enter Confirm Password"
                                        placeholder="Re-enter Password"
                                        secureTextEntry={passwordHide2}
                                        rightIcon={passwordHide2 ? IMAGES.passwordShow : IMAGES.passwordHide}
                                        onRightIconPress={() => setPasswordHide2(!passwordHide2)}
                                        value={values.confirmPassword}
                                        onChangeText={handleChange("confirmPassword")}
                                        labelStyle={{
                                            color: theme.colors.primary,
                                            fontFamily: FONT_FAMILY.Bold,
                                        }}
                                        containerStyle={{
                                            marginTop: marginV(15),
                                            width: "100%",
                                        }}
                                        errorText={touched.confirmPassword && errors.confirmPassword}
                                    />

                                </View>
                            </KeyboardAwareScrollView>

                            {/* Footer Button */}
                            <AnimatedButton
                                title="Submit"
                                onPress={handleSubmit}
                                containerStyle={{ marginVertical: 15 }}
                            />
                        </View>
                    )}
                </Formik>

            </View>
        </LayoutWrapper>
    );
};

export default ResetPassword;



const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
    },

    contentCard: {
        alignItems: 'center',
        marginHorizontal: 15,
        backgroundColor: theme.colors.card,
        borderRadius: moderateScale(20),
    },

    titleText: {
        fontFamily: FONT_FAMILY.Bold,
        fontSize: fontSize(20),
        color: theme.colors.primary,
        marginVertical: moderateScale(10),
        textAlign: "center",
    },
}));
