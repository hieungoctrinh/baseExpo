import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

export interface NetworkInfo {
    isConnected: boolean | null;
    isInternetReachable: boolean | null;
    type: string | null;
    details: any;
}

export const useNetInfo = () => {
    const [networkInfo, setNetworkInfo] = useState<NetworkInfo>({
        isConnected: null,
        isInternetReachable: null,
        type: null,
        details: null,
    });

    useEffect(() => {
        // Get initial network state
        NetInfo.fetch().then((state: NetInfoState) => {
            setNetworkInfo({
                isConnected: state.isConnected,
                isInternetReachable: state.isInternetReachable,
                type: state.type,
                details: state.details,
            });
        });

        // Subscribe to network state updates
        const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
            setNetworkInfo({
                isConnected: state.isConnected,
                isInternetReachable: state.isInternetReachable,
                type: state.type,
                details: state.details,
            });
        });

        return () => {
            unsubscribe();
        };
    }, []);

    return networkInfo;
};