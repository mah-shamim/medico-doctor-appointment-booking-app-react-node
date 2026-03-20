import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import { useTranslation } from "react-i18next";
import {  Search, Spacing } from '../../components';
import images from '../../index';
import { Pressable } from 'react-native';
// import { SpacialistStyle } from '../../styles';
import { darkTheme, lightTheme } from '../../utils';
import { useSelector } from 'react-redux';
import { SpacialistStyle } from '../../styles';

const Spacialist = (props) => {
  const { t } = useTranslation();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const SpacialistStyles = useMemo(() => SpacialistStyle(Colors), [Colors]);
  const tabs = [t("All"), t("New")];
  const data = [
    { name: t("doctor_name_1"),doctor_type: t("doctor_type_1"), doctor_location: t("doctor_location_1"), value: '$120,100', profilePic: images.user_9 },
    { name: t("doctor_name_2"),doctor_type: t("doctor_type_2"), doctor_location: t("doctor_location_2"), value: '$80,320', profilePic: images.user_8},
    { name: t("doctor_name_3"),doctor_type: t("doctor_type_3"), doctor_location: t("doctor_location_3"), value: '$350,500', profilePic: images.user_7 },
    { name: t("doctor_name_4"),doctor_type: t("doctor_type_4"), doctor_location: t("doctor_location_4"), value: '$1,260', profilePic: images.user_6},
    { name: t("doctor_name_5"),doctor_type: t("doctor_type_5"), doctor_location: t("doctor_location_5"), value: '$1,260', profilePic: images.user_5 },
    { name: t("doctor_name_6"),doctor_type: t("doctor_type_6"), doctor_location: t("doctor_location_6"), value: '$1,260', profilePic: images.user_4}
  ];
  const [selectedTab, setSelectedTab] = useState('All');
  const [selectedCard, setSelectedCard] = useState(null);
  return (
    <ScrollView style={SpacialistStyles.container}>
      <Spacing space={20} />
      <View style={[SpacialistStyles.PaddingHorizontal]}>
      <Search placeholder={t("Search_doctor")} title={t("Search_doctor")} />
      </View>
      <Spacing space={20} />
      {data.map((item, index) => (
        <Pressable style={[SpacialistStyles.PaddingHorizontal]} key={index} onPress={() => setSelectedCard(index)}>
          <View style={[SpacialistStyles.card]}>
            <View style={SpacialistStyles.cardContent}>
              <Image source={item.profilePic} style={SpacialistStyles.profilePic} />
              <View style={SpacialistStyles.cardText}>
                <Text style={SpacialistStyles.name}>{item.name}</Text>
                <Text style={SpacialistStyles.company}>{item.name}</Text>
                {/* <View style={[SpacialistStyles.PipelineBorder]}> */}
                  <Text style={SpacialistStyles.value}>{item.doctor_location}</Text>
                {/* </View> */}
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
export default Spacialist;