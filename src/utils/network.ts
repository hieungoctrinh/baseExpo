import NetInfo from '@react-native-community/netinfo';

export const checkInternetConnection = async (): Promise<boolean> => {
    try {
        const state = await NetInfo.fetch();
        return state.isConnected === true && state.isInternetReachable === true;
    } catch (error) {
        console.error('Error checking internet connection:', error);
        return false;
    }
};

export const getNetworkType = async (): Promise<string | null> => {
    try {
        const state = await NetInfo.fetch();
        return state.type;
    } catch (error) {
        console.error('Error getting network type:', error);
        return null;
    }
};

export const isWifiConnection = async (): Promise<boolean> => {
    try {
        const state = await NetInfo.fetch();
        return state.type === 'wifi';
    } catch (error) {
        console.error('Error checking wifi connection:', error);
        return false;
    }
};

export const isCellularConnection = async (): Promise<boolean> => {
    try {
        const state = await NetInfo.fetch();
        return state.type === 'cellular';
    } catch (error) {
        console.error('Error checking cellular connection:', error);
        return false;
    }
};