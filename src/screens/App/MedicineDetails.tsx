import { View, Text, StatusBar, ScrollView } from 'react-native'
import React from 'react'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import LayoutWrapper from '../../components/_layoutWrapper'
import Header from '../../components/CustomHeader'
import { useNavigation } from '@react-navigation/native'
import { FONT_FAMILY, RootStackParamList } from '../../utils/utils'
import { fontSize } from '../../utils/responsive'
import InfoBox from '../../components/InfoBox'
import AnimatedButton from '../../components/CustomButton'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'


type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const MedicineDetails = () => {
    const { theme } = useUnistyles()
    const navigation = useNavigation<NavigationProp>();
    return (
        <LayoutWrapper>
            <StatusBar backgroundColor={theme?.colors?.statusBarColor} barStyle={'light-content'} />
            <Header title='Atorvastatin' subtitle='Lipitor' navigation={navigation} />
            <ScrollView style={styles.container} contentContainerStyle={{
                flexGrow: 1,
            }}>
                <View style={[theme?.components?.contentContainer, {
                    gap: 10
                }]}>
                    <View style={[styles.detailsBox]}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Generic Name:</Text>
                            <Text style={styles.value} numberOfLines={3}>
                                Atorvastatin
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Brand Name(s):</Text>
                            <Text style={styles.value} numberOfLines={3}>Lipitor</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Drug Class:</Text>
                            <Text style={styles.value} numberOfLines={3}>
                                Statin
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Therapeutic Use(s):</Text>
                            <Text style={styles.value} numberOfLines={3}>
                                High cholesterol
                            </Text>
                        </View>

                    </View>

                    {/* dynamic information box  variations go , stop , warn*/}

                    <View>
                        <InfoBox variant='go' description='Continue as prescribed including morning of surgery.' title='Hey' />
                    </View>

                    <View style={[styles.detailsBox, {
                        backgroundColor: "#F6FAFF",
                        borderColor: "#DBEBFF"
                    }]}>
                        <Text style={[styles.label, {
                            fontFamily: FONT_FAMILY.Bold
                        }]}>Reference(s):</Text>
                        <Text style={[styles.value, {
                            width: '100%',
                            textAlign: 'left',
                            fontFamily: FONT_FAMILY.Regular
                        }]}>
                            American Diabetes Association Professional Practice Committee. 16. Diabetes Care in the Hospital: Standards of Care in Diabetes-2025. Diabetes Care. 2025;48(Suppl 1):S321-S334. PMID: 39651972 pubmed.ncbi.nlm.nih.gov/39651972/.
                        </Text>



                    </View>

                </View>
            </ScrollView>
            <View style={styles.footerView}>
            <AnimatedButton title='Provide Feedback' onPress={()=>{
                navigation?.navigate('Disclaimer')
            }}/>
            <Text style={styles.footerText}>Last updated: November 15, 2025</Text>

            </View>

        </LayoutWrapper>
    )
}

export default MedicineDetails

const styles = StyleSheet.create((theme, rt) => ({
    container: {
        flex: 1,
        backgroundColor: theme?.colors?.secondaryBackground,
    },
    detailsBox: {
        backgroundColor: "#F8F8F8",
        borderWidth: 1,
        borderColor: "#E4E4E4",
        borderRadius: 10,
        padding: 8
    },
    row: {
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: "flex-start",
        marginBottom: 8,
        width: "100%",
    },

    label: {
        width: "45%",
        fontFamily: FONT_FAMILY.Medium,
        fontSize: fontSize(14),
        color: theme.colors.text,
    },

    value: {
        width: "55%",
        fontFamily: FONT_FAMILY.Bold,
        fontSize: fontSize(12),
        color: theme.colors.text,
        flexShrink: 1,
        flexWrap: "wrap",
        textAlign: 'right'

    },
    footerView:{
        padding:10
    }, 
    footerText:{
        textAlign:'center', 
        fontFamily:FONT_FAMILY.Regular, 
    }
}))
