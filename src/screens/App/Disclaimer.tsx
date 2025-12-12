import { View, Text, StatusBar, ScrollView, Image } from 'react-native'
import React from 'react'
import LayoutWrapper from '../../components/_layoutWrapper'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import Header from '../../components/CustomHeader'
import { useNavigation } from '@react-navigation/native'
import { FONT_FAMILY, IMAGES, RootStackParamList } from '../../utils/utils'
import { fontSize, moderateScale, paddingV } from '../../utils/responsive'
import AnimatedButton from '../../components/CustomButton'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;


const Disclaimer = () => {
    const { theme } = useUnistyles();
        const navigation = useNavigation<NavigationProp>();

    return (
        <LayoutWrapper>
            <StatusBar backgroundColor={theme?.colors?.statusBarColor ?? "#0E2B60"} barStyle={'light-content'} />
            <Header navigation={navigation} title='Desclaimer' />
            <ScrollView style={styles.container} contentContainerStyle={{
                flexGrow: 1,
            }}>
                <View style={[theme?.components?.contentContainer, {
                    gap: 10
                }]}>
                    <View style={[styles.detailsBox]}>
                       <View style={styles.row}>
                        <Image source={IMAGES.info} style={styles.infoIcon}/>
                        <Text style={styles.infoTitle}>Important Medical Disclaimer</Text>
                       </View>
                       <Text style={styles.descriptionText}>Please read the following disclaimer carefully before using this application.</Text>
                    </View>
                    <View style={styles.content}>
                    <Text style={styles.contentTitle}>Not Medical Advice</Text>
                    <Text style={styles.contentDescription}>The information provided by this application is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</Text>
                    </View>
                    <View style={[styles.detailsBox, {
                        backgroundColor:"#FEF2F2", 
                        borderColor:"#EF5D5A38"
                    }]}>
                       <Text style={[styles.descriptionText, {
                        color:theme?.colors?.danger, 
                        fontSize:fontSize(12)
                       }]}>By using this application, you acknowledge that you have read and understood this disclaimer and agree to its terms.</Text>
                    </View>
                </View>
            </ScrollView>
             <View style={styles.footerView}>
            <AnimatedButton title='I Understand' onPress={()=>{
                navigation?.navigate('Feedback')
            }}/>
            <Text style={styles.footerText}>Last updated: November 15, 2025</Text>

            </View>

        </LayoutWrapper>
    )
}

export default Disclaimer


const styles = StyleSheet.create((theme, rt) => ({
    container: {
        flex: 1,
        backgroundColor: theme?.colors?.secondaryBackground,
    },
    detailsBox: {
        backgroundColor: "#FEFCE8",
        borderWidth: 1,
        borderColor: "#FCA42252",
        borderRadius: 10,
        padding: 8, 
        ...paddingV(2)
    },
    infoIcon:{
        width:moderateScale(26), 
        height:moderateScale(26), 
        resizeMode:'contain'
    }, 
    row:{
        flexDirection:'row', 
        alignItems:'center', 
        gap:5,

    }, 
    infoTitle:{
        fontFamily:FONT_FAMILY.SemiBold,
        fontSize:fontSize(18) 

    }, 
    descriptionText:{
        fontFamily:FONT_FAMILY.Light, 
        fontSize:fontSize(14), 
        color:theme?.colors?.text,
    },
    content:{

    }, 
    contentTitle:{
        fontFamily:FONT_FAMILY.SemiBold, 
    },
    contentDescription:{
        fontFamily:FONT_FAMILY.Regular, 
        fontSize:fontSize(13)
    },
      footerView:{
        padding:10
    }, 
    footerText:{
        textAlign:'center', 
        fontFamily:FONT_FAMILY.Regular, 
    }

}))
