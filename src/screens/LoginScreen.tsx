import { useLogin } from '@/api/auth';
import {
  AppButton,
  AppTextInput,
  LanguageSelector,
  Text,
} from '@/components/ui';
import AppText from '@/components/ui/AppText';
import { useForm } from '@/hooks/useForm';
import { useLanguage } from '@/hooks/useLanguage';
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
  phone_number: string;
  password: string;
}

export default function LoginScreen() {
  const loginMutation = useLogin();
  const { t } = useLanguage();

  const validateForm = (values: LoginForm) => {
    const errors: Record<string, string> = {};
    if (!values.phone_number) {
      errors.phone_number = t('validation.phoneRequired');
    } else if (!/^[0-9]{10,11}$/.test(values.phone_number)) {
      errors.phone_number = t('validation.phoneInvalid');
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
      if (result.success || result.status) {
        Toast.show({
          type: 'success',
          text1: t('auth.loginSuccess'),
          text2: t('auth.welcomeMessage', {
            name: result.data?.full_name || t('common.info'),
          }),
        });
        router.replace('/home');
      } else {
        Toast.show({
          type: 'error',
          text1: t('auth.loginFailed'),
          text2: result.message || t('auth.checkCredentials'),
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
      initialValues: { phone_number: '', password: '' },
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
              <Text className="text-xl font-bold text-white ml-2 tracking-tighter">
                ventür
              </Text>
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
                label={t('auth.phoneNumber')}
                placeholder={t('auth.phoneNumberPlaceholder')}
                keyboardType="phone-pad"
                leftIcon="call-outline"
                variant="outlined"
                size="large"
                className="rounded-2xl border-gray-200 h-14"
                {...getField('phone_number')}
              />

              <View className="mb-4">
                <AppTextInput
                  label={t('auth.password')}
                  placeholder={t('auth.passwordPlaceholder')}
                  leftIcon="lock-closed-outline"
                  secureTextEntry
                  showPasswordToggle
                  variant="outlined"
                  size="large"
                  className="rounded-2xl border-gray-200 h-14"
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
