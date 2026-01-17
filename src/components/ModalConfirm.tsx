import React from 'react';
import { Dimensions, Modal, TouchableOpacity, View } from 'react-native';
import { colorGeneral } from '../constants/theme';
import AppText from './AppText';

const { width: screenWidth } = Dimensions.get('window');

interface ModalConfirmProps {
  visible: boolean;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  type?: 'default' | 'danger' | 'warning' | 'success';
}

export default function ModalConfirm({
  visible,
  title = 'Xác nhận',
  message = 'Bạn có chắc chắn muốn thực hiện?',
  confirmText = 'Xác nhận',
  cancelText = 'Hủy',
  onConfirm,
  onCancel,
  type = 'default',
}: ModalConfirmProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      {/* Overlay: bg-black/30 dark:bg-black/60 */}
      <View className="flex-1 bg-black/40 justify-center items-center px-6">
        <TouchableOpacity
          className="absolute inset-0"
          activeOpacity={1}
          onPress={onCancel}
        />

        <View
          className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden w-full max-w-sm shadow-2xl"
          style={{ width: screenWidth - 48 }}
        >
          <View className="p-8 items-center">
            <AppText className="text-xl font-semibold text-slate-900 dark:text-white mb-3 text-center">
              {title}
            </AppText>
            <AppText className="text-slate-500 dark:text-slate-400 text-center leading-6 mb-8 px-2">
              {message}
            </AppText>

            <View className="w-full gap-3">
              <TouchableOpacity
                activeOpacity={0.8}
                className="w-full py-4 rounded-2xl items-center shadow-lg"
                style={{
                  backgroundColor: colorGeneral.error,
                  shadowColor: colorGeneral.error,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 10,
                  elevation: 5,
                }}
                onPress={onConfirm}
              >
                <AppText className="text-white font-bold text-base">
                  {confirmText}
                </AppText>
              </TouchableOpacity>

              {/* Nút Hủy (Cancel) */}
              <TouchableOpacity
                activeOpacity={0.7}
                className="w-full py-4 rounded-2xl items-center bg-gray-200 dark:bg-slate-800"
                onPress={onCancel}
              >
                <AppText className="text-slate-700 dark:text-slate-200 font-bold text-base">
                  {cancelText}
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
