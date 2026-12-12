import { registerPlugin } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { Camera } from '@capacitor/camera';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications } from '@capacitor/local-notifications';

const BackgroundGeolocation = registerPlugin('BackgroundGeolocation');

window.NexPushNotifications = PushNotifications;
window.NexGeolocation = Geolocation;
window.NexCamera = Camera;
window.NexBackgroundGeolocation = BackgroundGeolocation;
window.NexLocalNotifications = LocalNotifications;
