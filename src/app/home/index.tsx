import { useLogout } from '@/src/api/auth';
import { useSendOneSignalId } from '@/src/api/notification';
import AppHeader from '@/src/components/AppHeader';
import ModalConfirm from '@/src/components/ModalConfirm';
import { useCookieMonitor } from '@/src/hooks/useCookieMonitor';
import { useDebugCookies } from '@/src/hooks/useDebugCookies';
import { useModalConfirm } from '@/src/hooks/useModalConfirm';
import { useAuthStore } from '@/src/store/auth';
import { useNotificationStore } from '@/src/store/notification';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Linking,
  Platform,
  TouchableOpacity,
  View,
} from 'react-native';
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
  const [canGoForward, setCanGoForward] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [webViewKey, setWebViewKey] = useState(0);


  const networkInfo = useNetInfo();

  const {
    pendingUrl,
    clearPendingUrl,
  } = useNotificationStore();

  const [currentUrl, setCurrentUrl] = useState(() => {
    return `https://admin-taumi.wowup.asia/login?token_refer=${token}`;
  });

  // State để lưu URL đích từ notification
  const [targetUrlFromNotification, setTargetUrlFromNotification] = useState<string | null>(null);

  // Debug cookies
  const {
    getAllCookies,
    handleDebugMessage,
  } = useDebugCookies({ webViewRef });

  const {
    startMonitoring,
    stopMonitoring,
    handleMessage: handleCookieMessage,
  } = useCookieMonitor({
    webViewRef,
    cookieName: 'token',
    checkInterval: 5000, 
    onCookieExpired: () => {
      Toast.show({
        type: 'error',
        text1: 'Phiên đăng nhập hết hạn',
        text2: 'Vui lòng đăng nhập lại',
      });
      setTimeout(() => {
        logout();
        router.replace('/login');
      }, 1500);
    },
  });

  const handleLogout = () => {
    showConfirm(
      async () => {
        try {
          stopMonitoring();
          
          const playerId =
            await OneSignal.User.pushSubscription.getIdAsync();

          await logoutMutation.mutateAsync(playerId || undefined);
          router.replace('/login');
          Toast.show({
            type: 'success',
            text1: t('logout.logoutSuccess'),
          });
        } catch {
          router.replace('/login');
          Toast.show({
            type: 'error',
            text1: t('logout.error'),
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
          sendOneSignalIdMutation.mutate({
            device_id: id,
            platform: Platform.OS,
          });
        }
      });
  }, []);

  const appendToken = (url: string | null, token: string | null) => {
    if (!url || !token) return url || '';
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}token_refer=${token}`;
  };

  useEffect(() => {
    if (!pendingUrl) return;

    console.log('📱 Notification clicked with URL:', pendingUrl);

    // Nếu không có token, đợi một chút để token load từ storage
    if (!token) {
      console.log('⏳ No token available, waiting...');
      const timeout = setTimeout(() => {
        // Nếu vẫn không có token sau 2s, load login page trước
        if (!token) {
          console.log('⚠️ Still no token after waiting, loading login page first');
          setTargetUrlFromNotification(pendingUrl);
          setCurrentUrl('https://admin-taumi.wowup.asia/login');
          setWebViewKey(prev => prev + 1);
          clearPendingUrl();
        }
      }, 2000);
      
      return () => clearTimeout(timeout);
    }
    
    console.log('🔑 Token available, loading login page with token first');
    setTargetUrlFromNotification(pendingUrl);
    const loginUrl = `https://admin-taumi.wowup.asia/login?token_refer=${token}`;
    
    setIsLoading(true);
    setCurrentUrl(loginUrl);
    setWebViewKey(prev => prev + 1);
    clearPendingUrl();
  }, [pendingUrl, token]);

  const handleNavigationStateChange = (navState: any) => {
    console.log('🌐 Navigation State:', {
      url: navState.url,
      canGoBack: navState.canGoBack,
      canGoForward: navState.canGoForward,
      loading: navState.loading
    });
    setCanGoBack(navState.canGoBack);
    setCanGoForward(navState.canGoForward);
    setCanGoBack(navState.canGoBack);
    setCanGoForward(navState.canGoForward);
  };

  const openExternalLink = () => {
    Linking.openURL(`https://admin-taumi.wowup.asia/login?token_refer=${token}`).catch(err => 
      console.error("Couldn't load page", err)
    );
  };

  const handleWebViewMessage = (event: any) => {
    // Xử lý debug message trước
    handleDebugMessage(event);
    // Sau đó xử lý cookie message
    handleCookieMessage(event);
  };

  const handleLoadEnd = (event: any) => {
    setIsLoading(false);
    setCanGoBack(event.nativeEvent.canGoBack);
    setCanGoForward(event.nativeEvent.canGoForward);
    
    // Kiểm tra xem có URL đích từ notification không
    if (targetUrlFromNotification && currentUrl.includes('/login')) {
      console.log('� Login page loaded, redirecting to target URL:', targetUrlFromNotification);
      
      // Đợi 3s để login hoàn tất, sau đó redirect
      setTimeout(() => {
        if (targetUrlFromNotification) {
          const finalUrl = appendToken(targetUrlFromNotification, token);
          console.log('🎯 Redirecting to final URL:', finalUrl);
          
          setCurrentUrl(finalUrl);
          setTargetUrlFromNotification(null); // Clear target URL
          setWebViewKey(prev => prev + 1);
        }
      }, 3000); // Đợi 3s để login process hoàn tất
      
      return;
    }
    
    // Logic bình thường: bắt đầu cookie monitoring
    setTimeout(() => {
      console.log('🚀 Starting cookie monitoring...');
      // Debug: Xem tất cả cookies trước
      getAllCookies();
      // Sau đó bắt đầu monitoring
      startMonitoring();
    }, 5000);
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

      <NetworkBanner />

      <View className="flex-1">
        <WebView
          key={webViewKey}
          ref={webViewRef}
          style={{ flex: 1 }}
          source={{ uri: currentUrl }}
          onNavigationStateChange={handleNavigationStateChange}
          onLoadStart={() => setIsLoading(true)}
          onLoadEnd={handleLoadEnd}
          onMessage={handleWebViewMessage}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          thirdPartyCookiesEnabled={true}
          mixedContentMode="compatibility"
          onError={() => {
            setIsLoading(false);
            if (!networkInfo.isConnected) {
              Toast.show({
                type: 'error',
                text1: 'Lỗi kết nối',
                text2: 'Vui lòng kiểm tra internet',
              });
            }
          }}
        />

        {isLoading && (
          <View className="absolute inset-0 bg-white/80 justify-center items-center">
            <ActivityIndicator size="large" color="#195de6" />
          </View>
        )}
      </View>

      {/* ===== BOTTOM TOOLBAR ===== */}
      <View className="border-t border-gray-200 bg-white px-8 py-4 mb-6">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity
            disabled={!canGoBack}
            onPress={() => webViewRef.current?.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={canGoBack ? '#195de6' : '#ccc'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            disabled={!canGoForward}
            onPress={() => webViewRef.current?.goForward()}
          >
            <Ionicons
              name="arrow-forward"
              size={22}
              color={canGoForward ? '#195de6' : '#ccc'}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => webViewRef.current?.reload()}>
            <Ionicons name="refresh" size={22} color="#195de6" />
          </TouchableOpacity>

          <TouchableOpacity onPress={openExternalLink}>
            <Ionicons name="globe-outline" size={22} color="#195de6" />
          </TouchableOpacity>
        </View>
      </View>

      <ModalConfirm
        visible={modalState.visible}
        title={modalState.title}
        message={modalState.message}
        confirmText={modalState.confirmText}
        cancelText={modalState.cancelText}
        type={modalState.type}
        onConfirm={modalState.onConfirm}
        onCancel={modalState.onCancel}
      />
    </View>
  );
}
