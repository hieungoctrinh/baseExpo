import React, { useState } from 'react';
import {
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
} from 'react-native';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'underlined';
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  size = 'md',
  variant = 'default',
  secureTextEntry,
  className,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  const getSizeClass = () => {
    switch (size) {
      case 'sm': return 'h-10 px-3 text-sm';
      case 'lg': return 'h-14 px-5 text-lg';
      default: return 'h-12 px-4 text-base';
    }
  };

  const getVariantClass = () => {
    switch (variant) {
      case 'filled': return 'bg-gray-100 border-0 rounded-lg';
      case 'underlined': return 'bg-transparent border-0 border-b-2 border-gray-300 rounded-none';
      default: return 'bg-white border border-gray-300 rounded-lg';
    }
  };

  const getBorderClass = () => {
    if (error) return 'border-red-500';
    if (isFocused) return 'border-blue-500';
    return variant === 'underlined' ? 'border-gray-300' : 'border-gray-300';
  };

  const toggleSecureEntry = () => {
    setIsSecure(!isSecure);
  };

  const containerClass = `w-full`;
  const inputContainerClass = `${getVariantClass()} ${getBorderClass()} ${getSizeClass()} flex-row items-center`;
  const inputClass = `flex-1 text-gray-900`;

  return (
    <View className={containerClass}>
      {label && (
        <Text className="text-gray-700 font-medium mb-2">
          {label}
        </Text>
      )}

      <View className={inputContainerClass}>
        {leftIcon && <View className="mr-3">{leftIcon}</View>}

        <TextInput
          className={inputClass}
          secureTextEntry={isSecure}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor="#9CA3AF"
          {...props}
        />

        {secureTextEntry && (
          <TouchableOpacity onPress={toggleSecureEntry} className="ml-3">
            <Text className="text-gray-500">
              {isSecure ? '👁️' : '🙈'}
            </Text>
          </TouchableOpacity>
        )}

        {rightIcon && !secureTextEntry && (
          <View className="ml-3">{rightIcon}</View>
        )}
      </View>

      {error && (
        <Text className="text-red-500 text-sm mt-1">
          {error}
        </Text>
      )}
    </View>
  );
};

export default Input;