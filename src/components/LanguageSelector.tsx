import React, { useState } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { SupportedLanguage, useLanguage } from '../hooks/useLanguage';
import AppButton from './AppButton';
import Text from './AppText';
import Card from './Card';

interface LanguageSelectorProps {
  variant?: 'button' | 'icon';
  showLabel?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'button',
  showLabel = true,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const {
    currentLanguage,
    changeLanguage,
    getLanguageDisplayName,
    supportedLanguages,
    t,
  } = useLanguage();

  const handleLanguageChange = async (language: SupportedLanguage) => {
    await changeLanguage(language);
    setIsModalVisible(false);
  };

  const renderTrigger = () => {
    if (variant === 'icon') {
      return (
        <TouchableOpacity
          onPress={() => setIsModalVisible(true)}
          className="flex-row items-center space-x-2 p-2 rounded-lg bg-gray-100"
        >
          <Text className="text-lg">🌐</Text>
          {showLabel && (
            <Text variant="body2" className="font-medium">
              {getLanguageDisplayName(currentLanguage)}
            </Text>
          )}
        </TouchableOpacity>
      );
    }

    return (
      <AppButton
        title={
          showLabel ? `🌐 ${getLanguageDisplayName(currentLanguage)}` : '🌐'
        }
        variant="outline"
        onPress={() => setIsModalVisible(true)}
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
        <View className="flex-1 bg-black/50 justify-center items-center p-4">
          <Card className="w-full max-w-sm">
            <Text variant="h3" weight="semibold" className="mb-4 text-center">
              {t('language.title')}
            </Text>

            <View className="gap-3">
              {supportedLanguages.map(language => (
                <TouchableOpacity
                  key={language}
                  onPress={() => handleLanguageChange(language)}
                  className={`p-4 rounded-lg border-2 ${
                    currentLanguage === language
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <View className="flex-row items-center justify-between">
                    <Text
                      variant="body1"
                      weight={
                        currentLanguage === language ? 'semibold' : 'normal'
                      }
                      className={
                        currentLanguage === language
                          ? 'text-blue-600'
                          : 'text-gray-900'
                      }
                    >
                      {getLanguageDisplayName(language)}
                    </Text>
                    {currentLanguage === language && (
                      <Text className="text-blue-500 text-lg">✓</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <AppButton
              title={t('common.cancel')}
              variant="outline"
              onPress={() => setIsModalVisible(false)}
              style={{ marginTop: 16 }}
              fullWidth
            />
          </Card>
        </View>
      </Modal>
    </>
  );
};
