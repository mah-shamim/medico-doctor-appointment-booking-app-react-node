import { StyleSheet } from 'react-native';
import { SF, Fonts, SH} from '../../utils';

export default ChatScreenStyle = (Colors) => StyleSheet.create({
  // export default StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.white_text_color,
    },
    header: {
      backgroundColor: Colors.theme_background,
      height: 100,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    profileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileImage: {
      width: 50,
      height: 50,
      borderRadius: 25,
      marginRight: 12,
    },
    profileName: {
      color: 'white',
      fontSize: 16,
      fontWeight: 'bold',
    },
    profileSubtitle: {
      color: 'white',
      fontSize: 12,
    },
    chatContainer: {
      flex: 1,
      padding: 16,
    },
    messageContainer: {
      marginBottom: 12,
      maxWidth: '80%',
      borderRadius: 12,
      padding: 10,
    },
    sentMessage: {
      backgroundColor:Colors.theme_background,
      alignSelf: 'flex-end',
    },
    receivedMessage: {
      alignSelf: 'flex-start',
      backgroundColor:Colors.white_text_color,
      elevation: 2,
      shadowColor: Colors.black_text_color,
      shadowOffset: { width: 0, height: 4 }, 
      shadowOpacity: 0.2, 
      shadowRadius: 8, 
    },
    messageText: {
      fontSize: 14,
      color: Colors.black_text_color,
    },
    sendMessageText: {
      fontSize: 14,
      color: "#fff",
    },
    messageTime: {
      fontSize: 10,
      color: Colors.gray_text_color,
      marginTop: 5,
      textAlign: 'right',
    },
    image: {
      width: 150,
      height: 100,
      borderRadius: 8,
      marginBottom: 8,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
      borderTopWidth: 0.5,
      borderTopColor:Colors.gray_text_color,
      backgroundColor: Colors.white_text_color,
    },
    textInput: {
      flex: 1,
      height: 40,
      // borderColor: '#DDD',
      // borderWidth: 1,
      borderRadius: 20,
      paddingHorizontal: 15,
      marginRight: 10,
      backgroundColor: Colors.theme_background,
    },
    sendButton: {
      backgroundColor: Colors.theme_background,
      padding: 10,
      borderRadius: 20,
    },
});