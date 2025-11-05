// app/index.tsx (not in tabs folder - drawer root)
import { CategoryCard } from '@/components/category-card';
import { CATEGORIES } from '@/constants/wallpaper';
// import { CATEGORIES } from '@/constants/wallpapers';
import { Category } from '@/types/wallpaper';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const handleCategoryPress = (category: Category) => {
        router.push({
            pathname: '/category/[id]',
            params: { id: category.id, name: category.name }
        });
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <Text style={styles.heroTitle}>
                        <Text style={styles.discoverText}>Discover </Text>
                        <Text style={styles.beautifulText}>Beautiful Wallpapers</Text>
                    </Text>
                    <Text style={styles.heroSubtitle}>
                        Discover curated collections of stunning wallpapers. Browse by category, preview in full-screen, and set your favorites.
                    </Text>
                </View>

                {/* Categories Section */}
                <View style={styles.categoriesSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Categories</Text>
                        <TouchableOpacity onPress={() => router.push('/browse')}>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.categoriesList}>
                        {CATEGORIES.map((category) => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                                onPress={handleCategoryPress}
                            />
                        ))}
                    </View>
                </View>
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
    heroSection: {
        padding: 20,
        paddingTop: 24,
        // backgroundColor: '#FFFFFF',
    },
    heroTitle: {
        fontSize: 24,
        lineHeight: 40,
        fontFamily: 'ClashDisplay-Medium',
    },
    discoverText: {
        color: '#FF8C42',

    },
    beautifulText: {
        color: '#FF6B35',

    },
    heroSubtitle: {
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
        fontFamily: 'Poppins-Regular',

    },
    categoriesSection: {
        padding: 20,
        paddingTop: 15,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: 'Poppins-Medium',
        color: '#000',
    },
    seeAllText: {
        fontSize: 16,
        color: '#999',
        fontFamily: 'Poppins-Regular',
    },
    categoriesList: {
        gap: 16,
    },
});