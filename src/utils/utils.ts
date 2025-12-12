import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export const  IMAGES = {
    logo:require('../localImages/appLogo.png'),
    warn:require('../localImages/warn.png'),
    wrong:require('../localImages/wrong.png'),
    correct:require('../localImages/correct.png'),
    passwordHide: require('../localImages/view.png'),
  passwordShow: require('../localImages/hide.png'),
  verification: require('../localImages/verification.png'),
  forgot: require('../localImages/forgotPassword.png'),
  changePassword: require('../localImages/changePassword.png'),
  searchBar: require('../localImages/searchBar.png'),
  backIcon: require('../localImages/backIcon.png'),
  info: require('../localImages/info.png'),
  search: require('../localImages/searchIcon.png'),
  profile: require('../localImages/profile.png'),
  about: require('../localImages/about.png'),
  faq: require('../localImages/faq.png'),
  group: require('../localImages/group.png'),
  subscription: require('../localImages/archive-book.png'),
  edit: require('../localImages/edit-2.png'),
  lock: require('../localImages/lock.png'),
  contactUs: require('../localImages/tag-user.png'),
  cellPhone: require('../localImages/cellPhone.png'),
  print: require('../localImages/print.png'),
   
}





export const FONT_FAMILY = {
  Thin: 'Montserrat-Thin',
  ExtraLight: 'Montserrat-ExtraLight',
  Light: 'Montserrat-Light',
  Regular: 'Montserrat-Regular',
  Medium: 'Montserrat-Medium',
  SemiBold: 'Montserrat-SemiBold',
  Bold: 'Montserrat-Bold',
  ExtraBold: 'Montserrat-ExtraBold',
  Black: 'Montserrat-Black',

  // Italics (optional)
  ThinItalic: 'Montserrat-ThinItalic',
  ExtraLightItalic: 'Montserrat-ExtraLightItalic',
  LightItalic: 'Montserrat-LightItalic',
  RegularItalic: 'Montserrat-Italic',
  MediumItalic: 'Montserrat-MediumItalic',
  SemiBoldItalic: 'Montserrat-SemiBoldItalic',
  BoldItalic: 'Montserrat-BoldItalic',
  ExtraBoldItalic: 'Montserrat-ExtraBoldItalic',
  BlackItalic: 'Montserrat-BlackItalic',
};




export const variationStyles = (theme: any) => ({
    go: {
        bg: "#20863D0D",
        border: "#20863D30",
        text: theme?.colors?.success,
        icon: IMAGES.correct,
    },

    warn: {
        bg: "#FEFCE8",
        border: "#FCA42252",
        text: theme?.colors?.warn ??  "#FFB800",
        icon: IMAGES.warn,
    },

    stop: {
        bg: "#EF5D5A38",
        border: "#FEF2F2",
        text:  theme?.colors?.danger ?? "#EB5757",
        icon: IMAGES.wrong,
    },
});






export type RootStackParamList = {
  Home: undefined;
  MedicineDetails:undefined;
  Disclaimer: undefined;
  Feedback:undefined;
  MemberList:undefined,
  EditProfile:undefined; 
  AddMember:undefined, 
  ChangePassword:undefined;
  PaymentHistory:undefined;
  About:undefined;
  Subscription:undefined, 
  Contactus:undefined, 
  SelectMedicine:undefined;
  Privacy:undefined; 
  Terms:undefined;
  // add all your screens here...
};
