import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from './AppText';

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
  backgroundColor?: string;
}

export default function AppHeader({
  title,
  showBackButton = false,
  onBackPress,
  rightComponent,
  backgroundColor = '#fff',
}: AppHeaderProps) {
  return (
    <SafeAreaView
      className="border-b border-gray-200"
      style={{ backgroundColor }}
      edges={['top']}
    >
      <View className="flex-row items-center h-14 px-4">
        {/* Left side - Back button */}
        <View className="w-10 items-start">
          {showBackButton && (
            <TouchableOpacity onPress={onBackPress} className="p-2">
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          )}
        </View>

        {/* Center - Title */}
        <View className="flex-1 items-center">
          {title && (
            <AppText
              className="text-lg font-semibold text-black"
              numberOfLines={1}
            >
              {title}
            </AppText>
          )}
        </View>

        {/* Right side - Custom component */}
        <View className="w-10 items-end">{rightComponent}</View>
      </View>
    </SafeAreaView>
  );
}
