import React, { useEffect, useRef } from 'react';
import Toast from 'react-native-toast-message';
import { WebView, WebViewProps } from 'react-native-webview';
import { useCookieMonitor } from '../hooks/useCookieMonitor';

interface MonitoredWebViewProps extends WebViewProps {
  cookieName: string; // Tên cookie cần theo dõi
  domain?: string;
  checkInterval?: number;
  onCookieExpired?: () => void;
  autoStartMonitoring?: boolean; // Tự động bắt đầu monitoring khi load xong
}

export const MonitoredWebView: React.FC<MonitoredWebViewProps> = ({
  cookieName,
  domain,
  checkInterval = 5000,
  onCookieExpired,
  autoStartMonitoring = true,
  onMessage,
  onLoadEnd,
  ...webViewProps
}) => {
  const webViewRef = useRef<WebView>(null);
  
  const {
    startMonitoring,
    stopMonitoring,
    handleMessage: handleCookieMessage,
  } = useCookieMonitor({
    webViewRef,
    cookieName,
    domain,
    checkInterval,
    onCookieExpired: () => {
      Toast.show({
        type: 'error',
        text1: 'Session Expired',
        text2: 'Your session has expired. Please login again.',
      });
      
      if (onCookieExpired) {
        onCookieExpired();
      }
    },
  });

  const handleWebViewMessage = (event: any) => {
    // Xử lý message từ cookie monitor
    handleCookieMessage(event);
    
    // Gọi onMessage gốc nếu có
    if (onMessage) {
      onMessage(event);
    }
  };

  const handleLoadEnd = (event: any) => {
    // Tự động bắt đầu monitoring khi trang load xong
    if (autoStartMonitoring) {
      setTimeout(() => {
        startMonitoring();
      }, 1000); // Đợi 1s để đảm bảo trang đã load hoàn toàn
    }
    
    // Gọi onLoadEnd gốc nếu có
    if (onLoadEnd) {
      onLoadEnd(event);
    }
  };

  // Cleanup khi component unmount
  useEffect(() => {
    return () => {
      stopMonitoring();
    };
  }, []);

  return (
    <WebView
      ref={webViewRef}
      {...webViewProps}
      onMessage={handleWebViewMessage}
      onLoadEnd={handleLoadEnd}
      // Cho phép JavaScript chạy
      javaScriptEnabled={true}
      // Cho phép DOM storage để đọc cookie
      domStorageEnabled={true}
      // Cho phép third-party cookies
      thirdPartyCookiesEnabled={true}
      // Cho phép mixed content
      mixedContentMode="compatibility"
    />
  );
};