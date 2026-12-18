import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function RecipeCard({ recipe, onPress }) {
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(recipe.id);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.noImage]} />
      )}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{recipe.name}</Text>
        <Text style={styles.meta}>
          {recipe.prepTime ? `${recipe.prepTime} · ` : ''}{recipe.difficulty || ''}
        </Text>
      </View>
      <TouchableOpacity onPress={() => toggleFavorite(recipe.id)} hitSlop={10}>
        <Ionicons
          name={isFav ? 'heart' : 'heart-outline'}
          size={28}
          color="#e63946"
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  image: { width: 80, height: 80, borderRadius: 10 },
  noImage: { backgroundColor: '#ddd' },
  info: { flex: 1, marginHorizontal: 12 },
  name: { fontSize: 17, fontWeight: '600' },
  meta: { fontSize: 13, color: '#777', marginTop: 4 },
});