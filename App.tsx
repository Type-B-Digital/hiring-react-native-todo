import { View } from 'react-native';
import {
  SafeAreaProvider
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <View />
    </SafeAreaProvider>
  );
};

export default App;
