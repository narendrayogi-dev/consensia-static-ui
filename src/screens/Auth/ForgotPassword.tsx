import { View, Text, Image } from 'react-native';
import React from 'react';
import LayoutWrapper from '../../components/_layoutWrapper';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FONT_FAMILY, IMAGES } from '../../utils/utils';
import { Formik } from 'formik';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { fontSize, marginV, moderateScale, padding, scale } from '../../utils/responsive';
import AnimatedButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { forgotPasswordSchema } from '../../utils/validations';
import { useNavigation } from '@react-navigation/native';

const ChangePassword = () => {
    const navigation = useNavigation();
    const { theme } = useUnistyles();

    return (
        <LayoutWrapper>
            <View style={styles.container}>

                <Formik
                    initialValues={{ email: '' }}
                    onSubmit={values => { }}
                    validationSchema={forgotPasswordSchema}
                >
                    {({ handleChange, handleSubmit, values, errors }) => (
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
                                            source={IMAGES.forgot}
                                            style={[theme.components.authCenterImage, {
                                                width: scale(200),
                                                resizeMode: 'cover',
                                                height: 200,
                                                // marginVertical: 10,
                                                marginTop: -40,
                                            }]}
                                        />
                                    </View>

                                    {/* Title */}
                                    <Text style={styles.titleText}>Forgot Your Password</Text>

                                    <CustomInput
                                        label="Your Email"
                                        placeholder="Enter Your Email"
                                        value={values.email}
                                        onChangeText={handleChange("email")}
                                        labelStyle={{
                                            color: theme.colors.primary,
                                            fontFamily: FONT_FAMILY.Bold
                                        }}
                                        keyboardType={'email-address'}
                                        placeholderTextColor={theme?.colors?.primary}
                                        containerStyle={{
                                            marginTop: marginV(20),
                                            width: "100%",
                                        }}
                                        errorText={errors?.email}
                                    />

                                </View>
                            </KeyboardAwareScrollView>

                            {/* Footer Button */}
                            <AnimatedButton
                                title="Send"
                                onPress={()=>{
                                    navigation?.navigate('VerificationPassword')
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

export default ChangePassword;



const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
    },

    contentCard: {
        alignItems: 'center',
        // padding: 20,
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
