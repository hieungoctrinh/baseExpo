import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, TouchableOpacity, View } from 'react-native';
import { SupportedLanguage, useLanguage } from '../hooks/useLanguage';
import AppButton from './AppButton';
import Text from './AppText';

// Giả sử bạn có icon từ thư viện hoặc dùng Emoji như bản HTML
const getFlag = (lang: string) => {
  switch (lang) {
    case 'en': return '🏴󠁧󠁢󠁥󠁮󠁧󠁿';
    case 'vi': return '🇻🇳';
    case 'de': return '🇩🇪';
    default: return '🌐';
  }
};

interface LanguageSelectorProps {
  variant?: 'button' | 'icon';
  showLabel?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'button',
  showLabel = true,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  // Thêm state tạm thời để lưu lựa chọn trước khi nhấn "Áp dụng" (giống UI HTML)
  const { currentLanguage, changeLanguage, getLanguageDisplayName, supportedLanguages, t } = useLanguage();
  const [selectedTemp, setSelectedTemp] = useState<SupportedLanguage>(currentLanguage);

  const handleApply = async () => {
    await changeLanguage(selectedTemp);
    setIsModalVisible(false);
  };

  const renderTrigger = () => {
    if (variant === 'icon') {
      return (
        <TouchableOpacity
          onPress={() => { setSelectedTemp(currentLanguage); setIsModalVisible(true); }}
          className="flex-row items-center space-x-2 p-2 rounded-xl bg-gray-100 dark:bg-zinc-800"
        >
          <Text className="text-xl">{getFlag(currentLanguage)}</Text>
          {showLabel && (
            <Text variant="body2" className="font-semibold dark:text-white">
              {getLanguageDisplayName(currentLanguage)}
            </Text>
          )}
        </TouchableOpacity>
      );
    }

    return (
      <AppButton
        title={`${getFlag(currentLanguage)} ${getLanguageDisplayName(currentLanguage)}`}
        variant="outline"
        onPress={() => { setSelectedTemp(currentLanguage); setIsModalVisible(true); }}
        className="rounded-2xl"
      />
    );
  };

  return (
    <>
      {renderTrigger()}

      <Modal
        visible={isModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        {/* Backdrop mờ */}
        <Pressable 
          className="flex-1 bg-black/40 justify-center items-center p-6"
          onPress={() => setIsModalVisible(false)}
        >
          {/* Container Modal - Chặn sự kiện click từ backdrop */}
          <Pressable className="w-full max-w-sm bg-white dark:bg-[#1C1C1E] rounded-[28px] overflow-hidden shadow-2xl">
            
            {/* Header */}
            <View className="py-5 items-center border-b border-gray-100 dark:border-white/5">
              <Text weight="bold" className="text-xl dark:text-white">
                {t('language.title')}
              </Text>
            </View>

            {/* List Ngôn ngữ */}
            <ScrollView className="p-4 max-h-[50vh]" showsVerticalScrollIndicator={false}>
              <View className="gap-y-3">
                {supportedLanguages.map((language) => {
                  const isSelected = selectedTemp === language;
                  return (
                    <TouchableOpacity
                      key={language}
                      onPress={() => setSelectedTemp(language)}
                      activeOpacity={0.7}
                      className={`flex-row items-center justify-between p-4 rounded-[18px] border-2 transition-all ${
                        isSelected 
                          ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-500/10' 
                          : 'border-gray-50 dark:border-white/5 bg-gray-50 dark:bg-white/5'
                      }`}
                    >
                      <View className="flex-row items-center space-x-4">
                        <Text className="text-2xl">{getFlag(language)}</Text>
                        <Text
                          className={`text-[16px] ${
                            isSelected ? 'font-bold text-blue-600 dark:text-blue-400' : 'font-medium text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {getLanguageDisplayName(language)}
                        </Text>
                      </View>
                      
                      {isSelected && (
                        <View className="bg-blue-500 rounded-full p-0.5">
                          {/* Dùng Text hoặc Icon Tick nếu bạn có thư viện */}
                          <Text className="text-white text-[10px]"> ✓ </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            {/* Footer Buttons */}
            <View className="flex-row p-4 gap-3 bg-gray-50 dark:bg-white/5 border-t border-gray-100 dark:border-white/5">
              <TouchableOpacity 
                onPress={() => setIsModalVisible(false)}
                className="flex-1 py-4 items-center justify-center rounded-2xl bg-white dark:bg-[#2C2C2E] border border-gray-200 dark:border-white/10"
              >
                <Text weight="semibold" className="text-gray-600 dark:text-gray-400">
                  {t('common.cancel')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={handleApply}
                className="flex-1 py-4 items-center justify-center rounded-2xl bg-blue-500 shadow-lg shadow-blue-500/30"
              >
                <Text weight="semibold" className="text-white">
                  {t('common.apply') || 'Übernehmen'}
                </Text>
              </TouchableOpacity>
            </View>

          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};