import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FONT_FAMILY, RootStackParamList } from '../../utils/utils';
import Header from '../../components/CustomHeader';
import LayoutWrapper from '../../components/_layoutWrapper';
import AnimatedButton from '../../components/CustomButton';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface DataProps {
    id?: String;
    name?: String;
    email?: String;
    onPress?: () => void;
}

const data: DataProps[] = [
    {
        id: "123",
        name: 'Jane Cooper',
        email: "Jane@gmail.com",
    },

]

const MemberList = () => {
    const { theme } = useUnistyles();
    const navigation = useNavigation<NavigationProp>();

    return (
        <LayoutWrapper>
            <StatusBar
                backgroundColor={theme.colors.statusBarColor}
                barStyle="light-content"
            />

            <Header title="Member List" navigation={navigation} />

            <View
                style={styles.container}
            >
                <View
                    style={[
                        theme.components.contentContainer,
                        { gap: 10 },
                    ]}
                >
                    <FlatList
                        data={data}
                        renderItem={({ item }) => (
                            <View style={styles.card}>

                                {/* Left Section: Name + Email */}
                                <View style={styles.infoSection}>
                                    <Text style={styles.name}>{item?.name}</Text>
                                    <Text style={styles.email}>{item?.email}</Text>
                                </View>

                                {/* Remove Button */}
                                <TouchableOpacity style={styles.removeBtn}>
                                    <Text style={styles.removeText}>Remove</Text>
                                </TouchableOpacity>

                            </View>
                        )}

                    />
                    <AnimatedButton title='Add Member' onPress={()=>{
                        navigation?.navigate('AddMember')
                    }}/>
                </View>
            </View>
        </LayoutWrapper>

    )
}

export default MemberList


const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.secondaryBackground,
    },
    card: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 14,
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        borderColor: "#0A204A33",
        shadowRadius: 4,
    },

    infoSection: {
        flex: 1,
    },

    name: {
        fontSize: 16,
        fontFamily: FONT_FAMILY.Medium,
        color: theme.colors.text,
    },

    email: {
        fontSize: 14,
        marginTop: 2,
        fontFamily: FONT_FAMILY.Light,
        // color: theme.colors.secondary ?? theme.colors.text,
    },

    removeBtn: {
        paddingVertical: 6,
        paddingHorizontal: 14,
        backgroundColor: "#F3E7E7",
        borderRadius: 8,
    },

    removeText: {
        fontSize: 14,
        fontFamily: FONT_FAMILY.Medium,
        color: "#FF0004",
    },

}));
