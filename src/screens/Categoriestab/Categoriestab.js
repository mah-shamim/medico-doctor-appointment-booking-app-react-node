import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, CategoriestabStylesheet, Image } from 'react-native';
import images from '../../index';
import { Search, Spacing } from '../../components';
import { darkTheme, lightTheme, SH } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { CategoriestabStyle } from '../../styles/CategoriestabStyle';
const categories = [
  { id: '1', name: 'General', icon: images.categori_1 },
  { id: '2', name: 'Dentist', icon: images.categori_2 },
  { id: '3', name: 'Ophthalogy', icon: images.categori_3 },
  { id: '4', name: 'Nutrition', icon: images.categori_4 },
  { id: '5', name: 'Neurology', icon: images.categori_5 },
  { id: '6', name: 'Pediatric', icon: images.categori_6 },
  { id: '7', name: 'Radiology', icon: images.categori_7 },
  { id: '8', name: 'Hematology', icon: images.categori_8 },
  { id: '9', name: 'Pathology', icon: images.categori_9 },
  { id: '10', name: 'Oncologist', icon: images.categori_5 },
  { id: '11', name: 'Gastrology', icon: images.categori_4 },
  { id: '12', name: 'Physicians', icon: images.categori_3 },
  { id: '13', name: 'Orthopedist', icon: images.categori_2 },
  { id: '14', name: 'Pulmonology', icon: images.categori_1 },
  { id: '15', name: 'Cardiologist', icon: images.categori_8 },
  { id: '16', name: 'Neurology', icon: images.categori_5 },
  { id: '17', name: 'Pediatric', icon: images.categori_6 },
  { id: '18', name: 'Radiology', icon: images.categori_7 },
  { id: '19', name: 'Hematology', icon: images.categori_8 },
  { id: '19', name: 'Pathology', icon: images.categori_9 },
  { id: '20', name: 'Oncologist', icon: images.categori_5 },
  { id: '21', name: 'Gastrology', icon: images.categori_4 },
  { id: '24', name: 'Pathology', icon: images.categori_9 },
  { id: '25', name: 'Oncologist', icon: images.categori_5 },
  { id: '26', name: 'Radiology', icon: images.categori_7 },
  { id: '27', name: 'Hematology', icon: images.categori_8 },
  { id: '28', name: 'Pathology', icon: images.categori_9 },
  { id: '29', name: 'Oncologist', icon: images.categori_5 },
];

const Categoriestab = () => {
    const { t } = useTranslation();
    const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
    const Colors = isDarkMode ? darkTheme : lightTheme;
    const CategoriestabStyles= useMemo(() => CategoriestabStyle(Colors), [Colors]);
  const renderItem = ({ item }) => (
    <TouchableOpacity style={CategoriestabStyles.categoryItem}>
      <Image source={item.icon} style={CategoriestabStyles.icon} />
      <Text style={CategoriestabStyles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={CategoriestabStyles.container}>
      <Spacing space={20} />
      <View style={[CategoriestabStyles.PaddingHorizontal]}>
        <Search placeholder={t("Search_Categori")} title={t("Search_doctor")} />
      </View>

      <Spacing space={20} />
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={4}
        renderItem={renderItem}
      />
   
    </View>
  );
};


export default Categoriestab;
