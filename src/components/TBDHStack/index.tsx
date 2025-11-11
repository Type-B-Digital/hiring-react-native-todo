import React, { memo } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { TBDHStackProps } from "../../constants/TBDTypes";

const TBDHStack = ({ flex = undefined, ph = undefined, pt = undefined, pb = undefined, pv = undefined,
  gap = 0, justifyContent = "flex-start", alignItems = "center", children, ...props }: TBDHStackProps & ViewProps): React.JSX.Element => {
  return (
    <View style={[
      styles.baseContainer,
      { flex, justifyContent, alignItems, paddingBottom: pb, paddingTop: pt, paddingVertical: pv, paddingHorizontal: ph, columnGap: gap },
      { ...props.style }
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    flexDirection: "row"
  }
});

export default memo(TBDHStack);