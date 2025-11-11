import { useRef, useState } from "react";
import { FlatList, StyleSheet, TextInput, View } from "react-native";
import { FAB, PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  SafeAreaView
} from "react-native-safe-area-context";
import TBDText from "./src/components/TBDText";
import TBDTextInput from "./src/components/TBDTextInput";
import { COLOR_SURFACE_VARIANT, COLOR_TEAL } from "./src/constants/TBDColors";
import { DEFAULT_MARGIN } from "./src/constants/TBDConstants";
import { TypeTodo } from "./src/constants/TBDTypes";
import TodoItem from "./src/containers/TodoItem";
import { useTodoStore } from "./src/store/store";

const App = () => {
  const textInput = useRef<TextInput>(null);
  const { todos, add, toggle, edit, remove } = useTodoStore();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [nextTodo, setNextTodo] = useState<string>("");

  const onEditOn = () => {
    setIsEditing(!isEditing);
    setIsAdding(false);
  };

  const onSubmitAdd = () => {
    add(nextTodo);
    setNextTodo("");
    setIsAdding(false);
  };

  const renderItem = ({ item }: { item: TypeTodo }) => {
    return (
      <TodoItem item={item} onEditOn={onEditOn}
        onToggle={() => toggle(item.id)}
        onEdit={(id, title) => edit(id, title)}
        onDelete={() => remove(item.id)} />
    );
  };

  const onFab = ():void => {
    setIsAdding(true);
    textInput?.current?.focus();
  };

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <TBDText variant={"displayMedium"} style={styles.title}>tasked</TBDText>
          <View>
            {(!isEditing && isAdding) && <TBDTextInput ref={textInput} label={""} value={nextTodo} onChangeText={setNextTodo} onSubmitEditing={onSubmitAdd} />}
            <FlatList
              data={todos}
              keyExtractor={(item, index) => `${index}${item.title}`}
              renderItem={renderItem}
              ListEmptyComponent={<TBDText style={styles.emptyComponent}>{`\nNo Todo Items available to Display.\nPress on the TextField to continue.`}</TBDText>}
            />
          </View>
          <FAB icon="plus"
            style={styles.fab}
            color={COLOR_SURFACE_VARIANT}
            onPress={onFab}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  frame: {
    flexDirection: "row",
    marginHorizontal: DEFAULT_MARGIN
  },
  emptyComponent: {
    textAlign: "center"
  },
  title: {
    fontWeight: "bold",
    paddingHorizontal: DEFAULT_MARGIN,
    paddingVertical: DEFAULT_MARGIN
  },
  fab: {
    position: "absolute",
    right: DEFAULT_MARGIN,
    bottom: DEFAULT_MARGIN * 3,
    backgroundColor: COLOR_TEAL
  },
});

export default App;
