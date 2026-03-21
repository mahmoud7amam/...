importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

const firebaseConfig = {
    databaseURL: "https://gootff-dcc2a-default-rtdb.firebaseio.com/",
    // ضع هنا نفس بيانات apiKey و appId الخاصة بك
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: 'https://cdn-icons-png.flaticon.com/512/2972/2972132.png'
    };
    self.registration.showNotification(notificationTitle, notificationOptions);
});

