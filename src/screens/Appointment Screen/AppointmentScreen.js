import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Calendar } from 'react-native-calendars';
import images from '../../index';
import { Colors, darkTheme, Fonts, lightTheme, SF, SH } from '../../utils';
import { Spacing, VectorIcon } from '../../components';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { AppointmentScreenStyle} from '../../styles';

const AppointmentScreen = () => {
  const { t } = useTranslation();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const AppointmentScreenStyles = useMemo(() => AppointmentScreenStyle(Colors), [Colors]);
  return (
    <ScrollView style={AppointmentScreenStyles.container}>
      <View style={AppointmentScreenStyles.profileSection}>
        <Image
          source={images.user_3}
          style={AppointmentScreenStyles.profileImage}
        />
        <Spacing space={10} />
        <Text style={AppointmentScreenStyles.profileName}>{t("doctor_name_1")}</Text>
        <Spacing space={5} />
        <Text style={AppointmentScreenStyles.profileRole}>{t("doctor_type_1")}</Text>
        <Spacing space={20} />
        <View style={AppointmentScreenStyles.iconRow}>
          <TouchableOpacity >
            <VectorIcon icon="Ionicons" size={25} color={Colors.theme_background} style={AppointmentScreenStyles.iconButton} name='call' />
          </TouchableOpacity>
          <TouchableOpacity >
            <VectorIcon icon="Ionicons" color={Colors.theme_background} size={25} style={AppointmentScreenStyles.iconButton} name='chatbubble' />
          </TouchableOpacity>
          <TouchableOpacity >
            <VectorIcon icon="Ionicons" color={Colors.theme_background} size={25} style={AppointmentScreenStyles.iconButton} name='videocam' />
          </TouchableOpacity>
          <TouchableOpacity >
            <VectorIcon icon="Ionicons" color={Colors.theme_background} size={25} style={AppointmentScreenStyles.iconButton} name='mail' />
          </TouchableOpacity>
        </View>
      </View>
      <Spacing space={20} />
      <View style={AppointmentScreenStyles.infoSection}>
        <Text style={AppointmentScreenStyles.infoTitle}>{t("Schedule")}</Text>
        <VectorIcon icon="Ionicons" color={Colors.theme_background} size={25} name='chevron-forward' />
      </View>
      <View style={AppointmentScreenStyles.calendarSection}>
        <Calendar
          style={AppointmentScreenStyles.calendar}
          theme={{
            backgroundColor: Colors.theme_background,
            calendarBackground: Colors.theme_background,
            textSectionTitleColor: Colors.black_text_color,
            selectedDayBackgroundColor: '#4caf50',
            selectedDayTextColor: Colors.red,
            todayTextColor: Colors.black_text_color,
            dayTextColor: Colors.white_text_color,
            textDisabledColor: Colors.black_text_color,
            arrowColor: Colors.white_text_color,
            monthTextColor: Colors.white_text_color,
          }}
          markedDates={{
            '2023-10-12': { marked: true, dotColor: '#ff0000' },
            '2023-10-13': { marked: true, dotColor: '#00ff00' },
            '2023-10-14': { marked: true, dotColor: '#0000ff' },
          }}
        />
      </View>
      <Spacing space={20} />
    </ScrollView>
  );
};



export default AppointmentScreen;
