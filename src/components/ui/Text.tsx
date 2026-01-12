import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

export interface TextProps extends RNTextProps {
  variant?:
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'body1'
    | 'body2'
    | 'caption'
    | 'overline';
  color?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'error'
    | 'info'
    | 'text'
    | 'muted';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'left' | 'center' | 'right' | 'justify';
  transform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
}

const Text: React.FC<TextProps> = ({
  variant = 'body1',
  color = 'text',
  weight = 'normal',
  align = 'left',
  transform = 'none',
  className = '',
  children,
  ...props
}) => {
  const getVariantStyles = (): string => {
    switch (variant) {
      case 'h1':
        return 'text-4xl leading-tight';
      case 'h2':
        return 'text-3xl leading-tight';
      case 'h3':
        return 'text-2xl leading-snug';
      case 'h4':
        return 'text-xl leading-snug';
      case 'h5':
        return 'text-lg leading-normal';
      case 'h6':
        return 'text-base leading-normal';
      case 'body1':
        return 'text-base leading-relaxed';
      case 'body2':
        return 'text-sm leading-relaxed';
      case 'caption':
        return 'text-xs leading-normal';
      case 'overline':
        return 'text-xs leading-normal uppercase tracking-wide';
      default:
        return 'text-base leading-relaxed';
    }
  };

  const getColorStyles = (): string => {
    switch (color) {
      case 'primary':
        return 'text-blue-500';
      case 'secondary':
        return 'text-gray-500';
      case 'success':
        return 'text-green-500';
      case 'warning':
        return 'text-yellow-500';
      case 'error':
        return 'text-red-500';
      case 'info':
        return 'text-blue-500';
      case 'text':
        return 'text-gray-900';
      case 'muted':
        return 'text-gray-500';
      default:
        return 'text-gray-900';
    }
  };

  const getWeightStyles = (): string => {
    switch (weight) {
      case 'light':
        return 'font-light';
      case 'normal':
        return 'font-normal';
      case 'medium':
        return 'font-medium';
      case 'semibold':
        return 'font-semibold';
      case 'bold':
        return 'font-bold';
      default:
        return 'font-normal';
    }
  };

  const getAlignStyles = (): string => {
    switch (align) {
      case 'left':
        return 'text-left';
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      case 'justify':
        return 'text-justify';
      default:
        return 'text-left';
    }
  };

  const getTransformStyles = (): string => {
    switch (transform) {
      case 'uppercase':
        return 'uppercase';
      case 'lowercase':
        return 'lowercase';
      case 'capitalize':
        return 'capitalize';
      default:
        return '';
    }
  };

  return (
    <RNText
      className={`
        ${getVariantStyles()}
        ${getColorStyles()}
        ${getWeightStyles()}
        ${getAlignStyles()}
        ${getTransformStyles()}
        ${className}
      `}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default Text;
