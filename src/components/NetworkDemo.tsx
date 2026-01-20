import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNetInfo } from '../hooks/useNetInfo';
import { NetworkBanner } from './NetworkBanner';

export const NetworkDemo: React.FC = () => {
  const networkInfo = useNetInfo();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>NetInfo Demo</Text>
      
      {/* Banner Demo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Network Banner</Text>
        <NetworkBanner />
        <Text style={styles.description}>
          Banner sẽ hiển thị khi không có kết nối hoặc kết nối không ổn định
        </Text>
      </View>

      {/* Network Info Demo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Network Information</Text>
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Kết nối:</Text>
            <Text style={[styles.value, { 
              color: networkInfo.isConnected ? '#4CAF50' : '#F44336' 
            }]}>
              {networkInfo.isConnected === null 
                ? 'Đang kiểm tra...' 
                : networkInfo.isConnected 
                  ? 'Có' 
                  : 'Không'
              }
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Internet:</Text>
            <Text style={[styles.value, { 
              color: networkInfo.isInternetReachable ? '#4CAF50' : '#F44336' 
            }]}>
              {networkInfo.isInternetReachable === null 
                ? 'Đang kiểm tra...' 
                : networkInfo.isInternetReachable 
                  ? 'Có' 
                  : 'Không'
              }
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Loại mạng:</Text>
            <Text style={styles.value}>
              {networkInfo.type || 'Không xác định'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Chi tiết:</Text>
            <Text style={styles.value}>
              {networkInfo.details ? JSON.stringify(networkInfo.details, null, 2) : 'Không có'}
            </Text>
          </View>
        </View>
      </View>

      {/* Instructions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hướng dẫn test</Text>
        <Text style={styles.instruction}>
          1. Bật/tắt WiFi để xem thay đổi trạng thái{'\n'}
          2. Chuyển từ WiFi sang 4G/5G{'\n'}
          3. Tắt hoàn toàn kết nối internet{'\n'}
          4. Quan sát banner và thông tin thay đổi real-time
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  section: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    fontStyle: 'italic',
  },
  infoContainer: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 4,
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  instruction: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});