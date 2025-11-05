// app/favourites.tsx
import { WallpaperPreviewModal } from '@/components/wallpaper-preview-modal';
import { WALLPAPERS } from '@/constants/wallpaper';
import { Wallpaper } from '@/types/wallpaper';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function FavouritesScreen() {
    const [favorites, setFavorites] = useState<Set<string>>(new Set(['nature1', 'nature2', 'nature4', 'nature5']));
    const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const favoriteWallpapers = WALLPAPERS.filter(w => favorites.has(w.id));

    const toggleFavorite = (wallpaperId: string) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(wallpaperId)) {
                newFavorites.delete(wallpaperId);
            } else {
                newFavorites.add(wallpaperId);
            }
            return newFavorites;
        });
    };

    const openPreview = (wallpaper: Wallpaper) => {
        setSelectedWallpaper(wallpaper);
        setModalVisible(true);
    };

    const closePreview = () => {
        setModalVisible(false);
        setTimeout(() => setSelectedWallpaper(null), 300);
    };

    const handleSetWallpaper = () => {
        console.log('Set wallpaper:', selectedWallpaper?.name);
        closePreview();
    };

    const handleShare = () => {
        console.log('Share wallpaper:', selectedWallpaper?.name);
    };

    const handleDownload = () => {
        console.log('Download wallpaper:', selectedWallpaper?.name);
    };

    const handleSettings = () => {
        console.log('Wallpaper settings:', selectedWallpaper?.name);
    };

    // Empty State
    if (favoriteWallpapers.length === 0) {
        return (
            <SafeAreaView style={styles.container} edges={['bottom']}>
                <View style={styles.headerSection}>
                    <Text style={styles.title}>
                        <Text style={styles.savedText}>Saved </Text>
                        <Text style={styles.wallpapersText}>Wallpapers</Text>
                    </Text>
                    <Text style={styles.subtitle}>Your saved wallpapers collection</Text>
                </View>

                <View style={styles.emptyState}>
                    <View style={styles.emptyIconContainer}>
                        <Image
                            source={require('../assets/images/fEmpty.png')}
                            style={{ width: 200, height: 200, borderRadius: 6 }}
                            resizeMode="contain"
                        />
                        {/* <View style={styles.emptySlashContainer}>
                            <View style={styles.emptySlash} />
                        </View> */}
                    </View>
                    <Text style={styles.emptyTitle}>No Saved Wallpapers</Text>
                    <Text style={styles.emptyText}>
                        Start saving your favorite wallpapers to see them here
                    </Text>
                    <TouchableOpacity
                        style={styles.browseButton}
                        onPress={() => router.push('/browse')}
                    >
                        <Text style={styles.browseButtonText}>Browse Wallpapers</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    // Content State - Grid of Favorites
    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.headerSection}>
                    <Text style={styles.title}>
                        <Text style={styles.savedText}>Saved </Text>
                        <Text style={styles.wallpapersText}>Wallpapers</Text>
                    </Text>
                    <Text style={styles.subtitle}>Your saved wallpapers collection</Text>
                </View>

                <View style={styles.gridContainer}>
                    {favoriteWallpapers.map((wallpaper, index) => (
                        <TouchableOpacity
                            key={wallpaper.id}
                            style={[styles.gridCard, index % 2 === 0 ? styles.gridCardLeft : styles.gridCardRight]}
                            onPress={() => openPreview(wallpaper)}
                            activeOpacity={0.9}
                        >
                            <Image
                                source={
                                    typeof wallpaper.imageUri === 'number'
                                        ? wallpaper.imageUri
                                        : { uri: wallpaper.imageUri }
                                }
                                style={styles.gridImage}
                                resizeMode="cover"
                            />
                            <View style={styles.gridOverlay} />

                            <TouchableOpacity
                                style={styles.favoriteButton}
                                onPress={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(wallpaper.id);
                                }}
                            >
                                <Ionicons
                                    name="heart"
                                    size={24}
                                    color="#FBB03B"
                                />
                            </TouchableOpacity>

                            <View style={styles.gridContent}>
                                <Text style={styles.gridTitle}>{wallpaper.name}</Text>
                                <View style={styles.gridBadge}>
                                    <Text style={styles.gridBadgeText}>{wallpaper.category}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Wallpaper Preview Modal */}
            <WallpaperPreviewModal
                visible={modalVisible}
                wallpaper={selectedWallpaper}
                isFavorite={selectedWallpaper ? favorites.has(selectedWallpaper.id) : false}
                onClose={closePreview}
                onToggleFavorite={() => selectedWallpaper && toggleFavorite(selectedWallpaper.id)}
                onSetWallpaper={handleSetWallpaper}
                onShare={handleShare}
                onDownload={handleDownload}
                onSettings={handleSettings}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F8',
    },
    headerSection: {
        padding: 20,
        paddingTop: 10,
    },
    title: {
        marginBottom: 4,
        marginTop: 13,
        lineHeight: 40,
        fontSize: 24,
        fontFamily: 'ClashDisplay-Medium',
    },
    savedText: {
        color: '#FF8C42',
    },
    wallpapersText: {
        color: '#FF6B35',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        fontFamily: 'Poppins-Regular',
        marginBottom: 22,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 40,
        // paddingTop: 100,
    },
    emptyIconContainer: {
        position: 'relative',
        marginBottom: 24,
    },
    emptySlashContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptySlash: {
        width: 120,
        height: 3,
        backgroundColor: '#D1D5DB',
        transform: [{ rotate: '-45deg' }],
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
        fontFamily: 'ClashDisplay-Bold',
    },
    emptyText: {
        fontSize: 15,
        color: '#999',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 32,
        fontFamily: 'Poppins-Regular',
    },
    browseButton: {
        backgroundColor: '#FBB03B',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 30,
        elevation: 3,
        shadowColor: '#FBB03B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    browseButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
        fontFamily: 'Poppins-Medium',
    },
    // Grid Layout
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    gridCard: {
        width: CARD_WIDTH,
        height: 280,
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 16,
    },
    gridCardLeft: {
        marginRight: 8,
    },
    gridCardRight: {
        marginLeft: 8,
    },
    gridImage: {
        width: '100%',
        height: '100%',
    },
    gridOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
    favoriteButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    gridContent: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
    },
    gridTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
        fontFamily: 'ClashDisplay-Bold',
    },
    gridBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    gridBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontFamily: 'Poppins-Medium',
    },
});