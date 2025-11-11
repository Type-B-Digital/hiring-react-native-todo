import { StyleSheet } from "react-native";
import { PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  SafeAreaView
} from "react-native-safe-area-context";
import TBDCheckbox from "./src/components/TBDCheckbox";
import TBDTextInput from "./src/components/TBDTextInput";
import { DEFAULT_MARGIN } from "./src/constants/TBDConstants";

const App = () => {
  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <TBDTextInput label={"hansa"} />
          <TBDCheckbox status={"checked"} label={"hansa"} />
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: DEFAULT_MARGIN
  }
});

export default App;
