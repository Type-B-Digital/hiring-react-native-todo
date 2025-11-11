import React, { memo } from "react";
import { StyleSheet } from "react-native";
import { Checkbox, CheckboxItemProps } from "react-native-paper";
import { COLOR_BLACK, COLOR_TEAL, COLOR_TEAL_T } from "../../constants/TBDColors";

const TBDCheckbox = ({ ...props }: CheckboxItemProps): React.JSX.Element => {
  return (
    <Checkbox.Item mode={"android"} position={"leading"}
      uncheckedColor={COLOR_BLACK} rippleColor={COLOR_TEAL_T} labelVariant={"titleLarge"}
      color={COLOR_TEAL} {...props} labelStyle={props.status === "checked" ? styles.strikeThrough : {}} />
  );
};

const styles = StyleSheet.create({
  strikeThrough: {
    textDecorationStyle: "solid",
    textDecorationLine: "line-through"
  }
});

export default memo(TBDCheckbox);