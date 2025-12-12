import { fontSize, moderateScale, paddingH, paddingV, verticalScale } from '../utils/responsive';
import { FONT_FAMILY } from '../utils/utils';

export const myTheme = {
  colors: {
    background: '#FFFFFF',
    text: '#000000',
    primary: '#272757',
    buttonBg:'#0B8AAE', 
    textInverse:"#ffffff", 
    inputBg:"#ffffff", 
    inputBorder:"#0A204A33", 
    inputErrorBorder:"#F01414", 
    danger:"#F01414", 
    success:"#43A729", 
    warn:"#FFB402", 
    secondary:"#0E306C", 
    secondaryBackground:"#0A204A",
    statusBarColor:"#0E2B60"
  },
  components: {
    authImageWrapperView:{
        height : verticalScale(200), 
        justifyContent:'center',
    },
    logoImage: {
      width: moderateScale(300),
      height: moderateScale(125),
      resizeMode: 'contain',
      alignSelf:'center'
    },
    authCenterImage:{
       width: moderateScale(300),
      height: moderateScale(125),
      resizeMode: 'contain',
      alignSelf:'center'
    },
    button: {
      deepKey: {},
    },
    icon:{
      width:moderateScale(24), 
      height:moderateScale(24), 
      resizeMode:'contain'
    }, 
     contentContainer: {
        backgroundColor:"#ffffff" ,
        flex: 1,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        ...paddingV(3), 
      ...paddingH(2)
    }, 
    flatListContainer:{
      ...paddingV(3), 
      ...paddingH(3)
    },
      label: {
        marginLeft: moderateScale(0),
        marginBottom: moderateScale(4),
        fontFamily: FONT_FAMILY.Medium,
        fontSize: fontSize(14),
      },

  },
  utils: {
    hexToRGBA: () => {},
  },
};
