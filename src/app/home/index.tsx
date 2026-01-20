import { useLogout } from '@/src/api/auth';
import { useSendOneSignalId } from '@/src/api/notification';
import AppHeader from '@/src/components/AppHeader';
import ModalConfirm from '@/src/components/ModalConfirm';
import { useModalConfirm } from '@/src/hooks/useModalConfirm';
import { useAuthStore } from '@/src/store/auth';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, TouchableOpacity, View } from 'react-native';
import { OneSignal } from 'react-native-onesignal';
import Toast from 'react-native-toast-message';
import { WebView } from 'react-native-webview';
import { NetworkBanner } from '../../components/NetworkBanner';
import { useNetInfo } from '../../hooks/useNetInfo';

export default function HomeScreen() {
  const webViewRef = useRef<WebView>(null);
  const token = useAuthStore(state => state.accessToken);
  const logout = useAuthStore(state => state.logout);
  const logoutMutation = useLogout();
  const sendOneSignalIdMutation = useSendOneSignalId();
  const { t } = useTranslation();
  const { modalState, showConfirm } = useModalConfirm();
  const [canGoBack, setCanGoBack] = useState(false);
  const networkInfo = useNetInfo();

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
    OneSignal.User.pushSubscription
      .getIdAsync()
      .then(id => {
        if (id) {
          console.log('OneSignal ID:', id);
          console.log('Platform:', Platform.OS);

          sendOneSignalIdMutation.mutate({
            device_id: id,
            platform: Platform.OS,
          });
        } else {
          console.warn('OneSignal ID not available');
        }
      })
      .catch(error => {
        console.error('Error getting OneSignal ID:', error);
      });
  }, []);

  const handleReload = () => {
    webViewRef.current?.reload();
  };

  const handleBack = () => {
    webViewRef.current?.goBack();
  };

  const handleNavigationStateChange = (navState: any) => {
    setCanGoBack(navState.canGoBack);
  };

  return (
    <View className="flex-1">
      <AppHeader
        title={t('homeScreen.title')}
        rightComponent={
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        }
      />

      {/* Network Status */}
      <NetworkBanner />

      <View className="flex-1">
        <WebView
          ref={webViewRef}
          style={{ flex: 1 }}
          source={{
            uri: `https://admin-taumi.wowup.asia/login?token_refer=${token}`,
          }}
          onNavigationStateChange={handleNavigationStateChange}
          onError={syntheticEvent => {
            const { nativeEvent } = syntheticEvent;
            console.warn('WebView error: ', nativeEvent);
            if (!networkInfo.isConnected) {
              Toast.show({
                type: 'error',
                text1: 'Lỗi kết nối',
                text2: 'Vui lòng kiểm tra kết nối internet',
              });
            }
          }}
        />

        <View className="absolute bottom-10 right-5 flex-row gap-4">
          {canGoBack && (
            <TouchableOpacity
              onPress={handleBack}
              style={styles.floatingButton}
            >
              <Ionicons name="chevron-back" size={24} color="white" />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleReload}
            style={styles.floatingButton}
          >
            <Ionicons name="refresh" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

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

const styles = {
  floatingButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
} as const;
