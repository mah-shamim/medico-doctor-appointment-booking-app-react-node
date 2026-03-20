import React, { useMemo } from 'react';
import { Text, View, ScrollView, TouchableOpacity, Image } from "react-native";
import { HomeTabStyle } from '../../styles';
import { useTranslation } from "react-i18next";
import { darkTheme, lightTheme } from '../../utils';
import {  Search, Spacing, VectorIcon } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { RouteName } from '../../routes';
import { useSelector } from 'react-redux';
import images from '../../index';
const HomeTab = (props) => {
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const HomeTabStyles = useMemo(() => HomeTabStyle(Colors), [Colors]);
  // const HomeTabStyles = HomeTabStyle;
  const { t } = useTranslation();
  const navigation = useNavigation();
  const data = [
    { name: t("doctor_name_1"), type: t("doctor_type_1"),doctor_location: t("doctor_location_1"), profilePic: images.user_1 },
    { name: t("doctor_name_2"), type: t("doctor_type_2"),doctor_location: t("doctor_location_2"), profilePic: images.user_2 },
    { name: t("doctor_name_3"), type: t("doctor_type_3"),doctor_location: t("doctor_location_3"), profilePic: images.user_3 },
    { name: t("doctor_name_4"), type: t("doctor_type_4"),doctor_location: t("doctor_location_4"), profilePic: images.user_4 },
    { name: t("doctor_name_5"), type: t("doctor_type_5"),doctor_location: t("doctor_location_5"), profilePic: images.user_5 },
    { name: t("doctor_name_6"), type: t("doctor_type_6"),doctor_location: t("doctor_location_6"), profilePic: images.user_6 },
  ];
  return (
    <ScrollView style={HomeTabStyles.container}>
      <View style={HomeTabStyles.PaddingHorizontal}>
        <Spacing space={20} />
        <Search placeholder={t("Search_doctor_or_anything")} title={t("Search_doctor")} />
        <Spacing space={20} />
        <Image source={isDarkMode ? images.banner2 : images.banner} style={HomeTabStyles.banner} />
        <Spacing space={20} />
        <View style={HomeTabStyles.Width100}>
          <TouchableOpacity onPress={() => navigation.navigate(RouteName.ADDMEETING)} style={HomeTabStyles.NewFlexRow}>
            <VectorIcon icon="AntDesign" color={Colors.theme_background} name="plussquare" size={20} />
            <Text style={HomeTabStyles.MeetingText}>{t("Doctor")}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate(RouteName.ADDTASK)} style={HomeTabStyles.NewFlexRow}>
            <VectorIcon icon="AntDesign" color={Colors.theme_background} name="plussquare" size={20} />
            <Text style={HomeTabStyles.MeetingText}>{t("Hospital")}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate(RouteName.ADDCALL)} style={HomeTabStyles.NewFlexRow}>
            <VectorIcon icon="AntDesign" color={Colors.theme_background} name="plussquare" size={20} />
            <Text style={HomeTabStyles.MeetingText}>{t("Recipe")}</Text>
          </TouchableOpacity>
        </View>

      </View>

      <View style={HomeTabStyles.upcomingTasks}>
        <Spacing space={20} />
        <Text style={HomeTabStyles.tasksTitle}>{t("Top_Doctors")}</Text>
        <Spacing space={20} />
        {data.map((item, index) => (
          <View key={index} style={HomeTabStyles.task}>
            <View style={HomeTabStyles.taskRow}>
              <Image source={item.profilePic} style={HomeTabStyles.profilePic} />
              <View style={HomeTabStyles.taskTitleView}>
                <Text style={HomeTabStyles.taskTitle}>{item.name}</Text>
                <View style={HomeTabStyles.OverdueView}>
                  <Text style={HomeTabStyles.taskStatusMeeting}>{item.type}</Text>
                  <Text style={[HomeTabStyles.taskStatusOverdue, { color: item.icon_color }]}>{item.status}</Text>
                </View>
              </View>
            </View>
            <View style={HomeTabStyles.taskDetails}>
              <Text style={HomeTabStyles.taskTime}>{item.doctor_location}</Text>
            </View>
          </View>
        ))}
      </View>
      <Spacing space={50} />
    </ScrollView>
  );
};
export default HomeTab;