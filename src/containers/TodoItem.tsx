import React, { memo, useState } from "react";
import { Alert, Keyboard } from "react-native";
import TBDCheckbox from "../components/TBDCheckbox";
import TBDHStack from "../components/TBDHStack";
import TBDIcon from "../components/TBDIcon";
import TBDTextInput from "../components/TBDTextInput";
import { DEFAULT_PADDING } from "../constants/TBDConstants";
import { TodoItemProps } from "../constants/TBDTypes";

const TodoItem = ({ item, onToggle, onEdit, onDelete }: TodoItemProps) => {
  const [editing, setEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(item.title);

  const enableEditing = (): void => {
    setEditing(true);
  };

  const askDelete = (): void => {
    Alert.alert("Delete Todo", `Are you sure to delete todo "${item?.title}"?`,
      [{
        text: "Yes, Delete",
        isPreferred: true,
        onPress: () => onDelete(item.id),
      },
      {
        text: "No",
        style: "cancel",
      }], { cancelable: true }
    );
  };

  const onSubmitEditing = (): void => {
    Keyboard.dismiss();
    Alert.alert("Confirm Edit", "Are you sure to submit changes?",
      [{
        text: "Yes",
        isPreferred: true,
        onPress: () => { onEdit(item.id, editText); setEditing(false); setEditText(item.title); },
      },
      {
        text: "No",
        style: "cancel",
      }], { cancelable: true });
  };

  const onCheckboxPress = (): void => {
    console.log(item.id);
    onToggle(item.id);
  };

  return (
    <>
      {
        !editing ? <TBDHStack justifyContent={"space-between"} >
          <TBDCheckbox label={item.title} status={item.status ? "checked" : "unchecked"} onPress={onCheckboxPress} />
          <TBDHStack gap={DEFAULT_PADDING}>
            {!item.status && <TBDIcon name={"pencil"} onPress={enableEditing} />}
            {!item.status && <TBDIcon name={"window-close"} onPress={askDelete} />}
          </TBDHStack>
        </TBDHStack>
          : <TBDTextInput value={editText} onChangeText={setEditText} onSubmitEditing={onSubmitEditing} />
      }
    </>
  );
};

export default memo(TodoItem);