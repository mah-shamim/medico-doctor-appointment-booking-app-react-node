import { StyleSheet } from 'react-native';
import { SF, Fonts, SH} from '../../utils';

export default CategoriestabStyle = (Colors) => StyleSheet.create({
  // export default StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 20,
      backgroundColor: Colors.white_text_color,
    },
    PaddingHorizontal:{
      PaddingHorizontal:SH(20)
    },
    categoryItem: {
      flex: 1,
      alignItems: 'center',
      
    },
    icon: {
      width: 50,
      height: 50,
      marginBottom: 5,
    },
    categoryText: {
      fontSize: 12,
      color: Colors.black_text_color,
      marginBottom:SH(20)
    },
});