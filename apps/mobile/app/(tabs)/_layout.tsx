import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

const TAB_BAR_BG = '#1C1C1E';
const ACTIVE = '#FFFFFF';
const INACTIVE = 'rgba(235,235,245,0.4)';

function TabIcon({ label, emoji, focused }: { label: string; emoji: string; focused: boolean }) {
  return (
    <View style={styles.iconWrap}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.label, { color: focused ? ACTIVE : INACTIVE }]}>{label}</Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Home" emoji="🏠" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Search" emoji="🔍" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="rate"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Rate" emoji="⭐" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="History" emoji="📋" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Profile" emoji="👤" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: TAB_BAR_BG,
    borderTopColor: 'rgba(255,255,255,0.08)',
    borderTopWidth: StyleSheet.hairlineWidth,
    height: 80,
    paddingBottom: 4,
  },
  iconWrap: {
    alignItems: 'center',
    gap: 3,
    paddingTop: 4,
  },
  emoji: { fontSize: 22 },
  label: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.1,
  },
});
