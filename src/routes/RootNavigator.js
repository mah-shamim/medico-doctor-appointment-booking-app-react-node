import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { darkTheme, Fonts, lightTheme } from '../utils';
import { RouteName, SideNavigator } from '../routes';
import { Call, Categoriestab, ForgotPassword, LanguageScreen, LoginFirstScreen, LoginScreen, AppointmentList, NotificationScreen, OtpSuccessful, OtpVeryfiveScreen, PrivacyPolicyScreen, RegisterScreen, RegistrationSuccessful, ReviewsScreen, SettingsScreen, SplashScreen, Swiperscreen, TasksScreen, ChatScreen } from '../screens';
import FlashMessage from "react-native-flash-message";
import { useSelector } from 'react-redux';
import Translation from '../Language/i18n';
import { AppointmentScreen } from '../screens/Appointment Screen';
import { VideoCall } from '../screens/Video Call';
const RootNavigator = props => {
  const Stack = createStackNavigator();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const headerthemeArrow = {
    headerShown: true,
    title: "",
    headerTintColor: Colors.white_color,
    headerTitleStyle: {
      fontFamily: Fonts.Fonts_Medium,
      color: Colors.white_color
    },
    headerShadowVisible: false,
    headerStyle: {
      backgroundColor: Colors.theme_background
    }
  }
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={RouteName.SPLASH_SCREEN} component={SplashScreen} />
        <Stack.Screen name={RouteName.SWIPER_SCREEN} component={Swiperscreen} />
        <Stack.Screen name={RouteName.LOGINFIRSTSCREEN} component={LoginFirstScreen} />
        <Stack.Screen name={RouteName.LOGIN_SCREEN} component={LoginScreen} />
        <Stack.Screen name={RouteName.REGISTER_SCREEN} component={RegisterScreen} />
        <Stack.Screen name={RouteName.FORGOT_PASSWORD} component={ForgotPassword} />
        <Stack.Screen name={RouteName.OTP_VERYFY_SCREEN} component={OtpVeryfiveScreen} />
        <Stack.Screen name={RouteName.HOME_SCREEN} component={SideNavigator} />
        <Stack.Screen name={RouteName.LANGUAGESCREEN} component={LanguageScreen} />
        <Stack.Screen name={RouteName.APPOINTMENTSCREEN} options=
          {{
            ...headerthemeArrow,
            title: Translation('Appointment'),
            headerTitleAlign: 'center'
          }} component={AppointmentScreen} />
        <Stack.Screen name={RouteName.CATEGORISTAB} options=
          {{
            ...headerthemeArrow,
            title: Translation('Categories'),
            headerTitleAlign: 'center'
          }} component={Categoriestab} />
        <Stack.Screen name={RouteName.VIDEOCALL} options=
          {{
            ...headerthemeArrow,
            title: Translation('VideoCall'),
            headerTitleAlign: 'center'
          }} component={VideoCall} />
        <Stack.Screen name={RouteName.CALL} options=
          {{
            ...headerthemeArrow,
            title: Translation('Calls'),
            headerTitleAlign: 'center'
          }} component={Call} />

        <Stack.Screen name={RouteName.MEEETINGSCREEN} options=
          {{
            ...headerthemeArrow,
            title: Translation('Appointment_List'),
            headerTitleAlign: 'center'
          }}
          component={AppointmentList} />
        <Stack.Screen name={RouteName.SETTING_SCREEN} options=
          {{
            ...headerthemeArrow,
            title: Translation('Settings'),
            headerTitleAlign: 'center'
          }} component={SettingsScreen} />
        <Stack.Screen name={RouteName.NOTIFICTION_SCREEN} options=
          {{
            ...headerthemeArrow,
            title: Translation('Nottification'),
            headerTitleAlign: 'center'
          }} component={NotificationScreen} />
        <Stack.Screen name={RouteName.REVIEWS_SCREEN} options=
          {{
            ...headerthemeArrow,
            title: Translation('Reviews'),
            headerTitleAlign: 'center'
          }} component={ReviewsScreen} />
        <Stack.Screen name={RouteName.PRIVACY_POLICY_SCREEN} options=
          {{
            ...headerthemeArrow,
            title: Translation('Privacy_Policy'),
            headerTitleAlign: 'center'
          }} component={PrivacyPolicyScreen} />
        <Stack.Screen name={RouteName.ChatScreen} options=
          {{
            ...headerthemeArrow,
            title: Translation(''),
            headerTitleAlign: 'center'
          }} component={ChatScreen} />
        <Stack.Screen name={RouteName.REGISTRATIONSUCCESSFUL} component={RegistrationSuccessful} />
        <Stack.Screen name={RouteName.OTPSUCCESSFULL} component={OtpSuccessful} />
        
      </Stack.Navigator>
      <FlashMessage position="top" />
    </NavigationContainer>
  );
}
export default RootNavigator;