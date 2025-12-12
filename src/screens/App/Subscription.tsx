// ================================================
// IMPORTS
// ================================================
import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StatusBar,
    FlatList,
    TouchableOpacity,
} from "react-native";
import LayoutWrapper from "../../components/_layoutWrapper";
import AnimatedTabs from "../../components/AnimatedTab";
import { useUnistyles } from "react-native-unistyles";
import Header from "../../components/CustomHeader";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FONT_FAMILY, RootStackParamList } from "../../utils/utils";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";
import { StyleSheet } from "react-native-unistyles";
import { fontSize, moderateScale } from "../../utils/responsive";
import AnimatedButton from "../../components/CustomButton";
import { Divider } from "react-native-paper";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface PlanType {
    id: string;
    name: string;
    type: string;
    amount: number;
    maxUser: number;
    benefits: string[];
}

interface ExpandablePlanProps {
    plan: PlanType;
    expanded: boolean;
    onToggle: () => void;
}


const monthlyPlans: PlanType[] = [
    {
        id: "1",
        name: "Free Trial",
        type: "month",
        amount: 2.48,
        maxUser: 1,
        benefits: [
            "Full medication library",
            "Regular content updates",
            "Cancel anytime",
        ],
    },
    {
        id: "2",
        name: "Premium",
        type: "month",
        amount: 9.99,
        maxUser: 5,
        benefits: [
            "Everything in Free Trial",
            "Unlimited users",
            "Priority support",
        ],
    },
];

const annualPlans: PlanType[] = [
    {
        id: "3",
        name: "Annual Standard",
        type: "year",
        amount: 59.99,
        maxUser: 5,
        benefits: [
            "Save 40% yearly",
            "Full medication library",
            "Unlimited usage",
        ],
    },
];


const ExpandablePlan: React.FC<ExpandablePlanProps> = ({
    plan,
    expanded,
    onToggle,
}) => {
    const { theme } = useUnistyles();

    const rotation = useSharedValue(expanded ? 180 : 0);
    const progress = useSharedValue(expanded ? 1 : 0);

    useEffect(() => {
        rotation.value = withTiming(expanded ? 180 : 0, {
            duration: 250,
            easing: Easing.out(Easing.cubic),
        });

        progress.value = withTiming(expanded ? 1 : 0, {
            duration: 250,
            easing: Easing.out(Easing.cubic),
        });
    }, [expanded]);

    const arrowStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    const contentStyle = useAnimatedStyle(() => ({
        maxHeight: progress.value * 250,
        opacity: progress.value,
    }));

    return (
        <Animated.View style={styles.planCard} >
            <TouchableOpacity style={styles.planHeader} onPress={onToggle}>
                <View>
                    <Text style={styles.planName}>{plan.name}</Text>
                    <Text style={styles.planAmount}>
                        ${plan.amount} / {plan.type}
                    </Text>
                    <Text style={styles.planAmount}>
                        <MaterialDesignIcons name="account-outline" size={20} /> {plan.maxUser}
                    </Text>
                </View>

                <Animated.View style={arrowStyle}>
                    <MaterialDesignIcons
                        name="chevron-down"
                        size={28}
                        color={theme.colors.text}
                    />
                </Animated.View>
            </TouchableOpacity>
            {
                expanded && (<Divider style={{ backgroundColor: theme?.colors?.inputBorder, height: 0.8 }} />)
            }
            <Animated.View style={[styles.planContent, contentStyle, expanded && {
                marginTop: moderateScale(10),

            }]}>
                {plan.benefits.map((b, i) => (
                    <Text key={i} style={styles.benefitText}>
                        <MaterialDesignIcons name="check-circle" color={theme?.colors?.primary} size={18} /> {b}
                    </Text>
                ))}

                <AnimatedButton title="Subscribe" />
            </Animated.View>
        </Animated.View>
    );
};


const Subscription = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();

    const [activeTab, setActiveTab] = useState(0);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const currentPlans = activeTab === 0 ? monthlyPlans : annualPlans;

    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header title="Subscription Plans" navigation={navigation} />

            <AnimatedTabs
                tabs={["Monthly", "Annual"]}
                onTabChange={(i) => {
                    setExpandedId(null);
                    setActiveTab(i);
                }}
                activeColor={theme.colors.primary}
            />
            <FlatList
                data={currentPlans}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 14 }}
                renderItem={({ item }) => (
                    <ExpandablePlan
                        plan={item}
                        expanded={expandedId === item.id}
                        onToggle={() =>
                            setExpandedId(expandedId === item.id ? null : item.id)
                        }
                    />
                )}
            />
        </LayoutWrapper>
    );
};

export default Subscription;


const styles = StyleSheet.create((theme) => ({
    planCard: {
        backgroundColor: theme.colors.background,
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: theme?.colors?.inputBorder
    },

    planHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    planName: {
        fontSize: fontSize(18),
        fontFamily: FONT_FAMILY.Medium,
        color: theme.colors.text,
    },

    planAmount: {
        fontSize: fontSize(16),
        color: theme.colors.secondary,
        fontFamily: FONT_FAMILY.SemiBold
    },

    planContent: {
        overflow: "hidden",
    },

    benefitText: {
        fontSize: 14,
        fontFamily: FONT_FAMILY.Medium,
        color: theme.colors.text,
        marginBottom: 4,
    },

    subscribeBtn: {
        marginTop: 12,
        backgroundColor: theme.colors.primary,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
    },

    subscribeText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
}));
