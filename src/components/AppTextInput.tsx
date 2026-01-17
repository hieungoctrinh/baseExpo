import { Ionicons } from '@expo/vector-icons';
import React, { forwardRef, useState } from 'react';
import {
  Platform,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import AppText from './AppText';

interface AppTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  showPasswordToggle?: boolean;
  required?: boolean;
  disabled?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

const AppTextInput = forwardRef<TextInput, AppTextInputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      onRightIconPress,
      showPasswordToggle,
      required,
      disabled,
      containerStyle,
      inputStyle,
      secureTextEntry,
      ...props
    },
    ref
  ) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const isPassword = showPasswordToggle && secureTextEntry;

    return (
      <View className="mb-4 w-full">
        {/* Label Section */}
        {label && (
          <AppText className="mb-2 text-sm font-medium text-gray-700">
            {label}
            {required && <AppText className="text-red-500"> *</AppText>}
          </AppText>
        )}

        {/* Input Wrapper */}
        <View
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderRadius: 12,
              paddingHorizontal: 12,
              backgroundColor: disabled ? '#F3F4F6' : 'white',
              borderColor: error
                ? '#EF4444'
                : isFocused
                  ? '#3B82F6'
                  : '#E5E7EB',
              // Thay vì h-14, dùng minHeight để nội dung tự co giãn nếu font quá lớn
              minHeight: 56,
            },
            containerStyle,
          ]}
        >
          {leftIcon && (
            <Ionicons
              name={leftIcon}
              size={20}
              color={isFocused ? '#3B82F6' : '#9CA3AF'}
              style={{ marginRight: 10 }}
            />
          )}

          <TextInput
            ref={ref}
            style={[
              {
                flex: 1,
                fontSize: 16,
                color: '#111827',
                paddingVertical: Platform.OS === 'ios' ? 12 : 8,
                textAlignVertical: 'center',
                includeFontPadding: false,
              },
              inputStyle,
            ]}
            placeholderTextColor="#9CA3AF"
            secureTextEntry={isPassword ? !isPasswordVisible : secureTextEntry}
            editable={!disabled}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />

          {(isPassword || rightIcon) && (
            <TouchableOpacity
              onPress={() =>
                isPassword
                  ? setIsPasswordVisible(!isPasswordVisible)
                  : onRightIconPress?.()
              }
              style={{ padding: 4, marginLeft: 10 }}
            >
              <Ionicons
                name={
                  isPassword
                    ? isPasswordVisible
                      ? 'eye-off'
                      : 'eye'
                    : rightIcon!
                }
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Error Message */}
        {error && (
          <View className="flex-row items-center mt-1">
            <Ionicons name="alert-circle" size={14} color="#EF4444" />
            <AppText className="text-xs text-red-500 ml-1">{error}</AppText>
          </View>
        )}
      </View>
    );
  }
);

export default AppTextInput;
