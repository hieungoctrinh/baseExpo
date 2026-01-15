import { ModalConfirm } from '@/components/ui';
import AppHeader from '@/components/ui/AppHeader';
import { useModalConfirm } from '@/hooks/useModalConfirm';
import { useAuthStore } from '@/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function HomeScreen() {
  const token = useAuthStore(state => state.accessToken);
  const logout = useAuthStore(state => state.logout);
  const { modalState, showConfirm } = useModalConfirm();

  const handleLogout = () => {
    console.log('handleLogout called');
    showConfirm(
      () => {
        console.log('Confirm callback called');
        logout();
        router.replace('/login');
      },
      {
        title: 'Đăng xuất',
        message: 'Bạn có chắc chắn muốn đăng xuất khỏi ứng dụng?',
        confirmText: 'Đăng xuất',
        cancelText: 'Hủy',
        type: 'danger',
      }
    );
    console.log('Modal state after showConfirm:', modalState);
  };

  return (
    <View className="flex-1">
      <AppHeader
        title="Trang chủ"
        rightComponent={
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#000" />
          </TouchableOpacity>
        }
      />

      <WebView
        style={{ flex: 1 }}
        source={{
          uri: `https://admin-taumi.wowup.asia/login?token_refer=${token}`,
        }}
      />

      <ModalConfirm
        visible={modalState.visible}
        title={modalState.title || 'Test Title'}
        message={modalState.message || 'Test Message'}
        confirmText={modalState.confirmText || 'OK'}
        cancelText={modalState.cancelText || 'Cancel'}
        type={modalState.type || 'default'}
        onConfirm={modalState.onConfirm}
        onCancel={modalState.onCancel}
      />
    </View>
  );
}
