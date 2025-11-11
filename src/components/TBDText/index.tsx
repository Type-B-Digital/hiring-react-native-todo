import React, { memo } from "react";
import { Text, TextProps } from "react-native-paper";

const TBDText = ({ children, ...props }: TextProps<any>) => {
  return (
    <Text {...props}>{children}</Text>
  );
};

export default memo(TBDText);