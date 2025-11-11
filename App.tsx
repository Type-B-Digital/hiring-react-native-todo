import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  SafeAreaView
} from "react-native-safe-area-context";
import TBDTextInput from "./src/components/TBDTextInput";
import { DEFAULT_MARGIN } from "./src/constants/TBDConstants";
import { TypeTodo } from "./src/constants/TBDTypes";
import TodoItem from "./src/containers/TodoItem";

const App = () => {
  const [nextTodo, setNextTodo] = useState<string>('');

  const renderItem = ({ item }: { item: TypeTodo }) => {
    return (
      <TodoItem item={item} onToggle={() => { }} onEdit={() => { }} onDelete={() => { }} />
    );
  };

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <View style={{ margin: DEFAULT_MARGIN }}>
            <TBDTextInput label={""} value={nextTodo} onChangeText={setNextTodo} />
            <FlatList
              data={[{
                id: 'string',
                title: 'string',
                status: false,
                createdAt: new Date(),
                updatedAt: undefined
              }, {
                id: 'string2',
                title: 'string',
                status: true,
                createdAt: new Date(),
                updatedAt: undefined
              }]}
              keyExtractor={(item, index) => `${index}${item.title}`}
              renderItem={renderItem}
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
  }
});

export default App;
