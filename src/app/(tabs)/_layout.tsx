import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/colors';

export default function MainTabsLayout() {
  return (
    <NativeTabs
      tintColor={Colors.accent}
      iconColor={{ default: Colors.textMuted, selected: Colors.accent }}
      labelStyle={{
        default: { color: Colors.textMuted },
        selected: { color: Colors.accent },
      }}
      backgroundColor={Colors.surface}
      indicatorColor={Colors.statusSurface}
      minimizeBehavior="onScrollDown"
      preferredPlacement="tabBar"
    >
      <NativeTabs.Trigger name="feed">
        <NativeTabs.Trigger.Label>Feed</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md="home"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="create">
        <NativeTabs.Trigger.Label>Create</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'plus.app', selected: 'plus.app.fill' }}
          md="add_box"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="reels">
        <NativeTabs.Trigger.Label>Reels</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'play.rectangle', selected: 'play.rectangle.fill' }}
          md="smart_display"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person', selected: 'person.fill' }}
          md="person"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
