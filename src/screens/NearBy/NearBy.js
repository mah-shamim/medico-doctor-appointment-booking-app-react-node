import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView,  Image, TouchableOpacity } from 'react-native';
import {  Button, Icon } from 'react-native-elements';
import { useTranslation } from "react-i18next";
import { Search, Spacing } from '../../components';
import images from '../../index';
import { Pressable } from 'react-native';
import { NearByStyle } from '../../styles';
import {  darkTheme, lightTheme } from '../../utils';
import { useSelector } from 'react-redux';

const NearBy = (props) => {
  const { t } = useTranslation();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const NearByStyles = useMemo(() => NearByStyle(Colors), [Colors]);
  // const NearByStyles = NearByStyle;
  const tabs = [t("All"),t("New")];
  const data = [
    { name:t("doctor_name_1"), Email:t("Email_1"), profilePic: images.user_5 },
    { name:t("doctor_name_2"), Email:t("Email_2"), profilePic: images.user_6 },
    { name:t("doctor_name_3"), Email:t("Email_3"), profilePic: images.user_7 },
    { name:t("doctor_name_4"), Email:t("Email_4"), profilePic: images.user_8 },
    { name:t("doctor_name_5"), Email:t("Email_5"), profilePic: images.user_9 },
    { name:t("doctor_name_6"), Email:t("Email_6"), profilePic: images.user_2 },
    { name:t("doctor_name_2"), Email:t("Email_7"), profilePic: images.user_3 },
    { name:t("doctor_name_3"), Email:t("Email_8"), profilePic: images.user_4 },
    { name:t("doctor_name_2"), Email:t("Email_9"), profilePic: images.user_5 },
    { name:t("doctor_name_1"), Email:t("Email_10"), profilePic: images.user_6 }
  ];
  const [selectedTab, setSelectedTab] = useState('All');
  const [selectedCard, setSelectedCard] = useState(null);
  return (
    <ScrollView style={NearByStyles.container}>
      <Spacing space={20} />
      <View style={[NearByStyles.PaddingHorizontal]}>
      <Search placeholder={t("Search_doctor")} title={t("Search_doctor")} />
      </View>
       
        <Spacing space={20} />
      {data.map((item, index) => (
        <Pressable style={[NearByStyles.PaddingHorizontal]} key={index} onPress={() => setSelectedCard(index)}>
          <View style={[NearByStyles.card]}>
            <View style={NearByStyles.cardContent}>
              <Image source={item.profilePic} style={NearByStyles.profilePic} />
              <View style={NearByStyles.cardText}>
                <Text style={NearByStyles.name}>{item.name}</Text>
                <Text style={NearByStyles.company}>{item.Email}</Text>
              </View>
              <Button
                type="clear"
                icon={<Icon name="alert-circle" type="feather" color={Colors.gray_text_color} />}
                buttonStyle={NearByStyles.arrowButton}
              />
            </View>
          </View>
        </Pressable>
      ))}
      <Spacing space={60} />
    </ScrollView>
  );
};
export default NearBy;