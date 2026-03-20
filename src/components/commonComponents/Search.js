import React, { useState, useMemo } from 'react';
import { View } from "react-native";
import { SF, SH, Colors, hexToRgba, SW } from '../../utils';
import { Input, VectorIcon } from '../../components';

const SearchScreenset = (props) => {
    const [value, setValue] = useState('');
    const { placeholder } = props;

    return (
        <Input
            placeholder={placeholder}
            onChangeText={(value) => setValue(value)}
            value={value}
            icon="AntDesign"
            name="search1"
            inputContainerStyle={{ backgroundColor: Colors.white_color }}
        />
    );
};
export default SearchScreenset;
