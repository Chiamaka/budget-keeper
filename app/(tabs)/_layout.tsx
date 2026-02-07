import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, XStack, YStack } from 'tamagui';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={({ state, navigation }) => {
        const currentRoute = state.routes[state.index].name;

        return (
          <XStack style={styles.bottomNav}>
            <YStack
              style={styles.navItem}
              onPress={() => navigation.navigate('index')}
              pressStyle={{ opacity: 0.7 }}
            >
              <MaterialCommunityIcons
                name="view-dashboard"
                size={24}
                color={currentRoute === 'index' ? '#00ff80' : '#8a9a8e'}
              />
              <Text
                color={currentRoute === 'index' ? '#00ff80' : '#8a9a8e'}
                fontSize="$2"
                fontWeight={currentRoute === 'index' ? '600' : '400'}
              >
                Dashboard
              </Text>
            </YStack>
            <YStack
              style={styles.navItem}
              onPress={() => navigation.navigate('history')}
              pressStyle={{ opacity: 0.7 }}
            >
              <MaterialCommunityIcons
                name="history"
                size={24}
                color={currentRoute === 'history' ? '#00ff80' : '#8a9a8e'}
              />
              <Text
                color={currentRoute === 'history' ? '#00ff80' : '#8a9a8e'}
                fontSize="$2"
                fontWeight={currentRoute === 'history' ? '600' : '400'}
              >
                History
              </Text>
            </YStack>
            <YStack
              style={styles.navItemCenter}
              onPress={() => navigation.navigate('allocate')}
              pressStyle={{ opacity: 0.7 }}
            >
              <YStack style={styles.addButton}>
                <Ionicons name="add" size={36} color="#0c1c13" />
              </YStack>
              <Text color="#8a9a8e" fontSize="$2">
                Allocate
              </Text>
            </YStack>
            <YStack
              style={styles.navItem}
              onPress={() => navigation.navigate('settings')}
              pressStyle={{ opacity: 0.7 }}
            >
              <MaterialCommunityIcons
                name="chart-bar"
                size={24}
                color={currentRoute === 'settings' ? '#00ff80' : '#8a9a8e'}
              />
              <Text
                color={currentRoute === 'settings' ? '#00ff80' : '#8a9a8e'}
                fontSize="$2"
                fontWeight={currentRoute === 'settings' ? '600' : '400'}
              >
                Reports
              </Text>
            </YStack>
            <YStack
              style={styles.navItem}
              onPress={() => navigation.navigate('settings')}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons
                name="settings-outline"
                size={24}
                color={currentRoute === 'settings' ? '#00ff80' : '#8a9a8e'}
              />
              <Text
                color={currentRoute === 'settings' ? '#00ff80' : '#8a9a8e'}
                fontSize="$2"
                fontWeight={currentRoute === 'settings' ? '600' : '400'}
              >
                Settings
              </Text>
            </YStack>
          </XStack>
        );
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="history" />
      <Tabs.Screen name="allocate" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#0c1c13',
    paddingBottom: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1a2f1f',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navItemCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00ff80',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00ff80',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
});
