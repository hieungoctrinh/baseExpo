import React from 'react';
import {
    ActivityIndicator,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from 'react-native';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  style,
  className,
  ...props
}) => {
  const getVariantStyles = (): string => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-500 active:bg-blue-600';
      case 'secondary':
        return 'bg-gray-500 active:bg-gray-600';
      case 'outline':
        return 'bg-transparent border-2 border-blue-500 active:bg-blue-50';
      case 'ghost':
        return 'bg-transparent active:bg-gray-100';
      default:
        return 'bg-blue-500 active:bg-blue-600';
    }
  };

  const getSizeStyles = (): string => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2 min-h-[32px]';
      case 'md':
        return 'px-4 py-3 min-h-[44px]';
      case 'lg':
        return 'px-6 py-4 min-h-[52px]';
      default:
        return 'px-4 py-3 min-h-[44px]';
    }
  };

  const getTextStyles = (): string => {
    const baseStyles = 'font-medium text-center';
    const variantStyles =
      variant === 'outline' || variant === 'ghost'
        ? 'text-blue-500'
        : 'text-white';
    const sizeStyles =
      size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base';

    return `${baseStyles} ${variantStyles} ${sizeStyles}`;
  };

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      className={`
        ${getVariantStyles()}
        ${getSizeStyles()}
        ${fullWidth ? 'w-full' : ''}
        ${isDisabled ? 'opacity-50' : ''}
        rounded-lg
        flex-row
        items-center
        justify-center
        gap-2
      `}
      disabled={isDisabled}
      style={style}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={
            variant === 'outline' || variant === 'ghost' ? '#3b82f6' : 'white'
          }
        />
      ) : (
        <>
          {leftIcon}
          <Text className={getTextStyles()}>{title}</Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
