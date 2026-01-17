import { useLogin } from '@/src/api';
import AppButton from '@/src/components/AppButton';
import AppText from '@/src/components/AppText';
import AppTextInput from '@/src/components/AppTextInput';
import { LanguageSelector } from '@/src/components/LanguageSelector';
import { useForm } from '@/src/hooks/useForm';
import { useLanguage } from '@/src/hooks/useLanguage';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

const { height: screenHeight } = Dimensions.get('window');

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const loginMutation = useLogin();
  const { t } = useLanguage();

  const validateForm = (values: LoginForm) => {
    const errors: Record<string, string> = {};
    if (!values.email) {
      errors.email = t('validation.emailRequired');
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
      errors.email = t('validation.emailInvalid');
    }
    if (!values.password) {
      errors.password = t('validation.passwordRequired');
    } else if (values.password.length < 6) {
      errors.password = t('validation.passwordMinLength');
    }
    return errors;
  };

  const handleLogin = async (values: LoginForm) => {
    try {
      const result = await loginMutation.mutateAsync(values);
      if (result) {
        Toast.show({
          type: 'success',
          text1: t('auth.loginSuccess'),
          text2: t('auth.welcomeMessage', {
            name: result.data?.email || t('common.info'),
          }),
        });
        router.replace('/home');
      } else {
        Toast.show({
          type: 'error',
          text1: t('auth.loginFailed'),
        });
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: t('auth.loginError'),
        text2: error?.response?.data?.message || t('auth.networkError'),
      });
    }
  };

  const { values, errors, handleSubmit, getFieldProps, isSubmitting } =
    useForm<LoginForm>({
      initialValues: { email: '', password: '' },
      validate: validateForm,
      onSubmit: handleLogin,
    });

  const getField = (name: keyof LoginForm) => {
    const props = getFieldProps(name);
    return {
      value: props.value,
      onChangeText: props.onChangeText,
      onBlur: props.onBlur,
      error: errors[name],
    };
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800',
        }}
        style={{ height: screenHeight * 0.3 }}
      >
        <View className="flex-1 bg-black/40 px-8 pt-[60px]">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Ionicons name="restaurant" size={28} color="white" />
              <AppText className="text-xl font-bold text-white ml-2 tracking-tighter">
                ventür
              </AppText>
            </View>
            <LanguageSelector variant="icon" />
          </View>
        </View>
      </ImageBackground>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="flex-1 bg-white -mt-[60px] rounded-tr-[100px] overflow-hidden">
          <ScrollView
            contentContainerStyle={{
              paddingHorizontal: 32,
              paddingTop: 48,
              paddingBottom: 40,
            }}
            showsVerticalScrollIndicator={false}
          >
            <AppText className="text-4xl font-semibold text-gray-900 mb-8">
              {t('auth.welcome')}
            </AppText>

            <View className="gap-y-1">
              <AppTextInput
                label={t('auth.email')}
                placeholder={t('auth.emailPlaceholder')}
                keyboardType="email-address"
                leftIcon="call-outline"
                className="rounded-2xl border-gray-200"
                {...getField('email')}
              />

              <View className="mb-4">
                <AppTextInput
                  label={t('auth.password')}
                  placeholder={t('auth.passwordPlaceholder')}
                  leftIcon="lock-closed-outline"
                  secureTextEntry
                  showPasswordToggle
                  className="rounded-2xl border-gray-200"
                  {...getField('password')}
                />
              </View>

              <AppButton
                title={
                  isSubmitting || loginMutation.isPending
                    ? t('auth.loggingIn')
                    : t('auth.loginButton')
                }
                onPress={handleSubmit}
                loading={isSubmitting || loginMutation.isPending}
                variant="black"
                size="large"
                fullWidth
                className="mt-2.5 h-15 rounded-full shadow-lg"
              />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
