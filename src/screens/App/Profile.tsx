import React from "react";
import {
    View,
    Text,
    StatusBar,
    ScrollView,
    TouchableOpacity,
    Image,
} from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList, IMAGES, FONT_FAMILY } from "../../utils/utils";
import Header from "../../components/CustomHeader";
import LayoutWrapper from "../../components/_layoutWrapper";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ItemProps {
    icon: any;
    title: string;
    onPress?: () => void;
}

const Item: React.FC<ItemProps> = ({ icon, title, onPress }) => {
    const { theme } = useUnistyles();

    return (
        <TouchableOpacity style={styles.row} onPress={onPress}>
            {/* Icon Wrapper */}
            <View style={[styles.iconWrapper, { backgroundColor: "#EAF2FF" }]}>
                <Image source={icon} style={styles.icon} resizeMode="contain" />
            </View>

            {/* Title */}
            <Text style={[styles.title, { color: theme.colors.text }]}>
                {title}
            </Text>

            {/* Right Arrow */}
            <MaterialDesignIcons
                name="chevron-right"
                size={26}
                color={theme.colors.text}
            />
        </TouchableOpacity>
    );
};

const Profile = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();

    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header title="Profile" navigation={navigation} />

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
                    <Item
                        icon={IMAGES.group}
                        title="Manage Member"
                        onPress={() => navigation.navigate("MemberList")}
                    />
                       <Item
                        icon={IMAGES.edit}
                        title="Edit Profile"
                        onPress={() => navigation.navigate("EditProfile")}
                    />
                    <Item
                        icon={IMAGES.subscription}
                        title="Subscription Plan"
                        onPress={() => navigation.navigate("Subscription")}
                    />
                    <Item
                        icon={IMAGES.subscription}
                        title="Paymnet History"
                        onPress={() => navigation.navigate("PaymentHistory")}
                    />
                 
                    <Item
                        icon={IMAGES.lock}
                        title="Change Password"
                        onPress={() => navigation.navigate("ChangePassword")}
                    />

                    <Item
                        icon={IMAGES.cellPhone}
                        title="Contact Us"
                        onPress={() => navigation.navigate("Contactus")}
                    />

                    <Item
                        icon={IMAGES.about}
                        title="Terms and Conditions"
                        onPress={() => navigation.navigate("Terms")}
                    />

                    <Item
                        icon={IMAGES.contactUs}
                        title="Privacy Policy"
                        onPress={() => navigation.navigate("Privacy")}

                    />
                </View>
            </ScrollView>
        </LayoutWrapper>
    );
};

export default Profile;

// --------------------- UNISTYLES v3+ STYLES ---------------------
const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.secondaryBackground,
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 12,
        backgroundColor: theme.colors.background,
        borderWidth:1,
        borderColor:'#DBDBDB',
        borderRadius: 12,
    },

    iconWrapper: {
        width: 48,
        height: 48,
        borderRadius: 99,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },

    icon: {
        width: 24,
        height: 24,
        tintColor:theme?.colors?.secondary
    },

    title: {
        flex: 1,
        fontSize: 16,
        fontFamily: FONT_FAMILY.Medium,
    },
}));
