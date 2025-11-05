// app/category/[id].tsx
import { WallpaperPreviewModal } from '@/components/wallpaper-preview-modal';
import { WALLPAPERS } from '@/constants/wallpaper';
import { useFavorites } from '@/contexts/favorites-context';
import { Wallpaper } from '@/types/wallpaper';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function CategoryDetailScreen() {
    const { id, name } = useLocalSearchParams();
    const [layoutType, setLayoutType] = useState<'grid' | 'list'>('grid');
    // const [favorites, setFavorites] = useState<Set<string>>(new Set());
    const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const { toggleFavorite, isFavorite } = useFavorites();

    const categoryWallpapers = WALLPAPERS.filter(w => w.categoryId === id);

    // const toggleFavorite = (wallpaperId: string) => {
    //     setFavorites(prev => {
    //         const newFavorites = new Set(prev);
    //         if (newisFavorite(wallpaperId)) {
    //             newFavorites.delete(wallpaperId);
    //         } else {
    //             newFavorites.add(wallpaperId);
    //         }
    //         return newFavorites;
    //     });
    // };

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

    const renderGridLayout = () => (
        <View style={styles.gridContainer} key="grid-layout">
            {categoryWallpapers.map((wallpaper, index) => (
                <TouchableOpacity
                    key={`grid-${wallpaper.id}`}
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

                    <Pressable
                        style={styles.favoriteButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            toggleFavorite(wallpaper.id);
                        }}
                    >
                        <Ionicons
                            name={isFavorite(wallpaper.id) ? 'heart' : 'heart-outline'}
                            size={24}
                            color={isFavorite(wallpaper.id) ? '#FBB03B' : '#FFFFFF'}
                        />
                    </Pressable>

                    <View style={styles.gridContent}>
                        <Text style={styles.gridTitle}>{wallpaper.name}</Text>
                        <View style={styles.gridBadge}>
                            <Text style={styles.gridBadgeText}>{wallpaper.category}</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    );

    const renderListLayout = () => (
        <View style={styles.listContainer} key="list-layout">
            {categoryWallpapers.map((wallpaper) => (
                <TouchableOpacity
                    key={`list-${wallpaper.id}`}
                    style={styles.listItem}
                    onPress={() => openPreview(wallpaper)}
                    activeOpacity={0.7}
                >
                    <Image
                        source={
                            typeof wallpaper.imageUri === 'number'
                                ? wallpaper.imageUri
                                : { uri: wallpaper.imageUri }
                        }
                        style={styles.listImage}
                        resizeMode="cover"
                    />
                    <View style={styles.listContent}>
                        <Text style={styles.listTitle}>{wallpaper.name}</Text>
                        <View style={styles.listBadge}>
                            <Text style={styles.listBadgeText}>{wallpaper.category}</Text>
                        </View>
                    </View>
                    <Pressable
                        style={styles.listFavoriteButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            toggleFavorite(wallpaper.id);
                        }}
                    >
                        <Ionicons
                            name={isFavorite(wallpaper.id) ? 'heart' : 'heart-outline'}
                            size={24}
                            color={isFavorite(wallpaper.id) ? '#FBB03B' : '#999'}
                        />
                    </Pressable>
                </TouchableOpacity>
            ))}
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color="#999" />
                    <Text style={styles.backText}>Back to Categories</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Title and Layout Toggle */}
                <View style={styles.titleSection}>
                    <Text style={styles.title}>{name}</Text>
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
                </View>

                {/* Render Layout */}
                <View style={styles.contentContainer}>
                    {layoutType === 'grid' ? renderGridLayout() : renderListLayout()}
                </View>
            </ScrollView>

            {/* Wallpaper Preview Modal */}
            <WallpaperPreviewModal
                visible={modalVisible}
                wallpaper={selectedWallpaper}
                isFavorite={selectedWallpaper ? isFavorite(selectedWallpaper.id) : false}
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
    scrollView: {
        flex: 1,
    },
    header: {
        padding: 20,
        paddingBottom: 10,
        backgroundColor: '#F8F8F8',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    backText: {
        fontSize: 16,
        color: '#999',
        fontFamily: 'Poppins-Regular',
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#000',
        fontFamily: 'ClashDisplay-Bold',
    },
    layoutToggle: {
        flexDirection: 'row',
        gap: 8,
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
    contentContainer: {
        flex: 1,
    },
    // Grid Layout
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        paddingBottom: 20,
        backgroundColor: '#F8F8F8',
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
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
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
    // List Layout
    listContainer: {
        backgroundColor: '#FFFFFF',
        paddingBottom: 20,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    listImage: {
        width: 80,
        height: 80,
        borderRadius: 12,
        marginRight: 16,
    },
    listContent: {
        flex: 1,
    },
    listTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 6,
        fontFamily: 'ClashDisplay-Bold',
    },
    listBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    listBadgeText: {
        fontSize: 11,
        color: '#666',
        fontFamily: 'Poppins-Medium',
    },
    listFavoriteButton: {
        padding: 8,
    },
});