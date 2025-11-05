// app/_layout.tsx
import { FavoritesProvider } from '@/contexts/favorites-context';
import { Ionicons } from '@expo/vector-icons';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useFonts } from 'expo-font';
import { useNavigation } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

SplashScreen.preventAutoHideAsync();

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

function HeaderLeft() {
  return (
    <View style={styles.headerLeft}>
      <View style={styles.logoIcon}>
        <Image
          source={require('../assets/images/dia.png')}
          style={{ width: 20, height: 20, borderRadius: 6 }}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.headerTitle}>Wallpaper Studio</Text>
    </View>
  );
}

function HeaderRight() {
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  return (
    <Pressable
      onPress={() => navigation.toggleDrawer()}
      style={styles.hamburgerButton}
    >
      <Ionicons name="menu" size={28} color="#000" />
    </Pressable>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'ClashDisplay-Bold': require('../assets/fonts/ClashDisplay-Bold.otf'),
    'ClashDisplay-Semibold': require('../assets/fonts/ClashDisplay-Semibold.otf'),
    'ClashDisplay-Regular': require('../assets/fonts/ClashDisplay-Regular.otf'),
    'ClashDisplay-Medium': require('../assets/fonts/ClashDisplay-Medium.otf'),
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('../assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <FavoritesProvider>
        <Drawer
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{
            drawerPosition: 'right',
            drawerType: 'front',
            drawerStyle: {
              backgroundColor: '#FFFFFF',
              width: 340,
              borderRadius: 0,
            },
            drawerActiveTintColor: '#000',
            drawerInactiveTintColor: '#666',
            drawerLabelStyle: {
              fontSize: 18,
              marginLeft: 12,
              fontFamily: 'Poppins-Regular',
            },
            drawerItemStyle: {
              borderRadius: 0,
              marginHorizontal: 0,
              paddingLeft: 10,
              paddingVertical: 8,
              marginVertical: 0,
              borderBottomWidth: 1,
              borderBottomColor: '#E5E5E5',
            },
            drawerActiveBackgroundColor: 'transparent',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#FFFFFF',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 1,
              borderBottomColor: '#F0F0F0',
            },
            headerTintColor: '#000',
            headerLeft: () => <HeaderLeft />,
            headerRight: () => <HeaderRight />,
            headerTitle: '',
          }}
        >
          <Drawer.Screen
            name="index"
            options={{
              drawerLabel: 'Home',
              drawerIcon: ({ color }) => (
                <Ionicons name="home-outline" size={24} color={color} />
              ),
            }}
          />
          <Drawer.Screen
            name="browse"
            options={{
              drawerLabel: 'Browse',
              drawerIcon: ({ color }) => (
                <Ionicons name="grid-outline" size={24} color={color} />
              ),
            }}
          />
          <Drawer.Screen
            name="favourite"
            options={{
              drawerLabel: 'Favourites',
              drawerIcon: ({ color }) => (
                <Ionicons name="heart-outline" size={24} color={color} />
              ),
            }}
          />
          <Drawer.Screen
            name="setting"
            options={{
              drawerLabel: 'Settings',
              drawerIcon: ({ color }) => (
                <Ionicons name="settings-outline" size={24} color={color} />
              ),
            }}
          />

          <Drawer.Screen
            name="category/[id]"
            options={{
              drawerItemStyle: { display: 'none' },
              headerShown: true,
            }}
          />
        </Drawer>
      </FavoritesProvider>
    </GestureHandlerRootView >
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    paddingTop: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    fontFamily: 'Poppins-Regular',
  },
  hamburgerButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});