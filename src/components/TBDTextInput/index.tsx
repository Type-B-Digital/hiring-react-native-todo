import React, { memo } from "react";
import { TextInput, TextInputProps } from "react-native-paper";

const TBDTextInput = ({ ...props }: TextInputProps) => {
  return (
    <TextInput mode="flat" {...props} />
  );
};

export default memo(TBDTextInput);