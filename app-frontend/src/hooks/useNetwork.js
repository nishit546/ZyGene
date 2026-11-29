import useNetworkStatus from "./useNetworkStatus";

/**
 * Standard hook alias for network connectivity status.
 */
export function useNetwork(onReconnectCallback) {
  return useNetworkStatus(onReconnectCallback);
}

export default useNetwork;
