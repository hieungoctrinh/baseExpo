import { Ionicons } from '@expo/vector-icons';
import React, { forwardRef, useState } from 'react';
import {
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
  placeholder?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  showPasswordToggle?: boolean;
  required?: boolean;
  disabled?: boolean;
  variant?: 'default' | 'outlined' | 'filled';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const AppTextInput = forwardRef<TextInput, AppTextInputProps>(
  (
    {
      label,
      placeholder,
      error,
      leftIcon,
      rightIcon,
      onRightIconPress,
      containerStyle,
      inputStyle,
      labelStyle,
      errorStyle,
      showPasswordToggle = false,
      required = false,
      disabled = false,
      variant = 'default',
      size = 'medium',
      secureTextEntry,
      className = '',
      ...props
    },
    ref
  ) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const togglePasswordVisibility = () => {
      setIsPasswordVisible(!isPasswordVisible);
    };

    const getRightIcon = () => {
      if (showPasswordToggle && secureTextEntry) {
        return isPasswordVisible ? 'eye-off' : 'eye';
      }
      return rightIcon;
    };

    const handleRightIconPress = () => {
      if (showPasswordToggle && secureTextEntry) {
        togglePasswordVisibility();
      } else if (onRightIconPress) {
        onRightIconPress();
      }
    };

    // Get container classes based on variant and state
    const getContainerClasses = () => {
      let baseClasses = 'flex-row items-center rounded-lg px-3';
      
      if (variant === 'outlined') {
        baseClasses += ' border bg-white';
        if (isFocused) {
          baseClasses += ' border-2 border-blue-500';
        } else if (error) {
          baseClasses += ' border-red-500';
        } else {
          baseClasses += ' border-gray-300';
        }
      } else if (variant === 'filled') {
        baseClasses += ' border-0';
        if (isFocused) {
          baseClasses += ' bg-gray-200';
        } else if (error) {
          baseClasses += ' bg-red-50';
        } else {
          baseClasses += ' bg-gray-100';
        }
      } else {
        // default variant
        baseClasses += ' border-b-2 bg-transparent';
        if (isFocused) {
          baseClasses += ' border-blue-500';
        } else if (error) {
          baseClasses += ' border-red-500';
        } else {
          baseClasses += ' border-gray-200';
        }
      }

      if (disabled) {
        baseClasses += ' bg-gray-50 opacity-60';
      }

      // Add custom className
      if (className) {
        baseClasses += ` ${className}`;
      }

      return baseClasses;
    };

    // Get input classes based on size
    const getInputClasses = () => {
      let baseClasses = 'flex-1 text-gray-900';
      
      if (size === 'small') {
        baseClasses += ' py-2 text-sm';
      } else if (size === 'large') {
        baseClasses += ' py-4 text-lg';
      } else {
        baseClasses += ' py-3 text-base';
      }

      if (disabled) {
        baseClasses += ' text-gray-400';
      }

      return baseClasses;
    };

    const getIconColor = () => {
      if (disabled) return '#9ca3af';
      if (isFocused) return '#3b82f6';
      return '#6b7280';
    };

    return (
      <View className="mb-4">
        {/* Label */}
        {label && (
          <View className="mb-2">
            <AppText className={`text-sm font-medium text-gray-700 ${labelStyle ? '' : ''}`} style={labelStyle}>
              {label}
              {required && <AppText className="text-red-500"> *</AppText>}
            </AppText>
          </View>
        )}

        {/* Input Container */}
        <View className={getContainerClasses()} style={containerStyle}>
          {/* Left Icon */}
          {leftIcon && (
            <View className="mr-3">
              <Ionicons 
                name={leftIcon} 
                size={20} 
                color={getIconColor()} 
              />
            </View>
          )}

          {/* Text Input */}
          <TextInput
            ref={ref}
            className={getInputClasses()}
            style={inputStyle}
            placeholder={placeholder}
            placeholderTextColor="#9ca3af"
            secureTextEntry={showPasswordToggle ? !isPasswordVisible : secureTextEntry}
            editable={!disabled}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />

          {/* Right Icon */}
          {getRightIcon() && (
            <TouchableOpacity
              className="ml-3 p-1"
              onPress={handleRightIconPress}
              disabled={disabled}
            >
              <Ionicons 
                name={getRightIcon()!} 
                size={20} 
                color={getIconColor()} 
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Error Message */}
        {error && (
          <View className="flex-row items-center mt-1.5">
            <Ionicons name="alert-circle" size={16} color="#ef4444" />
            <AppText className={`text-xs text-red-500 ml-1 ${errorStyle ? '' : ''}`} style={errorStyle}>
              {error}
            </AppText>
          </View>
        )}
      </View>
    );
  }
);

AppTextInput.displayName = 'AppTextInput';

export default AppTextInput;