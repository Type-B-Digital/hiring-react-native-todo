import React, { memo } from "react";
import { TextInput, TextInputProps } from "react-native-paper";
import { COLOR_SURFACE_VARIANT, COLOR_TEAL, COLOR_TRANSPARENT } from "../../constants/TBDColors";

const TBDTextInput = ({ ...props }: TextInputProps) => {
  return (
    <TextInput mode="flat" {...props}
      cursorColor={COLOR_TEAL}
      theme={{ colors: { surfaceVariant: COLOR_SURFACE_VARIANT, } }}
      activeUnderlineColor={COLOR_TRANSPARENT}
      underlineColor={COLOR_TRANSPARENT}
      underlineColorAndroid={COLOR_TRANSPARENT} />
  );
};

export default memo(TBDTextInput);