import { View, Text, ScrollView, StatusBar } from 'react-native';
import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../utils/utils';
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

// ⭐ Optional Validation Schema
const EditSchema = Yup.object().shape({
    name: Yup.string().required("Member name is required"),
    email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
   
});

const EditProfile = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();
    const {user} = useSelector((state:RootState)=>state?.auth);


    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header title="Edit Profile" navigation={navigation} />

            <Formik
                initialValues={{
                    name: user?.name || "",
                    email: user?.email || "",
                }}
                validationSchema={EditSchema}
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
                                    label="Name"
                                    placeholder="Name"
                                    value={values.name}
                                    onChangeText={handleChange("name")}
                                    labelStyle={{ color: theme.colors.text }}
                                    errorText={touched.name ? errors.name : ""}
                                />

                                {/* Email */}
                                <CustomInput
                                    label="Email"
                                    placeholder="Enter Email"
                                    value={values.email}
                                    onChangeText={handleChange("email")}
                                    labelStyle={{ color: theme.colors.text }}
                                    keyboardType="email-address"
                                    errorText={touched.email ? errors.email : ""}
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

export default EditProfile

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.secondaryBackground,
    },
}));
