import React, { memo } from "react";
import { Checkbox, CheckboxProps } from "react-native-paper";
import { COLOR_BLACK, COLOR_TEAL, COLOR_TEAL_T } from "../../constants/TBDColors";

const TBDCheckbox = ({ ...props }: CheckboxProps): React.JSX.Element => {
  return (
    <Checkbox.Item mode={"android"} position={"leading"}
      uncheckedColor={COLOR_BLACK} rippleColor={COLOR_TEAL_T}
      color={COLOR_TEAL} label="" {...props} />
  );
};

export default memo(TBDCheckbox);