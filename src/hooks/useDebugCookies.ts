import { WebView } from 'react-native-webview';

interface UseDebugCookiesProps {
    webViewRef: React.RefObject<WebView | null>;
}

export const useDebugCookies = ({ webViewRef }: UseDebugCookiesProps) => {

    const getAllCookies = () => {
        if (!webViewRef.current) {
            console.log('❌ WebView ref not available');
            return;
        }

        const jsCode = `
      (function() {
        console.log('🍪 Getting all cookies...');
        
        // Lấy tất cả cookies
        const allCookies = document.cookie;
        console.log('Raw cookies:', allCookies);
        
        // Parse cookies thành object
        const cookieObj = {};
        if (allCookies) {
          allCookies.split(';').forEach(cookie => {
            const [name, value] = cookie.trim().split('=');
            if (name && value) {
              cookieObj[name] = value;
            }
          });
        }
        
        const result = {
          type: 'DEBUG_COOKIES',
          rawCookies: allCookies,
          parsedCookies: cookieObj,
          cookieCount: Object.keys(cookieObj).length,
          timestamp: new Date().toISOString(),
          url: window.location.href
        };
        
        console.log('🍪 Cookie debug result:', result);
        window.ReactNativeWebView.postMessage(JSON.stringify(result));
      })();
    `;

        console.log('🍪 Injecting cookie debug script...');
        webViewRef.current.injectJavaScript(jsCode);
    };

    const handleDebugMessage = (event: any) => {
        try {
            const data = JSON.parse(event.nativeEvent.data);

            if (data.type === 'DEBUG_COOKIES') {
                console.log('🍪 === COOKIE DEBUG RESULT ===');
                console.log('URL:', data.url);
                console.log('Raw cookies:', data.rawCookies);
                console.log('Parsed cookies:', data.parsedCookies);
                console.log('Cookie count:', data.cookieCount);
                console.log('Cookie names:', Object.keys(data.parsedCookies));
                console.log('🍪 ========================');
            }
        } catch (error) {
            console.error('❌ Error parsing debug message:', error);
        }
    };

    return {
        getAllCookies,
        handleDebugMessage,
    };
};