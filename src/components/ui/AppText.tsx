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
}

const AppText: React.FC<TextProps> = ({
  variant = 'body1',
  color = 'text',
  weight = 'normal',
  align = 'left',
  className = '',
  children,
  ...props
}) => {
  /** Typography scale */
  const variants: Record<NonNullable<TextProps['variant']>, string> = {
    h1: 'text-4xl',
    h2: 'text-3xl',
    h3: 'text-2xl',
    h4: 'text-xl',
    h5: 'text-lg',
    h6: 'text-base',
    body1: 'text-base',
    body2: 'text-sm',
    caption: 'text-xs',
    overline: 'text-xs uppercase',
  };

  /** Color system */
  const colors: Record<NonNullable<TextProps['color']>, string> = {
    primary: 'text-blue-500',
    secondary: 'text-gray-500',
    success: 'text-green-500',
    warning: 'text-yellow-500',
    error: 'text-red-500',
    info: 'text-sky-500',
    text: 'text-gray-900',
    muted: 'text-gray-400',
  };

  /** Font weights */
  const weights: Record<NonNullable<TextProps['weight']>, string> = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  /** Text alignment */
  const aligns: Record<NonNullable<TextProps['align']>, string> = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify',
  };

  /**
   * 🔥 QUAN TRỌNG
   * Nếu className có custom text-size → KHÔNG apply variant size
   * Tránh bug NativeWind override
   */
  const hasCustomTextSize =
    /\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl)\b/.test(className);

  const finalClass = [
    !hasCustomTextSize && variants[variant],
    colors[color],
    weights[weight],
    aligns[align],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <RNText className={finalClass} {...props}>
      {children}
    </RNText>
  );
};

export default AppText;
