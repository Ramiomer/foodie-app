import { Text, View, FlatList, StyleSheet } from 'react-native';
import { recipes } from './data/recipes';

export default function App() {
  return (
    <View style={styles.container}>
      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  item: { fontSize: 18, paddingVertical: 8 },
});