import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";
import React, { memo } from "react";
import { COLOR_SURFACE_VARIANT, COLOR_TEAL } from "../../constants/TBDColors";
import { DEFAULT_ICON_SIZE } from "../../constants/TBDConstants";
import { TBDIconProps } from "../../constants/TBDTypes";

const TBDIcon = ({ color = COLOR_TEAL, disabled = false, name = "progress-question",
  size = DEFAULT_ICON_SIZE, onPress }: TBDIconProps): React.JSX.Element => {
  return <MaterialDesignIcons name={name} size={size} color={!disabled ? color : COLOR_SURFACE_VARIANT}
    onPress={!disabled ? onPress : () => { }} />;
};

export default memo(TBDIcon);