import AppLoading from '@/src/components/AppLoading';
import { useAuthStore } from '@/src/store/auth';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ImageBackground, View } from 'react-native';

export default function SplashScreen() {
  const token = useAuthStore(state => state.accessToken);
  console.log(token);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (token) {
        router.replace('/home');
      } else {
        router.replace('/login');
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [token]);

  return (
    <ImageBackground
      className="flex-1 items-center justify-center bg-white"
      resizeMode="cover"
      source={require('../../assets/images/splash.jpg')}
    >
      <View>
        <AppLoading />
      </View>
    </ImageBackground>
  );
}
