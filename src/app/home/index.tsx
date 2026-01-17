import { useLogout } from '@/src/api/auth';
import AppHeader from '@/src/components/AppHeader';
import ModalConfirm from '@/src/components/ModalConfirm';
import { useModalConfirm } from '@/src/hooks/useModalConfirm';
import { useAuthStore } from '@/src/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, TouchableOpacity, View } from 'react-native';
import { OneSignal } from 'react-native-onesignal';
import Toast from 'react-native-toast-message';
import { WebView } from 'react-native-webview';

export default function HomeScreen() {
  const token = useAuthStore(state => state.accessToken);
  const logout = useAuthStore(state => state.logout);
  const logoutMutation = useLogout();
  const { t } = useTranslation();
  const { modalState, showConfirm } = useModalConfirm();

  const handleLogout = () => {
    showConfirm(
      async () => {
        try {
          await logoutMutation.mutateAsync();
        } catch (error) {
          console.error('Logout API failed:', error);
        } finally {
          logout();
          router.replace('/login');
          Toast.show({
            type: 'success',
            text1: t('logout.logoutSuccess'),
          });
        }
      },
      {
        title: t('logout.title'),
        message: t('logout.logoutMessage'),
        confirmText: t('logout.logout'),
        cancelText: t('logout.cancel'),
        type: 'danger',
      }
    );
  };

  useEffect(() => {
    OneSignal.User.pushSubscription.getIdAsync().then(id => {
      if (id) {
        console.log('ID:', id);
        console.log('Platform', Platform.OS);
      }
    });
  }, []);

  return (
    <View className="flex-1">
      <AppHeader
        title={t('homeScreen.title')}
        rightComponent={
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#000" />
          </TouchableOpacity>
        }
      />

      <WebView
        style={{ flex: 1 }}
        source={{
          uri: `https://4b738p5q-1234.asse.devtunnels.ms/auth/token?token_refer=${token}`,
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
