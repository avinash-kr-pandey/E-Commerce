import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StyleSheet, View } from 'react-native';

export default function Search() {
  return (
    <View style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title">Discover</ThemedText>
        <ThemedText type="default">Search and explore products</ThemedText>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,

  },
  content: {
    flex: 1,
  },
});