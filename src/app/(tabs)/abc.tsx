import { Text } from '@/src/components/ui';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function AbcPage() {
  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <Text>ABC</Text>
    </SafeAreaView>
  );
}
