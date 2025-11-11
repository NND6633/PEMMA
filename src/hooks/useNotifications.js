import * as Notifications from 'expo-notifications';
import { Platform, Alert } from 'react-native';

// Cài đặt này đảm bảo thông báo VẪN HIỆN LÊN 
// ngay cả khi ứng dụng đang chạy
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function useNotifications() {

  // Bước 1: Xin quyền (chạy khi mở PlannerScreen)
  const registerForPushNotifications = async () => {
    // Trên Android, cần tạo "Channel"
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    // Xin quyền
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Denied', 
        'Bạn đã từ chối quyền thông báo. Hãy bật trong Cài đặt.'
      );
      return;
    }
  };

  // Bước 2: Hẹn giờ thông báo
  const schedulePushNotification = async (id, title, body, date) => {
    // Chúng ta dùng `id` của session làm `identifier` 
    // để có thể hủy nó sau này
    const identifier = id;

    // Hẹn giờ kích hoạt (trigger)
    trigger = new Date(Date.now() + 10000);
    
    // (*** ĐỂ TEST ***)
    // Nếu muốn test, bạn có thể thay `trigger` bằng dòng này 
    // để nó báo sau 10 giây
    // const trigger = new Date(Date.now() + 10000);

    try {
      await Notifications.scheduleNotificationAsync({
        identifier: identifier,
        content: { title, body },
        trigger,
      });
    } catch (e) {
      console.error(e);
      Alert.alert("Lỗi", "Không thể hẹn giờ thông báo. Ngày học đã ở trong quá khứ?");
    }
  };

  // Bước 3: Hủy hẹn giờ (khi tắt Switch)
  const cancelNotification = async (notificationId) => {
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (e) {
      console.error(e);
    }
  };

  return { 
    registerForPushNotifications, 
    schedulePushNotification, 
    cancelNotification 
  };
}