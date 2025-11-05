// components/category-card.tsx
import { Category } from '@/types/wallpaper';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CategoryCardProps {
    category: Category;
    onPress: (category: Category) => void;
}

export function CategoryCard({ category, onPress }: CategoryCardProps) {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onPress(category)}
            activeOpacity={0.95}
        >
            <ImageBackground
                source={
                    typeof category.imageUri === 'string'
                        ? { uri: category.imageUri }
                        : category.imageUri
                }
                style={styles.background}
                imageStyle={styles.image}
            >

                <View style={styles.overlay} />
                <View style={styles.content}>
                    <Text style={styles.title}>{category.name}</Text>
                    <Text style={styles.description}>{category.description}</Text>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{category.wallpaperCount} wallpapers</Text>
                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 290,
        borderRadius: 20,
        overflow: 'hidden',
    },
    background: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    image: {
        borderRadius: 20,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 24,
        color: '#FFFFFF',
        // marginBottom: 6,
        fontFamily: 'Poppins-Bold',
    },
    description: {
        fontSize: 16,
        color: '#FFFFFF',
        opacity: 0.95,
        marginBottom: 10,
        lineHeight: 22,
        fontFamily: 'Poppins-Regular',
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        paddingHorizontal: 12,
        paddingVertical: 3,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '500',
        fontFamily: 'Poppins-Regular',
    },
});