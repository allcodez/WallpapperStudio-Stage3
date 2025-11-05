// app/browse.tsx
import { CategoryCard } from '@/components/category-card';
import { CATEGORIES } from '@/constants/wallpaper';
import { Category } from '@/types/wallpaper';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function BrowseScreen() {
  const [layoutType, setLayoutType] = useState<'grid' | 'list'>('grid');

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id, name: category.name }
    });
  };


  const renderGridLayout = () => (
    <View style={styles.categoriesList}>
      {CATEGORIES.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onPress={handleCategoryPress}
        />
      ))}
    </View>
  );

  const renderListLayout = () => (
    <View style={styles.listContainer}>
      {CATEGORIES.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={styles.listItem}
          onPress={() => handleCategoryPress(category)}
          activeOpacity={0.7}
        >
          <Image
            source={
              typeof category.imageUri === 'number'
                ? category.imageUri
                : { uri: category.imageUri }
            }
            style={styles.listImage}
          />
          <View style={styles.listContent}>
            <Text style={styles.listTitle}>{category.name}</Text>
            <Text style={styles.listDescription}>{category.description}</Text>
            <View style={styles.listBadge}>
              <Text style={styles.listBadgeText}>{category.wallpaperCount} wallpapers</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>
            <Text style={styles.browseText}>Browse </Text>
            <Text style={styles.categoriesText}>Categories</Text>
          </Text>
          <Text style={styles.subtitle}>
            Explore our curated collections of stunning wallpapers
          </Text>
        </View>

        {/* Layout Toggle */}
        <View style={styles.layoutToggle}>
          <TouchableOpacity
            style={[styles.toggleButton, layoutType === 'grid' && styles.toggleButtonActive]}
            onPress={() => setLayoutType('grid')}
          >
            <Ionicons
              name="grid"
              size={20}
              color={layoutType === 'grid' ? '#FBB03B' : '#999'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, layoutType === 'list' && styles.toggleButtonActive]}
            onPress={() => setLayoutType('list')}
          >
            <Ionicons
              name="list"
              size={20}
              color={layoutType === 'list' ? '#FBB03B' : '#999'}
            />
          </TouchableOpacity>
        </View>

        {/* Render Layout */}
        {layoutType === 'grid' ? renderGridLayout() : renderListLayout()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  scrollView: {
    flex: 1,
  },
  headerSection: {
    padding: 20,
    paddingTop: 24,
  },
  title: {
    fontSize: 24,
    lineHeight: 40,
    fontFamily: 'ClashDisplay-Medium',
  },
  browseText: {
    color: '#FF8C42',
  },
  categoriesText: {
    color: '#FF6B35',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    fontFamily: 'Poppins-Regular',
  },
  layoutToggle: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 20,
    justifyContent: 'flex-end'
  },
  toggleButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#F0F0F0',
  },
  toggleButtonActive: {
    borderColor: '#FBB03B',
    backgroundColor: '#FFF9F0',
  },
  categoriesList: {
    paddingHorizontal: 20,
    gap: 16,
    paddingBottom: 20,
  },
  // List Layout Styles
  listContainer: {
    paddingHorizontal: 20,
    gap: 16,
    paddingBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    // backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    // elevation: 2,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
  },
  listImage: {
    width: 120,
    height: '100%',
    borderRadius: 16,
  },
  listContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  listTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
    fontFamily: 'ClashDisplay-Bold',
  },
  listDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
    lineHeight: 18,
    fontFamily: 'Poppins-Regular',
  },
  listBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  listBadgeText: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'Poppins-Medium',
  },
});