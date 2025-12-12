import React, { useState, useEffect } from 'react';
import {
    Text,
    View,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import LayoutWrapper from '../../components/_layoutWrapper';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/CustomHeader';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
    LinearTransition,
} from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FONT_FAMILY } from '../../utils/utils';
import { fontSize } from '../../utils/responsive';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';


interface FaqItem {
    question: string;
    answer: string;
}

interface ExpandableFaqProps {
    question: string;
    answer: string;
    expanded: boolean;
    onToggle: () => void;
}


const ExpandableFaq: React.FC<ExpandableFaqProps> = ({
    question,
    answer,
    expanded,
    onToggle,
}) => {
    const rotation = useSharedValue(expanded ? 180 : 0);
    const progress = useSharedValue(expanded ? 1 : 0);

    useEffect(() => {
        rotation.value = withTiming(expanded ? 180 : 0, {
            duration: 280,
            easing: Easing.out(Easing.cubic),
        });
        progress.value = withTiming(expanded ? 1 : 0, {
            duration: 280,
            easing: Easing.out(Easing.cubic),
        });
    }, [expanded]);

    const arrowStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    const contentStyle = useAnimatedStyle(() => ({
        maxHeight: progress.value * 200,
        opacity: progress.value,
    }));

    return (
        <View style={styles.faqRow}>
            <TouchableOpacity activeOpacity={0.8} onPress={onToggle} style={styles.faqHeader}>
                <Text style={styles.faqText}>{question}</Text>

                <Animated.View style={arrowStyle}>
                    <MaterialDesignIcons
                        name="chevron-down"
                        size={24}
                        color={styles.iconColor.color}
                    />
                </Animated.View>
            </TouchableOpacity>

            <Animated.View style={[styles.faqAnswer, contentStyle]}>
                <Text style={styles.answerText}>{answer}</Text>
            </Animated.View>
        </View>
    );
};


const Faq: React.FC = () => {
    const navigation = useNavigation();
    const { theme } = useUnistyles();

    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const faqData: FaqItem[] = [
        {
            question: 'What is Consensia?',
            answer:
                'Consensia is a decision-support and collaboration app that helps groups gather opinions, analyze feedback, and reach clear, data-driven decisions.',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
        {
            question: 'Is Consensia free to use?',
            answer:
                'Simply sign up with your email ,and you’re ready to start exploring',
        },
    ];

    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header navigation={navigation} title="FAQ's" />

            <View style={{ flex: 1 }}>
                <Animated.FlatList
                    data={faqData}
                    itemLayoutAnimation={LinearTransition.springify()}
                    renderItem={({ item, index }) => (
                        <ExpandableFaq
                            question={item.question}
                            answer={item.answer}
                            expanded={activeIndex === index}
                            onToggle={() =>
                                setActiveIndex(activeIndex === index ? null : index)
                            }
                        />
                    )}
                    keyExtractor={(_, index) => index.toString()}
                    contentContainerStyle={[
                        // theme.components.contentContainer,
                        { paddingVertical: 16, gap: 8,paddingHorizontal:10, paddingBottom: 40 },
                    ]}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </LayoutWrapper>
    );
};

export default Faq;

//
// ⭐ STYLES
//
const styles = StyleSheet.create(theme => ({
    faqRow: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        padding: 12,
        borderRadius: 12,
        backgroundColor: theme.colors.background,
    },

    faqHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },

    faqText: {
        fontSize: fontSize(15),
        fontFamily: FONT_FAMILY.Medium,
        color: theme.colors.text,
        flex: 1,
        paddingRight: 12,
    },

    iconColor: {
        color: theme.colors.text,
    },

    faqAnswer: {
        overflow: 'hidden',
        marginTop: 6,
    },

    answerText: {
        fontSize: fontSize(14),
        color: theme.colors.secondary ?? '#666',
        fontFamily: FONT_FAMILY.Regular,
        lineHeight: 20,
        paddingBottom: 4,
    },
}));
