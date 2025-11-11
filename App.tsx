import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  SafeAreaView
} from "react-native-safe-area-context";
import TBDText from "./src/components/TBDText";
import TBDTextInput from "./src/components/TBDTextInput";
import { DEFAULT_MARGIN } from "./src/constants/TBDConstants";
import { TypeTodo } from "./src/constants/TBDTypes";
import TodoItem from "./src/containers/TodoItem";
import { useTodoStore } from "./src/store/store";

const App = () => {
  const { todos, add, toggle, edit, remove } = useTodoStore();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [nextTodo, setNextTodo] = useState<string>("");

  const onEditOn = () => {
    setIsEditing(!isEditing);
  };

  const onSubmitAdd = () => {
    add(nextTodo);
    setNextTodo("");
  };

  const renderItem = ({ item }: { item: TypeTodo }) => {
    return (
      <TodoItem item={item} onEditOn={onEditOn}
        onToggle={() => toggle(item.id)}
        onEdit={(id, title) => edit(id, title)}
        onDelete={() => remove(item.id)} />
    );
  };

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <TBDText variant={"displayMedium"} style={styles.title}>tasked</TBDText>
          <View style={{ margin: 0 }}>
            {!isEditing && <TBDTextInput label={""} value={nextTodo} onChangeText={setNextTodo} onSubmitEditing={onSubmitAdd} />}
            <FlatList
              data={todos}
              keyExtractor={(item, index) => `${index}${item.title}`}
              renderItem={renderItem}
              ListEmptyComponent={<TBDText style={styles.emptyComponent}>{`\nNo Todo Items available to Display.\nPress on the TextField to continue.`}</TBDText>}
            />
          </View>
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
  }
});

export default App;
