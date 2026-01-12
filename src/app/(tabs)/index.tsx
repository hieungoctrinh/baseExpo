import { useLogin } from '@/src/api/auth';
import { Button, Card, Input, Text } from '@/src/components/ui';
import { useForm } from '@/src/hooks/useForm';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

interface LoginForm {
  phone_number: string;
  password: string;
}

export default function HomeScreen() {
  const loginMutation = useLogin();

  const validateForm = (values: LoginForm) => {
    const errors: Record<string, string> = {};

    if (!values.phone_number) {
      errors.phone_number = 'Số điện thoại là bắt buộc';
    } else if (!/^[0-9]{10,11}$/.test(values.phone_number)) {
      errors.phone_number = 'Số điện thoại không hợp lệ (10-11 số)';
    }

    if (!values.password) {
      errors.password = 'Mật khẩu là bắt buộc';
    } else if (values.password.length < 6) {
      errors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    return errors;
  };

  const handleLogin = async (values: LoginForm) => {
    try {
      const result = await loginMutation.mutateAsync(values);
      console.log('Login result:', result.data?.full_name);

      if (result.status) {
        Toast.show({
          type: 'success',
          text1: 'Đăng nhập thành công!',
          text2: `Chào mừng ${result.data?.full_name || 'bạn'}`,
          position: 'top',
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Đăng nhập thất bại',
          text2: result.message || 'Vui lòng kiểm tra lại thông tin',
          position: 'top',
        });
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Lỗi đăng nhập',
        text2:
          error?.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại',
        position: 'top',
      });
    }
  };

  const { values, errors, handleSubmit, getFieldProps, isSubmitting } =
    useForm<LoginForm>({
      initialValues: {
        phone_number: '',
        password: '',
      },
      validate: validateForm,
      onSubmit: handleLogin,
    });

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        <View className="p-4 space-y-4">
          <Text variant="h1" weight="bold" className="mb-4">
            Đăng nhập
          </Text>

          <Card>
            <Text variant="h3" weight="semibold" className="mb-2">
              Thông tin đăng nhập
            </Text>
            <Text variant="body2" color="muted" className="mb-4">
              Nhập số điện thoại và mật khẩu để đăng nhập
            </Text>

            <View className="space-y-4">
              <Input
                label="Số điện thoại"
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
                leftIcon={<Text>📱</Text>}
                {...getFieldProps('phone_number')}
              />

              <Input
                label="Mật khẩu"
                placeholder="Nhập mật khẩu"
                secureTextEntry
                {...getFieldProps('password')}
              />

              <Button
                title={
                  isSubmitting || loginMutation.isPending
                    ? 'Đang đăng nhập...'
                    : 'Đăng nhập'
                }
                variant="primary"
                fullWidth
                loading={isSubmitting || loginMutation.isPending}
                onPress={handleSubmit}
                style={{ marginTop: 16 }}
              />
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
