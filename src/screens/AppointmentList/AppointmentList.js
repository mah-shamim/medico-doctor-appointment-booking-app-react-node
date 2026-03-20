import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Appearance } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import { useTranslation } from "react-i18next";
import {  Spacing } from '../../components';
import images from '../../index';
import { Pressable } from 'react-native';
import { SpacialistStyle } from '../../styles';
import {  darkTheme, lightTheme } from '../../utils';
import { useSelector } from 'react-redux';

const AppointmentList = (props) => {
  const { t } = useTranslation();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const SpacialistStyles = useMemo(() => SpacialistStyle(Colors), [Colors]);;
  // const SpacialistStyles = SpacialistStyle
  const tabs = [t("Today"), t("details")];
  const data = [
    { name: t("doctor_name_1"), doctor_type: t("doctor_type_1"), time: t("Today"), profilePic: images.user_1 },
    { name: t("doctor_name_2"), doctor_type: t("doctor_type_2"), time: t("Today"), profilePic: images.user_2 },
    { name: t("doctor_name_3"), doctor_type: t("doctor_type_3"), time: t("Today"), profilePic: images.user_3 },
  ];
  const [selectedTab, setSelectedTab] = useState('Today meetings');
  const [selectedCard, setSelectedCard] = useState(null);
  return (
    <ScrollView style={SpacialistStyles.container}>
      <Spacing space={20} />
      <View style={SpacialistStyles.tabContainer}>
        {tabs.map((tab, index) => (
          <TouchableOpacity style={[SpacialistStyles.tabView, selectedTab === tab && SpacialistStyles.activeTabView]} key={index} onPress={() => setSelectedTab(tab)}>
            <Text style={[SpacialistStyles.tab, selectedTab === tab && SpacialistStyles.activeTab]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Spacing space={20} />
      {data.map((item, index) => (
        <Pressable style={[SpacialistStyles.PaddingHorizontal]} key={index} onPress={() => setSelectedCard(index)}>
          <View style={[SpacialistStyles.card]}>
            <View style={SpacialistStyles.cardContent}>
              <Image source={item.profilePic} style={SpacialistStyles.profilePic} />
              <View style={SpacialistStyles.cardText}>
                <Text style={SpacialistStyles.name}>{item.name}</Text>
                <Text style={SpacialistStyles.company}>{item.doctor_type}</Text>
                <Text style={SpacialistStyles.company}>{item.time}</Text>

              </View>
              <Button
                type="clear"
                icon={<Icon name="arrow-up-right" type="feather" color={Colors.theme_background} />}
                buttonStyle={SpacialistStyles.arrowButton}
              />
            </View>
          </View>
        </Pressable>
      ))}
      <Spacing space={60} />
    </ScrollView>
  );
};
export default AppointmentList;