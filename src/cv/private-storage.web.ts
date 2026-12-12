// Web: values are encrypted with AES-GCM. The key cannot be exported and is kept in IndexedDB, apart from the data.
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_NAME = 'private-key';

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('cvmaker-private-keys', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('keys');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadKey() {
  const db = await database();
  try {
    const existing = await new Promise<CryptoKey | undefined>((resolve, reject) => {
      const r = db.transaction('keys').objectStore('keys').get(KEY_NAME);
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
    if (existing) return existing;
    const generated = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('keys', 'readwrite');
      tx.objectStore('keys').put(generated, KEY_NAME);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return generated;
  } finally {
    db.close();
  }
}

let pending: Promise<CryptoKey> | null = null;
function key() {
  if (!pending) {
    pending = loadKey();
    pending.catch(() => {
      pending = null;
    });
  }
  return pending;
}

export async function readPrivate(name: string) {
  const raw = await AsyncStorage.getItem(name);
  if (!raw) return null;
  const value = JSON.parse(raw);
  if (!Array.isArray(value.iv) || !Array.isArray(value.data)) throw new Error('Private data format is invalid.');
  const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(value.iv) }, await key(), new Uint8Array(value.data));
  return new TextDecoder().decode(data);
}

export async function writePrivate(name: string, value: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(), new TextEncoder().encode(value));
  await AsyncStorage.setItem(name, JSON.stringify({ iv: Array.from(iv), data: Array.from(new Uint8Array(data)) }));
}
