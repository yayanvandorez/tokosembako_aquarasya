import { Alert, Platform } from 'react-native';

/**
 * Cross-platform alert dialog.
 * On web, React Native's Alert.alert is a no-op, so we fall back to window.alert.
 */
export const showAlert = (title, message, onOk) => {
  if (Platform.OS === 'web') {
    const text = message ? `${title}\n\n${message}` : title;
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(text);
    }
    if (typeof onOk === 'function') {
      onOk();
    }
    return;
  }

  Alert.alert(title, message, [
    {
      text: 'OK',
      onPress: typeof onOk === 'function' ? onOk : undefined,
    },
  ]);
};

/**
 * Cross-platform confirmation dialog.
 * On web, falls back to window.confirm.
 */
export const showConfirm = (
  title,
  message,
  onConfirm,
  { confirmText = 'Ya', cancelText = 'Batal', destructive = false } = {}
) => {
  if (Platform.OS === 'web') {
    const text = message ? `${title}\n\n${message}` : title;
    const accepted =
      typeof window !== 'undefined' && typeof window.confirm === 'function'
        ? window.confirm(text)
        : false;
    if (accepted && typeof onConfirm === 'function') {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: cancelText, style: 'cancel' },
    {
      text: confirmText,
      style: destructive ? 'destructive' : 'default',
      onPress: typeof onConfirm === 'function' ? onConfirm : undefined,
    },
  ]);
};
