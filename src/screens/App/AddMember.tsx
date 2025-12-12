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

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// ⭐ Optional Validation Schema
const addMemberSchema = Yup.object().shape({
    name: Yup.string().required("Member name is required"),
    email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});

const AddMember = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();
        const [passwordHide, setPasswordHide] = useState(true)
    

    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header title="Add Member" navigation={navigation} />

            <Formik
                initialValues={{
                    name: "",
                    email: "",
                    password: "",
                }}
                validationSchema={addMemberSchema}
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
                                {/* Member Name */}
                                <CustomInput
                                    label="Member’s Name"
                                    placeholder="Enter Member's Name"
                                    value={values.name}
                                    onChangeText={handleChange("name")}
                                    labelStyle={{ color: theme.colors.text }}
                                    errorText={touched.name ? errors.name : ""}
                                />

                                {/* Email */}
                                <CustomInput
                                    label="Member’s Email"
                                    placeholder="Enter Member’s Email"
                                    value={values.email}
                                    onChangeText={handleChange("email")}
                                    labelStyle={{ color: theme.colors.text }}
                                    keyboardType="email-address"
                                    errorText={touched.email ? errors.email : ""}
                                />

                                {/* Password */}
                                <CustomInput
                                    label="Enter Member’s Password"
                                    placeholder="Enter Member’s Password"
                                    value={values.password}
                                    onChangeText={handleChange("password")}
                                    secureTextEntry={passwordHide}
                                    rightIcon={passwordHide ? IMAGES.passwordShow : IMAGES.passwordHide}
                                    onRightIconPress={() => setPasswordHide(!passwordHide)}
                                    labelStyle={{ color: theme.colors.text }}
                                    errorText={touched.password ? errors.password : ""}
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

export default AddMember;

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.secondaryBackground,
    },
}));
