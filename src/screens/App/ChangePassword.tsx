import { View, Text, ScrollView, StatusBar } from 'react-native';
import React, { useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { IMAGES, RootStackParamList } from '../../utils/utils';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/CustomHeader';
import LayoutWrapper from '../../components/_layoutWrapper';
import CustomInput from '../../components/CustomInput';
import AnimatedButton from '../../components/CustomButton';
import { Formik } from "formik";
import * as Yup from "yup";
import { useSelector } from 'react-redux';
import { RootState } from '../../store/rootReducer';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

  export const ChangePasswordSchema = Yup.object().shape({
    old_password: Yup.string().required('Old password is required'),
    newPassword: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('New password is required'),
    confirmNewPassword: Yup.string()
      .oneOf([Yup.ref('newPassword'), undefined], 'Passwords must match')
      .required('Confirm password is required'),
  });

const ChangePassword = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();
        const [passwordHide, setPasswordHide] = useState(true)


    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header title="Change Password" navigation={navigation} />

            <Formik
                initialValues={{
                    old_password:"", 
                    newPassword:"", 
                    confirmNewPassword:"",
                }}
                validationSchema={ChangePasswordSchema}
                onSubmit={(values) => {
                    console.log("Submitted:", values);
                    // API Call or Redux dispatch here
                }}
            >
                {({ handleChange, handleSubmit, values, errors, touched }) => (
                    <>
                        <ScrollView
                            style={styles.container}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ flexGrow: 1 }}
                        >
                            <View
                                style={[
                                    theme.components.contentContainer,
                                    { gap: 10 },
                                ]}
                            >
                            

                                {/* Email */}
                                 <CustomInput
                                    label="Current Password"
                                    placeholder="Enter Current Password"
                                    value={values.old_password}
                                    onChangeText={handleChange("old_password")}
                                    secureTextEntry={passwordHide}
                                    rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                    onRightIconPress={() => setPasswordHide(!passwordHide)}
                                    labelStyle={{ color: theme.colors.text }}
                                    errorText={touched.old_password ? errors.old_password : ""}
                                />
                                 <CustomInput
                                    label="New Password"
                                    placeholder="Enter New Password"
                                    value={values.newPassword}
                                    onChangeText={handleChange(".newPassword")}
                                    secureTextEntry={passwordHide}
                                    rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                    onRightIconPress={() => setPasswordHide(!passwordHide)}
                                    labelStyle={{ color: theme.colors.text }}
                                    errorText={touched.newPassword ? errors.newPassword : ""}
                                />
                                 <CustomInput
                                    label="Confrim New Password"
                                    placeholder="Re-Enter New Password"
                                    value={values.confirmNewPassword}
                                    onChangeText={handleChange(".confirmNewPassword")}
                                    secureTextEntry={passwordHide}
                                    rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                    onRightIconPress={() => setPasswordHide(!passwordHide)}
                                    labelStyle={{ color: theme.colors.text }}
                                    errorText={touched.confirmNewPassword ? errors.confirmNewPassword : ""}
                                />

                            
                            </View>
                        </ScrollView>

                        {/* Submit Button Fixed at Bottom */}
                        <AnimatedButton
                            title="Submit"
                            onPress={handleSubmit}
                            containerStyle={{ marginBottom: 12 }}
                        />
                    </>
                )}
            </Formik>
        </LayoutWrapper>
    );
};

export default ChangePassword

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.secondaryBackground,
    },
}));
