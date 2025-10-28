const CACHE_NAME = 'pride-of-casa-grande-v2.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/band-staff.html',
  '/awards.html',
  '/history.html',
  '/gallery.html',
  '/concert.html',
  '/winter-guard.html',
  '/winter-percussion.html',
  '/volunteer.html',
  '/src/styles/main.css',
  '/src/main.ts',
  '/logo.jpg',
  '/favicon.ico',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
      .catch(() => {
        // Return offline fallback for HTML pages
        if (event.request.destination === 'document') {
          return caches.match('/index.html');
        }
      })
  );
});

// Background sync for form submissions
self.addEventListener('sync', (event) => {
  console.log('Background sync triggered:', event.tag);
  
  if (event.tag === 'volunteer-form') {
    event.waitUntil(doVolunteerSync());
  } else if (event.tag === 'donation-form') {
    event.waitUntil(doDonationSync());
  }
});

// Push notifications
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'New update from Pride of Casa Grande!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'View Update',
        icon: '/icons/icon-96x96.png'
      },
      {
        action: 'close',
        title: 'Close notification',
        icon: '/icons/icon-96x96.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Pride of Casa Grande', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('Notification click received');

  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  } else if (event.action === 'close') {
    // Just close the notification
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Helper functions for background sync
async function doVolunteerSync() {
  try {
    const volunteerData = await getVolunteerData();
    if (volunteerData) {
      const response = await fetch('/api/volunteer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(volunteerData)
      });
      
      if (response.ok) {
        await clearVolunteerData();
        console.log('Volunteer data synced successfully');
      }
    }
  } catch (error) {
    console.error('Volunteer sync failed:', error);
  }
}

async function doDonationSync() {
  try {
    const donationData = await getDonationData();
    if (donationData) {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(donationData)
      });
      
      if (response.ok) {
        await clearDonationData();
        console.log('Donation data synced successfully');
      }
    }
  } catch (error) {
    console.error('Donation sync failed:', error);
  }
}

// IndexedDB helpers for offline data storage
async function getVolunteerData() {
  // Implementation would use IndexedDB to store and retrieve volunteer form data
  return null;
}

async function getDonationData() {
  // Implementation would use IndexedDB to store and retrieve donation form data
  return null;
}

async function clearVolunteerData() {
  // Clear stored volunteer data after successful sync
}

async function clearDonationData() {
  // Clear stored donation data after successful sync
}