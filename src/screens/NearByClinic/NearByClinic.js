import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Image, Appearance } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import { useTranslation } from "react-i18next";
import { Search, Spacing } from '../../components';
import images from '../../index';
import { Pressable } from 'react-native';
import { NearByStyle } from '../../styles';
import {  darkTheme, lightTheme, SH } from '../../utils';
import { useSelector } from 'react-redux';

const NearByClinic = (props) => {
  const { t } = useTranslation();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const NearByStyles = useMemo(() => NearByStyle(Colors), [Colors]);
  // const NearByStyles = NearByStyle;
  const data = [
    { name: t("Clinic_Name_1"), Location: t("Clinic_Location_1"), doctor_type: t("doctor_type_1"), profilePic: images.Clinic_1 },
    { name: t("Clinic_Name_2"), Location: t("Clinic_Location_2"),doctor_type: t("doctor_type_2"), profilePic: images.Clinic_2},
    { name: t("Clinic_Name_3"), Location: t("Clinic_Location_3"),doctor_type: t("doctor_type_3"), profilePic: images.Clinic_3 },
    { name: t("Clinic_Name_4"), Location: t("Clinic_Location_4"),doctor_type: t("doctor_type_4"), profilePic: images.Clinic_4 },
    { name: t("Clinic_Name_5"), Location: t("Clinic_Location_5"),doctor_type: t("doctor_type_5"), profilePic: images.Clinic_5 },
    { name: t("Clinic_Name_6"), Location: t("Clinic_Location_6"),doctor_type: t("doctor_type_6"), profilePic: images.Clinic_6 },
    { name: t("Clinic_Name_7"), Location: t("Clinic_Location_7"),doctor_type: t("doctor_type_3"), profilePic: images.Clinic_7 },
    { name: t("Clinic_Name_8"), Location: t("Clinic_Location_8"),doctor_type: t("doctor_type_2"), profilePic: images.Clinic_8 },
    { name: t("Clinic_Name_9"), Location: t("Clinic_Location_9"),doctor_type: t("doctor_type_4"), profilePic: images.Clinic_5 },
    { name: t("Clinic_Name_10"), Location: t("Clinic_Location_10"),doctor_type: t("doctor_type_5"), profilePic: images.Clinic_3 }
  ];
  const [selectedCard, setSelectedCard] = useState(null);
  return (
    <ScrollView style={NearByStyles.container}>
      <Spacing space={20} />
      <View style={{paddingHorizontal:SH(20)}}>
        <Search placeholder={t("Search_Clinic")} />
      </View>
      <Spacing space={20} />
      {data.map((item, index) => (
        <Pressable style={[NearByStyles.PaddingHorizontal]} key={index} onPress={() => setSelectedCard(index)}>
          <View style={[NearByStyles.card]}>
            <View style={NearByStyles.cardContent}>
              <Image source={item.profilePic} style={NearByStyles.clinicPic} />
              <View style={NearByStyles.cardText}>
                <Text style={NearByStyles.name}>{item.name}</Text>
                <Text style={NearByStyles.companyblack}>{item.doctor_type}</Text>
                <Text style={NearByStyles.company}>{item.Location}</Text>
              </View>
              {/* <Button
                type="clear"
                icon={<Icon name="phone-call" type="feather" color={Colors.gray_text_color} />}
                buttonStyle={NearByStyles.arrowButton}
              /> */}
            </View>
          </View>
        </Pressable>
      ))}
      <Spacing space={60} />
    </ScrollView>
  );
};
export default NearByClinic;