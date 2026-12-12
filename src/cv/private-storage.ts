// Phones: values are encrypted with AES-GCM. The key is made on this device and kept in the system key store.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AESEncryptionKey, AESSealedData, aesDecryptAsync, aesEncryptAsync } from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

const KEY_NAME = 'cvmaker.private-key';

function base64ToBytes(b64: string) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function loadKey() {
  const saved = await SecureStore.getItemAsync(KEY_NAME);
  if (saved) return AESEncryptionKey.import(saved, 'hex');
  const generated = await AESEncryptionKey.generate();
  await SecureStore.setItemAsync(KEY_NAME, await generated.encoded('hex'), {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
  return generated;
}

let pending: Promise<AESEncryptionKey> | null = null;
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
  return new TextDecoder().decode(await aesDecryptAsync(AESSealedData.fromCombined(base64ToBytes(raw)), await key()));
}

export async function writePrivate(name: string, value: string) {
  const encrypted = await aesEncryptAsync(new TextEncoder().encode(value), await key());
  await AsyncStorage.setItem(name, await encrypted.combined('base64'));
}
