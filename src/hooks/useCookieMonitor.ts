import { useEffect, useRef } from 'react';
import { WebView } from 'react-native-webview';

interface UseCookieMonitorProps {
    webViewRef: React.RefObject<WebView | null>;
    cookieName: string; // Tên cookie cần theo dõi (ví dụ: 'auth_token', 'session_id')
    domain?: string; // Domain của cookie (optional)
    onCookieExpired?: () => void; // Callback khi cookie hết hạn
    checkInterval?: number; // Thời gian check (ms), mặc định 5000ms
}

export const useCookieMonitor = ({
    webViewRef,
    cookieName,
    domain,
    onCookieExpired,
    checkInterval = 5000,
}: UseCookieMonitorProps) => {
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const isLoggedOutRef = useRef(false); // Thêm flag để tránh logout nhiều lần

    const checkCookie = () => {
        if (!webViewRef.current) {
            console.log('❌ WebView ref not available for cookie check');
            return;
        }

        console.log(`🍪 Checking cookie: ${cookieName}`);

        // JavaScript code để đọc cookie
        const jsCode = `
      (function() {
        function getCookie(name) {
          const value = "; " + document.cookie;
          const parts = value.split("; " + name + "=");
          if (parts.length === 2) {
            return parts.pop().split(";").shift();
          }
          return null;
        }
        
        const cookieValue = getCookie("${cookieName}");
        const allCookies = document.cookie;
        
        const result = {
          cookieName: "${cookieName}",
          cookieValue: cookieValue,
          exists: cookieValue !== null,
          timestamp: new Date().toISOString(),
          url: window.location.href,
          allCookies: allCookies,
          type: 'COOKIE_CHECK'
        };
        
        console.log('🍪 Cookie check result:', result);
        
        // Gửi kết quả về React Native
        window.ReactNativeWebView.postMessage(JSON.stringify(result));
      })();
    `;

        webViewRef.current.injectJavaScript(jsCode);
    };

    const handleMessage = (event: any) => {
        try {
            const data = JSON.parse(event.nativeEvent.data);

            if (data.type === 'COOKIE_CHECK' && data.cookieName === cookieName) {
                console.log(`🍪 Cookie ${cookieName} check result:`, {
                    exists: data.exists,
                    value: data.cookieValue ? '***' : null,
                    url: data.url,
                    allCookies: data.allCookies
                });

                if (!data.exists) {
                    // Kiểm tra xem đã logout chưa để tránh logout nhiều lần
                    if (isLoggedOutRef.current) {
                        console.log(`⚠️ Already logged out, skipping...`);
                        return;
                    }

                    console.log(`🔴 Cookie ${cookieName} not found, triggering logout...`);
                    isLoggedOutRef.current = true; // Đánh dấu đã logout

                    // Dừng monitoring
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                        intervalRef.current = null;
                    }

                    // Chỉ gọi callback, không tự động logout
                    // Để component tự quyết định cách xử lý
                    if (onCookieExpired) {
                        onCookieExpired();
                    }
                } else {
                    console.log(`✅ Cookie ${cookieName} exists`);
                }
            }
        } catch (error) {
            console.error('❌ Error parsing cookie check result:', error);
        }
    };

    const startMonitoring = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        // Reset logout flag khi bắt đầu monitoring mới
        isLoggedOutRef.current = false;

        // Check ngay lập tức
        checkCookie();

        // Sau đó check theo interval
        intervalRef.current = setInterval(checkCookie, checkInterval);
        console.log(`🚀 Started cookie monitoring for ${cookieName} every ${checkInterval}ms`);
    };

    const stopMonitoring = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            console.log(`🛑 Stopped cookie monitoring for ${cookieName}`);
        }
    };

    // Cleanup khi component unmount
    useEffect(() => {
        return () => {
            stopMonitoring();
        };
    }, []);

    return {
        startMonitoring,
        stopMonitoring,
        checkCookie,
        handleMessage,
    };
};