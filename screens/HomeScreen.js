import { useLayoutEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categories, recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';

export default function HomeScreen({ navigation }) {
  const [selected, setSelected] = useState(categories[0]);

  // زر المفضلة في الـ header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
          <Ionicons name="heart" size={26} color="#e63946" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const tabs = [...categories, 'My Food'];
  const filtered = recipes.filter((r) => r.category === selected);

  const onTabPress = (item) => {
    if (item === 'My Food') {
      navigation.navigate('MyFood');
    } else {
      setSelected(item);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={tabs}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        style={styles.bar}
        contentContainerStyle={styles.barContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onTabPress(item)}
            style={[styles.chip, selected === item && styles.chipActive]}
          >
            <Text style={[styles.chipText, selected === item && styles.chipTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No recipes in this category yet.</Text>}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  bar: { flexGrow: 0 },
  barContent: { paddingHorizontal: 12, paddingVertical: 12 },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e8e8e8',
    marginRight: 8,
  },
  chipActive: { backgroundColor: '#ff6b35' },
  chipText: { fontSize: 15, color: '#333' },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  list: { padding: 12 },
  empty: { textAlign: 'center', marginTop: 40, color: '#777' },
});