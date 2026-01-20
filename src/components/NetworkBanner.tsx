import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNetInfo } from '../hooks/useNetInfo';

export const NetworkBanner: React.FC = () => {
  const networkInfo = useNetInfo();

  // Chỉ hiển thị khi không có kết nối hoặc kết nối không ổn định
  if (networkInfo.isConnected === true && networkInfo.isInternetReachable !== false) {
    return null;
  }

  const getBannerStyle = () => {
    if (networkInfo.isConnected === false) {
      return { backgroundColor: '#F44336' }; // Đỏ - không có kết nối
    }
    if (networkInfo.isInternetReachable === false) {
      return { backgroundColor: '#FF9800' }; // Cam - kết nối không ổn định
    }
    return { backgroundColor: '#9E9E9E' }; // Xám - đang kiểm tra
  };

  const getBannerText = () => {
    if (networkInfo.isConnected === false) {
      return 'Không có kết nối internet';
    }
    if (networkInfo.isInternetReachable === false) {
      return 'Kết nối internet không ổn định';
    }
    return 'Đang kiểm tra kết nối...';
  };

  return (
    <View style={[styles.banner, getBannerStyle()]}>
      <Text style={styles.bannerText}>{getBannerText()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});