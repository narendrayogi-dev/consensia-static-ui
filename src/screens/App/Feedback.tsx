import { View, Text, ScrollView, StatusBar } from "react-native";
import React, { useState } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FONT_FAMILY, RootStackParamList } from "../../utils/utils";
import Header from "../../components/CustomHeader";
import LayoutWrapper from "../../components/_layoutWrapper";
import CustomInput from "../../components/CustomInput";
import { useSelector } from "react-redux";
import { RootState } from "../../store/rootReducer";
import { RadioButton, Checkbox } from "react-native-paper";
import { Formik } from "formik";
import AnimatedButton from "../../components/CustomButton";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Feedback = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();
    const { user } = useSelector((state: RootState) => state?.auth);

    const feedbackOptions = [
        "General Feedback",
        "Incorrect Medication Guidance",
    ];

    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme?.colors?.statusBarColor ?? "#0E2B60"}
                barStyle={"light-content"}
            />

            <Header navigation={navigation} title="Feedback" />

            <Formik
                initialValues={{
                    name: user?.name ?? "",
                    email: user?.email ?? "",
                    feedbackType: feedbackOptions[0],
                    comment: "",
                    contactYou: false,
                }}
                onSubmit={(values) => {
                    console.log("Feedback Submitted", values);
                }}
            >
                {({ values, handleChange, handleSubmit, setFieldValue }) => (
                    <ScrollView
                        style={styles.container}
                        contentContainerStyle={{ flexGrow: 1 }}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View
                            style={[
                                theme?.components?.contentContainer,
                                { gap: 12 },
                            ]}
                        >
                            {/* Name */}
                            <CustomInput
                                value={values.name}
                                onChangeText={handleChange("name")}
                                label="Name"
                                labelStyle={{ color: theme?.colors?.text }}
                            />

                            {/* Email */}
                            <CustomInput
                                value={values.email}
                                onChangeText={handleChange("email")}
                                label="Email Address"
                                labelStyle={{ color: theme?.colors?.text }}
                            />

                            {/* Feedback Type */}
                            <Text style={theme?.components?.label}>
                                Feedback Type
                            </Text>

                            <RadioButton.Group
                                onValueChange={(value) =>
                                    setFieldValue("feedbackType", value)
                                }
                                value={values.feedbackType}
                            >
                                {feedbackOptions.map((option, index) => (
                                    <View key={index} style={styles.radioRow}>
                                        <RadioButton
                                            value={option}
                                            color={theme.colors.primary}
                                            uncheckedColor={theme.colors.text}
                                        />
                                        <Text style={[styles.radioText, { color: theme.colors.text }]}>
                                            {option}
                                        </Text>
                                    </View>
                                ))}
                            </RadioButton.Group>

                            {/* Comment Input */}
                            <CustomInput
                                label="Comment"
                                placeholder="Write your feedback..."
                                labelStyle={{ color: theme?.colors?.text }}
                                value={values.comment}
                                multiline={true}
                                onChangeText={handleChange("comment")}
                                containerStyle={{ height: 130 }}
                                inputStyle={{
                                    height: "100%",
                                    textAlignVertical: "top",
                                }}
                            />

                            {/* Checkbox */}
                            <View style={styles.checkboxRow}>
                                <Checkbox
                                    status={values.contactYou ? "checked" : "unchecked"}
                                    onPress={() =>
                                        setFieldValue(
                                            "contactYou",
                                            !values.contactYou
                                        )
                                    }
                                    color={theme.colors.primary}
                                />
                                <Text
                                    style={[
                                        styles.checkboxText,
                                        { color: theme.colors.text },
                                    ]}
                                >
                                    Do you want us to contact you?
                                </Text>
                            </View>

                            {/* Submit Button */}
                            <View style={{ marginVertical: 20 }}>
                                <AnimatedButton title="Update Feedback" />
                            </View>
                        </View>
                    </ScrollView>
                )}
            </Formik>
        </LayoutWrapper>
    );
};

export default Feedback;

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme?.colors?.secondaryBackground,
    },

    radioRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 4,
    },

    radioText: {
        fontSize: 15,
        marginLeft: 4,
        fontFamily: FONT_FAMILY.Medium

    },

    checkboxRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
    },

    checkboxText: {
        fontSize: 15,
        marginLeft: 4,
        fontFamily: FONT_FAMILY.Medium
    },
}));
