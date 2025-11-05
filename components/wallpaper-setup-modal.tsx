// components/wallpaper-setup-modal.tsx
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

interface WallpaperSetupModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: (settings: WallpaperSettings) => void;
}

export interface WallpaperSettings {
    activated: boolean;
    displayMode: 'fit' | 'fill' | 'stretch' | 'tile';
    autoRotation: boolean;
    lockWallpaper: boolean;
    syncAcrossDevices: boolean;
}

export function WallpaperSetupModal({ visible, onClose, onSave }: WallpaperSetupModalProps) {
    const [settings, setSettings] = useState<WallpaperSettings>({
        activated: false,
        displayMode: 'fit',
        autoRotation: false,
        lockWallpaper: false,
        syncAcrossDevices: false,
    });

    const handleActivate = () => {
        setSettings({ ...settings, activated: true });
    };

    const handleSave = () => {
        onSave(settings);
        onClose();
    };

    const displayModes = [
        { id: 'fit', label: 'Fit', description: 'Scale to fit without cropping' },
        { id: 'fill', label: 'Fill', description: 'Scale to fill the entire screen' },
        { id: 'stretch', label: 'Stretch', description: 'Stretch to fill the screen' },
        { id: 'tile', label: 'Tile', description: 'Repeat the image to fill the screen' },
    ];

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        {/* Header */}
                        <Text style={styles.title}>Wallpaper Setup</Text>
                        <Text style={styles.subtitle}>
                            Configure your wallpaper settings and enable auto-rotation
                        </Text>

                        {/* Activate Wallpaper Section */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Activate Wallpaper</Text>
                            <Text style={styles.sectionDescription}>
                                Set the selected wallpaper as your desktop background
                            </Text>

                            <TouchableOpacity
                                style={[
                                    styles.activateButton,
                                    settings.activated && styles.activateButtonActive
                                ]}
                                onPress={handleActivate}
                                disabled={settings.activated}
                            >
                                {settings.activated && (
                                    <Ionicons name="checkmark-circle" size={20} color="#22C55E" />
                                )}
                                <Text style={[
                                    styles.activateButtonText,
                                    settings.activated && styles.activateButtonTextActive
                                ]}>
                                    {settings.activated ? 'Activated' : 'Activate'}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Display Mode Section */}
                        <Text style={styles.sectionTitle}>Display mode</Text>
                        <View style={[styles.section, styles.optionSection]}>
                            <View style={styles.optionsContainer}>
                                {displayModes.map((mode) => (
                                    <TouchableOpacity
                                        key={mode.id}
                                        style={styles.option}
                                        onPress={() => setSettings({ ...settings, displayMode: mode.id as any })}
                                    >
                                        <View style={styles.optionLeft}>
                                            <View style={[
                                                styles.radio,
                                                settings.displayMode === mode.id && styles.radioSelected
                                            ]}>
                                                {settings.displayMode === mode.id && (
                                                    <View style={styles.radioInner} />
                                                )}
                                            </View>
                                            <View style={styles.optionTextContainer}>
                                                <Text style={styles.optionLabel}>{mode.label}</Text>
                                                <Text style={styles.optionDescription}>{mode.description}</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Auto-Rotation Section */}
                        <View style={styles.toggleSection}>
                            <View style={styles.toggleContent}>
                                <Text style={styles.toggleTitle}>Auto - Rotation</Text>
                                <Text style={styles.toggleDescription}>
                                    Automatically change your wallpaper at regular intervals
                                </Text>
                            </View>
                            <Switch
                                value={settings.autoRotation}
                                onValueChange={(value) => setSettings({ ...settings, autoRotation: value })}
                                trackColor={{ false: '#E5E5E5', true: '#FBB03B' }}
                                thumbColor="#FFFFFF"
                            />
                        </View>

                        {/* Advanced Settings */}
                        <Text style={styles.advancedTitle}>Advanced Settings</Text>

                        <View style={styles.checkboxSection}>
                            <TouchableOpacity
                                style={styles.checkboxRow}
                                onPress={() => setSettings({ ...settings, lockWallpaper: !settings.lockWallpaper })}
                            >
                                <View style={[
                                    styles.radioOption,
                                    settings.lockWallpaper && styles.radioOptionSelected
                                ]}>
                                    {settings.lockWallpaper && (
                                        <View style={styles.radioOptionInner} />
                                    )}
                                </View>
                                <View style={styles.checkboxTextContainer}>
                                    <Text style={styles.checkboxLabel}>Lock Wallpaper</Text>
                                    <Text style={styles.checkboxDescription}>Prevent accidental changes</Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.checkboxRow}
                                onPress={() => setSettings({ ...settings, syncAcrossDevices: !settings.syncAcrossDevices })}
                            >
                                <View style={[
                                    styles.radioOption,
                                    settings.syncAcrossDevices && styles.radioOptionSelected
                                ]}>
                                    {settings.syncAcrossDevices && (
                                        <View style={styles.radioInner} />
                                    )}
                                </View>

                                <View style={styles.checkboxTextContainer}>
                                    <Text style={styles.checkboxLabel}>Sync Across Devices</Text>
                                    <Text style={styles.checkboxDescription}>
                                        Keep wallpaper consistent on all devices
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>

                        {/* Action Buttons */}
                        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                            <Text style={styles.saveButtonText}>Save Settings</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        paddingTop: 150,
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
        padding: 24,
    },
    title: {
        fontSize: 24,
        color: '#000',
        marginBottom: 1,
        fontFamily: 'Poppins-Medium',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
        fontFamily: 'Poppins-Regular',
        lineHeight: 22,
    },
    section: {
        marginBottom: 24,
        padding: 20,
        // backgroundColor: '#F9F9F9',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E5E5',
    },
    sectionTitle: {
        fontSize: 20,
        color: '#000',
        marginBottom: 3,
        fontFamily: 'Poppins-Medium',
    },
    sectionDescription: {
        fontSize: 14,
        color: '#9C9C9C',
        marginBottom: 16,
        fontFamily: 'Poppins-Regular',
    },
    activateButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#e5e5e5c8',
        borderRadius: 30,
        paddingVertical: 8,
        paddingHorizontal: 30,
        gap: 8,
        alignSelf: 'flex-start',
    },
    activateButtonActive: {
        backgroundColor: '#C8FFBD',
        borderColor: '#C8FFBD',
    },
    activateButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#666',
        fontFamily: 'Poppins-SemiBold',
    },
    activateButtonTextActive: {
        color: '#22C55E',
    },
    optionSection: {
        padding: 0,
        paddingHorizontal: 20,
    },
    optionsContainer: {
        // gap: 12,
    },
    option: {
        paddingVertical: 10,
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioSelected: {
        borderColor: '#FBB03B',
    },
    radioInner: {
        width: 17,
        height: 17,
        borderRadius: 20,
        backgroundColor: '#FBB03B',
    },
    radioOption: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    radioOptionSelected: {
        borderColor: '#FBB03B',
    },
    radioOptionInner: {
        width: 16,
        height: 16,
        borderRadius: 3,
        backgroundColor: '#FBB03B',
    },
    optionTextContainer: {
        flex: 1,
    },
    optionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        // marginBottom: 2,
        fontFamily: 'Poppins-Medium',
    },
    optionDescription: {
        fontSize: 14,
        color: '#9C9C9C',
        fontFamily: 'Poppins-Regular',
    },
    toggleSection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        // backgroundColor: '#F9F9F9',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        marginBottom: 24,
    },
    toggleContent: {
        flex: 1,
        marginRight: 16,
    },
    toggleTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 4,
        fontFamily: 'Poppins-SemiBold',
    },
    toggleDescription: {
        fontSize: 14,
        color: '#9C9C9C',
        fontFamily: 'Poppins-Regular',
        lineHeight: 18,
    },
    advancedTitle: {
        fontSize: 20,
        color: '#000',
        marginBottom: 3,
        fontFamily: 'Poppins-Regular',
    },
    checkboxSection: {
        gap: 12,
        marginBottom: 24,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        // backgroundColor: '#F9F9F9',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E5E5',
    },
    // checkbox: {
    //     width: 24,
    //     height: 24,
    //     borderRadius: 6,
    //     borderWidth: 2,
    //     borderColor: '#D1D5DB',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     marginRight: 12,
    //     marginTop: 2,
    // },
    // checkboxChecked: {
    //     backgroundColor: '#FBB03B',
    //     borderColor: '#FBB03B',
    // },
    checkboxTextContainer: {
        flex: 1,
    },
    checkboxLabel: {
        fontSize: 16,
        color: '#000',
        marginBottom: 2,
        fontFamily: 'Poppins-Medium',
    },
    checkboxDescription: {
        fontSize: 14,
        color: '#9C9C9C',
        fontFamily: 'Poppins-Regular',
    },
    saveButton: {
        backgroundColor: '#FBB03B',
        borderRadius: 20,
        paddingVertical: 13,
        alignItems: 'center',
        marginBottom: 12,
    },
    saveButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
        fontFamily: 'Poppins-Medium',
    },
    cancelButton: {
        backgroundColor: '#f0f0f072',
        borderRadius: 20,
        paddingVertical: 13,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E5E5',
    },
    cancelButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        fontFamily: 'Poppins-Medium',
    },
});