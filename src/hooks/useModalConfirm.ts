import { useState } from 'react';

interface ModalConfirmOptions {
    title?: string;
    message?: string;
    confirmText?: string;
    cancelText?: string;
    type?: 'default' | 'danger' | 'warning' | 'success';
    confirmButtonColor?: string;
    cancelButtonColor?: string;
}

interface ModalConfirmState extends ModalConfirmOptions {
    visible: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function useModalConfirm() {
    const [modalState, setModalState] = useState<ModalConfirmState>({
        visible: false,
        onConfirm: () => { },
        onCancel: () => { },
    });

    const showConfirm = (
        onConfirm: () => void,
        options?: ModalConfirmOptions
    ) => {
        setModalState({
            visible: true,
            onConfirm: () => {
                onConfirm();
                hideConfirm();
            },
            onCancel: hideConfirm,
            ...options,
        });
    };

    const hideConfirm = () => {
        setModalState(prev => ({
            ...prev,
            visible: false,
        }));
    };

    return {
        modalState,
        showConfirm,
        hideConfirm,
    };
}