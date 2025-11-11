import { StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  SafeAreaView
} from "react-native-safe-area-context";
import TBDCheckbox from "./src/components/TBDCheckbox";
import TBDTextInput from "./src/components/TBDTextInput";
import { DEFAULT_MARGIN } from "./src/constants/TBDConstants";
import TBDText from "./src/components/TBDText";

const App = () => {
  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <View style={{ margin: DEFAULT_MARGIN }}>
            <TBDText variant="titleLarge">tasked</TBDText>
            <TBDTextInput label={"hansa"} />
            <TBDCheckbox status={"unchecked"} label={"hansa"} />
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
