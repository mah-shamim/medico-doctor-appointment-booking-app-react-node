import React, { useMemo } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, FlatList } from 'react-native';
import images from '../../index';
import { VectorIcon } from '../../components';
import { Colors, darkTheme, lightTheme, SF } from '../../utils';
import { useSelector } from 'react-redux';
import { ChatScreenStyle } from '../../styles';
import { useTranslation } from 'react-i18next';

const ChatScreen = () => {
   const { t } = useTranslation();
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const ChatScreenStyles = useMemo(() => ChatScreenStyle(Colors), [Colors]);
  const messages = [
    { id: '1', type: 'received', text: 'Hi Imran Syahir, good morning', time: '10:00' },
    { id: '2', type: 'sent', text: 'Hello, good morning\nHow can I help you dear?', time: '10:02' },
    { id: '3', type: 'received', text: 'I face much pain in the teeth\nPlease suggest me.', time: '10:02', image: true },
  ];

  const renderMessage = ({ item }) => (
    <View style={[ChatScreenStyles.messageContainer, item.type === 'sent' ? ChatScreenStyles.sentMessage : ChatScreenStyles.receivedMessage]}>
      {item.image && <Image source={images.img} style={ChatScreenStyles.image} />}
      <Text style={[item.type === 'sent' ? ChatScreenStyles.sendMessageText : ChatScreenStyles.messageText]}>{item.text}</Text>
      <Text style={ChatScreenStyles.messageTime}>{item.time}</Text>
    </View>
  );

  return (
    <View style={ChatScreenStyles.container}>
      <View style={ChatScreenStyles.header}>
        <View style={ChatScreenStyles.profileContainer}>
          <Image
            source={images.user_5}
            style={ChatScreenStyles.profileImage}
          />
          <View>
            <Text style={ChatScreenStyles.profileName}>{t("doctor_name_1")}</Text>
            <Text style={ChatScreenStyles.profileSubtitle}>{t("doctor_type_1")}</Text>
          </View>
        </View>
        <VectorIcon style={ChatScreenStyles.VectorIcon} icon="Ionicons" size={SF(24)} name="ellipsis-vertical" color="white" />
      </View>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={ChatScreenStyles.chatContainer}
      />
      <View style={ChatScreenStyles.inputContainer}>
        <TextInput placeholder="Type Something..." style={ChatScreenStyles.textInput} />
        <TouchableOpacity style={ChatScreenStyles.sendButton}>
          <VectorIcon style={ChatScreenStyles.VectorIcon} icon="Ionicons" size={SF(24)} name="send" color={Colors.white_color} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default ChatScreen;
