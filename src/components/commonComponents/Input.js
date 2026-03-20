import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { SF, SH, SW, Fonts, darkTheme,lightTheme } from '../../utils';
import { Input } from '@rneui/themed';
import VectorIcon from './VectoreIcons';
import { useSelector } from "react-redux";

function Inputs({
  title = '',
  placeholder = '',
  titleStyle = {},
  inputStyle = {},
  onChangeText = () => { },
  onFocus = () => { },
  onBlur = () => { },
  value = '',
  textprops = {},
  inputprops = {},
  inputType = null,
  autoCompleteType = '',
  onEndEditing = () => { },
  multiline,
  autoFocus,
  secureTextEntry,
  maxLength,
  leftIcon = {},
  rightIcon = {},
  errorMessage = "",
  disabled = false,
  required = false,
  containerStyle,
  inputContainerStyle,
  numberOfLines,
  name,
  icon,
}) {
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { width: '100%', ...containerStyle, marginBottom: SH(0), },
        inputContainerStyle: {
          width: "100%",
          ...inputContainerStyle,
          borderColor: Colors.light_gray_text_color,
          borderWidth: 0.5,
          borderRadius: 10,
          paddingHorizontal: SH(8),
        },
        input_style: {
          width: '100%',
          fontSize: SF(16),
          fontFamily: Fonts.Poppins_Medium,
          color: Colors.black_text_color,
          paddingVertical: 0,
          paddingHorizontal: SH(10),
          borderRadius: 8,
          textAlignVertical: 'center',
          ...inputStyle,
        },
        inputContainer: {
          paddingLeft: 0,
          paddingRight: 0,
        },
        labelStyle: {
          width: '100%',
          fontSize: SF(16),
          color: Colors.black_text_color,
          fontFamily: Fonts.Poppins_Medium,
          paddingHorizontal: SW(0),
          ...titleStyle,
          fontWeight: '500',
          paddingVertical: SH(5),
        },
        placeholderStyle: {
          fontSize: SF(19),
          color: Colors.theme_background,
          fontFamily: Fonts.Fonts_Medium
        },
        errorStyle: {
          color: Colors.theme_background,
          fontFamily: Fonts.Fonts_Regular,
          margin: 0,
          height: 0,
        },
        IconRoundStyle: {
          // backgroundColor: Colors.theme_background,
          width: SW(35),
          height: SW(35),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 200
        }
      }),
    [title, titleStyle, inputStyle],
  );

  return (
    <View style={styles.container}>
      <Input
        label={title + (required ? "*" : "")}
        placeholder={placeholder}
        onChangeText={(text) => onChangeText(text)}
        leftIcon={<View style={styles.IconRoundStyle}>
          <VectorIcon name={name} size={SF(22)} color={Colors.black_text_color} icon={icon} />
        </View>}
        multiline={multiline}
        placeholderTextColor={Colors.gray_text_color}
        rightIcon={rightIcon}
        numberOfLines={numberOfLines}
        containerStyle={styles.inputContainer}
        errorMessage={errorMessage}
        disabled={disabled}
        onFocus={() => onFocus()}
        onBlur={() => onBlur()}
        autoFocus={autoFocus}
        keyboardType={!inputType ? 'default' : inputType}
        secureTextEntry={secureTextEntry}
        value={value}
        selectionColor={Colors.theme_background}
        maxLength={maxLength}
        {...inputprops}
        errorStyle={styles.errorStyle}
        inputStyle={styles.input_style}
        labelStyle={styles.labelStyle}
        inputContainerStyle={styles.inputContainerStyle}
        onEndEditing={(e) => onEndEditing(e)}
        disabledInputStyle={{ background: "#ddd" }}

      />
    </View>
  );
}

export default Inputs;
