import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../screens/App/Home';
import TabNavigator from './TabNavigator';
import MedicineDetails from '../screens/App/MedicineDetails';
import Disclaimer from '../screens/App/Disclaimer';
import Feedback from '../screens/App/Feedback';
import MemberList from '../screens/App/MemberList';
import EditProfile from '../screens/App/EditProfile';
import AddMember from '../screens/App/AddMember';
import ChangePassword from '../screens/App/ChangePassword';
import PaymentHistory from '../screens/App/PaymentHistory';
import ContactUs from '../screens/App/ContactUs';
import About from '../screens/App/About';
import Faq from '../screens/App/Faq';
import Subscription from '../screens/App/Subscription';
import SelectMedicine from '../screens/App/SelectMedicine';
import TermsCondition from '../screens/App/TermsCondition';
import PrivacyPolicy from '../screens/App/PrivacyPolicy';


const Stack = createNativeStackNavigator();


const AppNavigator = () => {


  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation:'slide_from_right'
      }}
    >
      <Stack.Screen name='MainTabs' component={TabNavigator} />
      <Stack.Screen name='MedicineDetails' component={MedicineDetails} />
      <Stack.Screen name='SelectMedicine' component={SelectMedicine} />
      <Stack.Screen name='Disclaimer' component={Disclaimer} />
      <Stack.Screen name='Feedback' component={Feedback} />
      <Stack.Screen name='MemberList' component={MemberList} />
      <Stack.Screen name='EditProfile' component={EditProfile} />
      <Stack.Screen name='AddMember' component={AddMember} />
      <Stack.Screen name='ChangePassword' component={ChangePassword} />
      <Stack.Screen name='PaymentHistory' component={PaymentHistory} />
      <Stack.Screen name='Subscription' component={Subscription} />
      <Stack.Screen name='Contactus' component={ContactUs} />
      <Stack.Screen name='About' component={About} />
      <Stack.Screen name='Faq' component={Faq} />
      <Stack.Screen name='Terms' component={TermsCondition} />
      <Stack.Screen name='Privacy' component={PrivacyPolicy} />
    </Stack.Navigator>
  )
}

export default AppNavigator