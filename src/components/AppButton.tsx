import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import AppLoading from './AppLoading';
import AppText from './AppText';


interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'black';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  textClassName?: string;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  textClassName = '',
  ...props
}) => {
  const baseClass = 'flex-row items-center justify-center rounded-lg';

  const sizeClasses = {
    small: 'px-3 py-2',
    medium: 'px-4 py-3',
    large: 'px-6 py-4',
  };

  const variantClasses = {
    primary: 'bg-blue-500',
    secondary: 'bg-gray-500',
    outline: 'border-2 border-blue-500 bg-transparent',
    ghost: 'bg-transparent',
    danger: 'bg-red-500',
    black: 'bg-black',
  };

  const hasCustomPadding = /\b(p|px|py|pt|pb|pl|pr)-\d+/.test(className);

  const finalButtonClass = [
    baseClass,
    !hasCustomPadding && sizeClasses[size],
    fullWidth && 'w-full',
    variantClasses[variant],
    (disabled || loading) && 'opacity-50',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const defaultTextColor = (() => {
    switch (variant) {
      case 'outline':
        return 'text-blue-500';
      case 'ghost':
        return 'text-gray-700';
      default:
        return 'text-white';
    }
  })();

  const finalTextClass = ['font-medium', defaultTextColor, textClassName]
    .filter(Boolean)
    .join(' ');

  const loadingSize = size === 'small' ? 16 : size === 'large' ? 24 : 20;

  const loadingColor =
    variant === 'outline'
      ? '#3b82f6'
      : variant === 'ghost'
        ? '#374151'
        : '#ffffff';

  return (
    <TouchableOpacity
      className={finalButtonClass}
      disabled={disabled || loading}
      {...props}
    >
      {leftIcon && !loading && <View className="mr-2">{leftIcon}</View>}

      {loading && (
        <View className="mr-2">
          <AppLoading
            size={loadingSize}
            color={loadingColor}
            showText={false}
          />
        </View>
      )}

      <AppText className={finalTextClass}>{title}</AppText>

      {rightIcon && !loading && <View className="ml-2">{rightIcon}</View>}
    </TouchableOpacity>
  );
};

export default AppButton;