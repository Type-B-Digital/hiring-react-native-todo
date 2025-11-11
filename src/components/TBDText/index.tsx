import React, { memo } from "react";
import { Text, TextProps } from "react-native-paper";

const TBDText = ({ ...props }: TextProps<any>) => {
  return (
    <Text {...props} />
  );
};

export default memo(TBDText);