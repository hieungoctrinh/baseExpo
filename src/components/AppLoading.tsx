
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { colorGeneral } from '../constants/theme';

interface AppLoadingProps {
  size?: number;
  showText?: boolean;
  color?: string;
  count?: number;
  duration?: number;
}

const CustomIndicator = ({
  size = 50,
  color = colorGeneral.primary,
  count = 10,
  duration = 1000,
}) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: duration,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [duration, rotation]);

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      className="justify-center items-center"
      style={{
        width: size,
        height: size,
        transform: [{ rotate: rotateInterpolate }],
      }}
    >
      {Array.from({ length: count }).map((_, index) => {
        const angle = (index * 360) / count;
        const translateX = (size / 2.5) * Math.cos((angle * Math.PI) / 180);
        const translateY = (size / 2.5) * Math.sin((angle * Math.PI) / 180);

        return (
          <View
            key={index}
            className="w-2 h-2 rounded-full absolute"
            style={{
              backgroundColor: color,
              transform: [{ translateX }, { translateY }],
            }}
          />
        );
      })}
    </Animated.View>
  );
};

const AppLoading = ({
  size = 60,
  showText = true,
  color = colorGeneral.primary,
  count = 8,
  duration = 2000,
}: AppLoadingProps) => {
  return (
    <View className="justify-center items-center z-50">
      <View className="h-25 justify-center items-center">
        <CustomIndicator 
          size={size} 
          color={color} 
          count={count} 
          duration={duration} 
        />
      </View>
    </View>
  );
};

export default AppLoading;