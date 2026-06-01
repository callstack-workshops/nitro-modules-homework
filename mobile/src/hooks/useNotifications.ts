import { useEffect, useState } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';

import { NotificationModule } from 'nitro-notification';

export const useNotifications = () => {
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  const requestNotificationPermission = async () => {
    try {
      if (Platform.OS === 'android' && Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          {
            title: 'Notification Permission',
            message: 'This app needs permission to show notifications',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        setPermissionGranted(granted === PermissionsAndroid.RESULTS.GRANTED);
      } else {
        const granted = await NotificationModule.requestPermissions();
        setPermissionGranted(granted);
      }
    } catch (error) {
      console.error('Failed to request notification permission:', error);
      setPermissionGranted(false);
    }
  };

  const showNotification = (title: string, body: string) => {
    if (permissionGranted) {
      NotificationModule.showNotification(title, body);
    } else {
      console.warn('Notification permission not granted');
    }
  };

  return {
    permissionGranted,
    showNotification,
    requestNotificationPermission,
  };
};
