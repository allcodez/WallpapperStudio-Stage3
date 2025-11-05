// app/settings.tsx
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    const [imageQuality, setImageQuality] = useState('high');
    const [notifications, setNotifications] = useState(true);
    const [isConnected, setIsConnected] = useState(false);
    const [showQualityPicker, setShowQualityPicker] = useState(false);

    const qualityOptions = [
        { label: 'High ( Best Quality )', value: 'high' },
        { label: 'Medium ( Balanced )', value: 'medium' },
        { label: 'Low ( Save Data )', value: 'low' },
    ];

    const handleSaveSettings = () => {
        console.log('Settings saved:', { imageQuality, notifications, isConnected });
        // Add save logic here
    };

    const handleCancel = () => {
        console.log('Settings cancelled');
        // Reset or navigate back
    };

    const toggleConnection = () => {
        setIsConnected(!isConnected);
    };

    const getQualityLabel = () => {
        const option = qualityOptions.find(opt => opt.value === imageQuality);
        return option ? option.label : qualityOptions[0].label;
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Settings</Text>
                    <Text style={styles.subtitle}>
                        Customize your Wallpaper Studio experience
                    </Text>
                </View>

                {/* Wallpaper Setup Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Wallpaper Setup</Text>
                    <Text style={styles.sectionDescription}>
                        Configure your wallpaper settings and enable auto-rotation
                    </Text>

                    {/* Image Quality Dropdown */}
                    <View style={styles.settingCard}>
                        <Text style={styles.settingLabel}>Image Quality</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => setShowQualityPicker(true)}
                        >
                            <Text style={styles.dropdownText}>{getQualityLabel()}</Text>
                            <Ionicons name="chevron-down" size={20} color="#666" />
                        </TouchableOpacity>
                    </View>

                    {/* Notification Toggle */}
                    <View style={styles.settingCard}>
                        <View style={styles.toggleContent}>
                            <Text style={styles.settingLabel}>Notification</Text>
                            <Switch
                                value={notifications}
                                onValueChange={setNotifications}
                                trackColor={{ false: '#E5E5E5', true: '#FBB03B' }}
                                thumbColor="#FFFFFF"
                                style={styles.toggleSwitch}
                            />
                        </View>
                        <Text style={styles.settingDescription}>
                            Get notified about new wallpapers and updates
                        </Text>
                    </View>

                    {/* Action Buttons */}
                    <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.saveButton} onPress={handleSaveSettings}>
                        <Text style={styles.saveButtonText}>Save Settings</Text>
                    </TouchableOpacity>

                    {/* Device Connection */}
                    <View style={styles.deviceSection}>
                        <View style={styles.phoneMockup}>
                            <View style={styles.phoneNotch} />
                            <View style={styles.phoneContent}>
                                <TouchableOpacity
                                    style={[
                                        styles.connectionBadge,
                                        isConnected && styles.connectionBadgeConnected
                                    ]}
                                    onPress={toggleConnection}
                                >
                                    <Ionicons
                                        name={isConnected ? "link" : "link-outline"}
                                        size={18}
                                        color={isConnected ? "#22C55E" : "#666"}
                                    />
                                    <Text style={[
                                        styles.connectionText,
                                        isConnected && styles.connectionTextConnected
                                    ]}>
                                        {isConnected ? 'Connected to device' : 'Not connected'}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={toggleConnection}>
                                    <Text style={styles.disconnectText}>
                                        {isConnected ? 'Click to disconnect' : 'Click to connect'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.phoneHomeIndicator} />
                        </View>
                    </View>
                </View>


            </ScrollView>

            {/* Quality Picker Modal */}
            <Modal
                visible={showQualityPicker}
                transparent
                animationType="fade"
                onRequestClose={() => setShowQualityPicker(false)}
                statusBarTranslucent
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.pickerContainer}>
                        <View style={styles.pickerHeader}>
                            <Text style={styles.pickerTitle}>Select Image Quality</Text>
                            <TouchableOpacity onPress={() => setShowQualityPicker(false)}>
                                <Ionicons name="close" size={24} color="#666" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.pickerOptions}>
                            {qualityOptions.map((option) => (
                                <TouchableOpacity
                                    key={option.value}
                                    style={[
                                        styles.pickerOption,
                                        imageQuality === option.value && styles.pickerOptionSelected
                                    ]}
                                    onPress={() => {
                                        setImageQuality(option.value);
                                        setShowQualityPicker(false);
                                    }}
                                >
                                    <Text style={[
                                        styles.pickerOptionText,
                                        imageQuality === option.value && styles.pickerOptionTextSelected
                                    ]}>
                                        {option.label}
                                    </Text>
                                    {imageQuality === option.value && (
                                        <Ionicons name="checkmark" size={24} color="#FBB03B" />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F8',
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        marginBottom: 24,
    },
    title: {
        color: '#FBB03B',
        marginBottom: 8,
        fontSize: 24,
        fontFamily: 'ClashDisplay-Medium',
    },
    subtitle: {
        fontSize: 14,
        color: '#575757',
        fontFamily: 'Poppins-Regular',
        lineHeight: 22,
    },
    section: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#00000099',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    sectionTitle: {
        fontSize: 24,
        color: '#000',
        marginBottom: 6,
        fontFamily: 'Poppins-Medium',
    },
    sectionDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
    },
    settingCard: {
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#e5e5e5e2',
        borderRadius: 12,
        padding: 16,
        justifyContent: 'space-between',
    },
    settingLabel: {
        fontSize: 20,
        fontWeight: '600',
        color: '#000',
        marginBottom: 8,
        fontFamily: 'Poppins-Regular',
    },
    dropdown: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // backgroundColor: '#F9F9F9',
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    dropdownText: {
        fontSize: 15,
        color: '#999',
        fontFamily: 'Poppins-Regular',
    },
    toggleContent: {
        flex: 1,
        marginRight: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    toggleSwitch: {
        marginBottom: 8,
    },
    settingDescription: {
        fontSize: 13,
        color: '#999',
        fontFamily: 'Poppins-Regular',
        lineHeight: 18,
        marginTop: 4,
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
        marginBottom: 12,
        borderColor: '#E5E5E5',
    },
    cancelButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        fontFamily: 'Poppins-Medium',
    },
    deviceSection: {
        alignItems: 'center',
        marginTop: 20,
    },
    phoneMockup: {
        width: 280,
        height: 520,
        borderRadius: 40,
        backgroundColor: '#E5E5E5',
        borderWidth: 8,
        borderColor: '#D1D5DB',
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    phoneNotch: {
        position: 'absolute',
        top: 0,
        left: '50%',
        marginLeft: -50,
        width: 100,
        height: 25,
        backgroundColor: '#000',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        zIndex: 10,
    },
    phoneContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    connectionBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        marginBottom: 12,
    },
    connectionBadgeConnected: {
        backgroundColor: '#DCFCE7',
        borderColor: '#86EFAC',
    },
    connectionText: {
        fontSize: 14,
        color: '#666',
        fontFamily: 'Poppins-Medium',
    },
    connectionTextConnected: {
        color: '#22C55E',
    },
    disconnectText: {
        fontSize: 13,
        color: '#999',
        fontFamily: 'Poppins-Regular',
    },
    phoneHomeIndicator: {
        position: 'absolute',
        bottom: 8,
        left: '50%',
        marginLeft: -60,
        width: 120,
        height: 4,
        backgroundColor: '#999',
        borderRadius: 2,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.34)',
        justifyContent: 'flex-end',
    },
    pickerContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingBottom: 40,
    },
    pickerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    pickerTitle: {
        fontSize: 18,
        // fontWeight: 'bold',
        color: '#000',
        fontFamily: 'Poppins-Medium',
    },
    pickerOptions: {
        padding: 20,
    },
    pickerOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 16,
        marginBottom: 8,
        backgroundColor: '#F9F9F9',
    },
    pickerOptionSelected: {
        backgroundColor: '#FFF9F0',
        borderWidth: 2,
        borderColor: '#FBB03B',
    },
    pickerOptionText: {
        fontSize: 15,
        color: '#666',
        fontFamily: 'Poppins-Regular',
    },
    pickerOptionTextSelected: {
        color: '#000',
        fontWeight: '600',
    },
});