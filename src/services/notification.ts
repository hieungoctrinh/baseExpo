import { Alert } from 'react-native';

export interface NotificationOptions {
  title: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

class NotificationService {
  // Show alert notification
  showAlert = ({ title, message, type = 'info' }: NotificationOptions) => {
    Alert.alert(title, message, [{ text: 'OK' }]);
  };

  // Show success notification
  showSuccess = (message: string, title = 'Success') => {
    this.showAlert({ title, message, type: 'success' });
  };

  // Show error notification
  showError = (message: string, title = 'Error') => {
    this.showAlert({ title, message, type: 'error' });
  };

  // Show warning notification
  showWarning = (message: string, title = 'Warning') => {
    this.showAlert({ title, message, type: 'warning' });
  };

  // Show info notification
  showInfo = (message: string, title = 'Info') => {
    this.showAlert({ title, message, type: 'info' });
  };

  // Show confirmation dialog
  showConfirmation = (
    title: string,
    message: string,
    onConfirm: () => void,
    onCancel?: () => void
  ) => {
    Alert.alert(title, message, [
      {
        text: 'Cancel',
        style: 'cancel',
        onPress: onCancel,
      },
      {
        text: 'OK',
        onPress: onConfirm,
      },
    ]);
  };
}

export const notificationService = new NotificationService();
