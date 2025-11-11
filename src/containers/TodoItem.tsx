import React, { memo, useRef, useState } from "react";
import { Alert, Keyboard, TextInput } from "react-native";
import TBDCheckbox from "../components/TBDCheckbox";
import TBDHStack from "../components/TBDHStack";
import TBDIcon from "../components/TBDIcon";
import TBDTextInput from "../components/TBDTextInput";
import { DEFAULT_MARGIN, DEFAULT_PADDING } from "../constants/TBDConstants";
import { TodoItemProps } from "../constants/TBDTypes";

const TodoItem = ({ item, onEditOn, onToggle, onEdit, onDelete }: TodoItemProps) => {
  const editInput = useRef<TextInput>(null);
  const [editing, setEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(item.title);

  const enableEditing = (): void => {
    editInput?.current?.focus();
    onEditOn();
    setEditing(true);
  };

  const askDelete = (): void => {
    Alert.alert("Delete Todo", `Are you sure to delete todo "${item?.title}"?`,
      [{
        text: "Yes",
        isPreferred: true,
        onPress: () => onDelete(item.id),
      },
      {
        text: "No",
        style: "cancel",
      }],
      { cancelable: true }
    );
  };

  const onSubmitEditing = (): void => {
    Keyboard.dismiss();
    Alert.alert("Confirm Edit", "Are you sure to submit changes?",
      [{
        text: "Yes",
        isPreferred: true,
        onPress: () => { onEdit(item.id, editText); setEditing(false); onEditOn(); },
      },
      {
        text: "No",
        style: "cancel",
      }],
      { cancelable: true }
    );
  };

  const onCheckboxPress = (): void => {
    if (item.status) {
      Alert.alert("Uncheck ?", `Do you really want to uncheck "${item.title}" todo?`,
        [{
          text: "Yes",
          isPreferred: true,
          onPress: () => onToggle(item.id),
        },
        {
          text: "No",
          style: "cancel",
        }],
        { cancelable: true }
      );
    } else {
      onToggle(item.id);
    }
  };

  return (
    <>
      {
        !editing ? <TBDHStack justifyContent={"space-between"}>
          <TBDCheckbox label={item.title} status={item.status ? "checked" : "unchecked"} onPress={onCheckboxPress} />
          <TBDHStack gap={DEFAULT_PADDING} ph={DEFAULT_MARGIN}>
            {!item.status && <TBDIcon name={"pencil"} onPress={enableEditing} />}
            {!item.status && <TBDIcon name={"window-close"} onPress={askDelete} />}
          </TBDHStack>
        </TBDHStack>
          : <TBDTextInput ref={editInput} value={editText} onChangeText={setEditText} onSubmitEditing={onSubmitEditing} />
      }
    </>
  );
};

export default memo(TodoItem);