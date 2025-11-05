// components/wallpaper-preview-modal.tsx
import { Wallpaper } from '@/types/wallpaper';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WallpaperSettings, WallpaperSetupModal } from './wallpaper-setup-modal';

const { width, height } = Dimensions.get('window');
const PHONE_MOCKUP_HEIGHT = height * 0.5;

interface WallpaperPreviewModalProps {
    visible: boolean;
    wallpaper: Wallpaper | null;
    isFavorite: boolean;
    onClose: () => void;
    onToggleFavorite: () => void;
    onSetWallpaper: () => void;
    onShare: () => void;
    onDownload: () => void;
    onSettings: () => void;
}

export function WallpaperPreviewModal({
    visible,
    wallpaper,
    isFavorite,
    onClose,
    onToggleFavorite,
    onSetWallpaper,
    onShare,
    onDownload,
    onSettings,
}: WallpaperPreviewModalProps) {
    const [showLinkCopied, setShowLinkCopied] = useState(false);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const [showSetupModal, setShowSetupModal] = useState(false);
    const [overlayPadding, setOverlayPadding] = useState(22);

    useEffect(() => {
        if (showLinkCopied) {
            // Fade in
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();

            // Hide after 2 seconds
            const timer = setTimeout(() => {
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }).start(() => {
                    setShowLinkCopied(false);
                });
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [showLinkCopied]);

    const handleShare = () => {
        setShowLinkCopied(true);
        onShare();
    };

    const handleSetWallpaper = () => {
        setOverlayPadding(34);
        setShowSetupModal(true);
    };

    const handleSaveSettings = (settings: WallpaperSettings) => {
        console.log('Wallpaper settings:', settings);
        onSetWallpaper();
    };

    if (!wallpaper) return null;
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            {/* <View style={styles.modalOverlay}>
                {showLinkCopied && (
                    <Animated.View
                        style={[
                            styles.toastContainer,
                            { opacity: fadeAnim }
                        ]}
                    >
                        <Image
                            source={require('../assets/images/Link.png')}
                            style={{ width: 21, height: 21, borderRadius: 6 }}
                            resizeMode="contain"
                        />
                        <Text style={styles.toastText}>Link Copied</Text>
                    </Animated.View>
                )}

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.detailsCard}> */}

            <View style={[styles.overlay, { paddingHorizontal: overlayPadding }]}>
                {showLinkCopied && (
                    <Animated.View
                        style={[
                            styles.toastContainer,
                            { opacity: fadeAnim }
                        ]}
                    >
                        <Image
                            source={require('../assets/images/Link.png')}
                            style={{ width: 21, height: 21, borderRadius: 6 }}
                            resizeMode="contain"
                        />
                        <Text style={styles.toastText}>Link Copied</Text>
                    </Animated.View>
                )}
                <View style={styles.modalContainer}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={onClose}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="close-circle" size={36} color="#FBB03B" />
                        </TouchableOpacity>

                        {/* Phone Mockup */}
                        <View style={styles.mockupContainer}>
                            <View style={styles.phoneMockup}>
                                <View style={styles.phoneNotch} />
                                <Image
                                    source={
                                        typeof wallpaper.imageUri === 'number'
                                            ? wallpaper.imageUri           // for local require() images
                                            : { uri: wallpaper.imageUri }  // for remote URLs
                                    }
                                    style={styles.mockupImage}
                                    resizeMode="cover"
                                />

                                <View style={styles.phoneHomeIndicator} />
                            </View>
                        </View>

                        {/* Details Card */}
                        <Text style={styles.previewTitle}>Preview</Text>

                        {/* Name */}
                        <View style={styles.section}>
                            <Text style={styles.sectionLabel}>Name</Text>
                            <Text style={styles.wallpaperName}>{wallpaper.name}</Text>
                        </View>

                        {/* Tags */}
                        <View style={styles.section}>
                            <Text style={styles.sectionLabel}>Tags</Text>
                            <View style={styles.tagsContainer}>
                                {wallpaper.tags.map((tag, index) => (
                                    <View key={index} style={styles.tag}>
                                        <Text style={styles.tagText}>{tag}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Description */}
                        <View style={styles.descriptionContainer}>
                            <Text style={styles.description} numberOfLines={5}>
                                {wallpaper.description}
                            </Text>
                            <LinearGradient
                                colors={['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.81)']}
                                style={styles.descriptionGradient}
                                pointerEvents="none"
                            />
                        </View>

                        {/* Action Icons */}
                        <View style={styles.actionsRow}>
                            <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                                <Image
                                    source={require('../assets/images/share-2-fill.png')}
                                    style={{ width: 21, height: 21, borderRadius: 6 }}
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButton} onPress={onDownload}>
                                <Image
                                    source={require('../assets/images/mini.png')}
                                    style={{ width: 21, height: 21, borderRadius: 6 }}
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButton} onPress={onSettings}>
                                <Image
                                    source={require('../assets/images/uil_setting.png')}
                                    style={{ width: 21, height: 21, borderRadius: 6 }}
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Main Actions */}
                        <TouchableOpacity
                            style={styles.favoriteButton}
                            onPress={onToggleFavorite}
                        >
                            <Ionicons
                                name={isFavorite ? 'heart' : 'heart-outline'}
                                size={22}
                                color="#000"
                            />
                            <Text style={styles.favoriteButtonText}>
                                {isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.setWallpaperButton}
                            onPress={handleSetWallpaper}
                        >
                            <Text style={styles.setWallpaperButtonText}>Set to Wallpaper</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>

                <WallpaperSetupModal
                    visible={showSetupModal}
                    onClose={() => {
                        setShowSetupModal(false);
                        setOverlayPadding(22);
                    }}
                    onSave={handleSaveSettings}
                />
            </View>
        </Modal >
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        paddingTop: 130,
        paddingBottom: 40,
        paddingHorizontal: 16,

    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        width: '100%',
        maxWidth: 500,
        // maxHeight: '90%',

    },
    scrollContent: {
        padding: 30,
    },
    // modalOverlay: {
    //     flex: 1,
    //     backgroundColor: '#00000080',
    //     paddingTop: 40,
    // },
    toastContainer: {
        position: 'absolute',
        top: 70,
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        zIndex: 1000,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    toastText: {
        fontSize: 16,
        color: '#8F5700',
        fontFamily: 'Poppins-Medium',
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 10,
    },
    scrollView: {
        flex: 1,
    },
    // scrollContent: {
    //     paddingTop: 100,
    //     paddingBottom: 40,
    //     paddingHorizontal: 16,
    // },
    mockupContainer: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 15,
    },
    phoneMockup: {
        width: width * 0.55,
        height: PHONE_MOCKUP_HEIGHT,
        borderRadius: 40,
        backgroundColor: '#1C1C1E',
        overflow: 'hidden',
        borderWidth: 8,
        borderColor: '#1C1C1E',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    phoneNotch: {
        position: 'absolute',
        top: 5,
        left: '66%',
        marginLeft: -60,
        width: 60,
        height: 20,
        backgroundColor: '#000',
        borderRadius: 15,
        zIndex: 10,
    },
    mockupImage: {
        width: '100%',
        height: '100%',
    },
    phoneHomeIndicator: {
        position: 'absolute',
        bottom: 8,
        left: '50%',
        marginLeft: -60,
        width: 120,
        height: 4,
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
        opacity: 0.5,
    },
    detailsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 34,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    previewTitle: {
        fontSize: 32,
        // fontWeight: 'bold',
        color: '#000',
        marginBottom: 24,
        fontFamily: 'Poppins-SemiBold',
    },
    section: {
        marginBottom: 20,
    },
    sectionLabel: {
        fontSize: 14,
        color: '#999',
        marginBottom: 3,
        fontFamily: 'Poppins-Regular',
    },
    wallpaperName: {
        fontSize: 24,
        // fontWeight: 'bold',
        color: '#000',
        fontFamily: 'Poppins-Medium',
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 15,
        paddingVertical: 4,
        borderRadius: 20,
    },
    tagText: {
        fontSize: 14,
        color: '#666',
        fontFamily: 'Poppins-Regular',
    },
    descriptionContainer: {
        position: 'relative',
        marginBottom: 40,
        paddingRight: 10,
    },
    description: {
        fontSize: 14,
        color: '#666',
        lineHeight: 24,
        fontFamily: 'Poppins-Medium',
    },
    descriptionGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    actionButton: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    favoriteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 21,
        paddingVertical: 15,
        paddingHorizontal: 24,
        marginBottom: 12,
        gap: 8,
    },
    favoriteButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        fontFamily: 'Poppins-Medium',
    },
    setWallpaperButton: {
        backgroundColor: '#FBB03B',
        borderRadius: 21,
        paddingVertical: 17,
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#FBB03B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    setWallpaperButtonText: {
        fontSize: 14,
        color: '#FFFFFF',
        fontFamily: 'Poppins-Medium',
    },
});