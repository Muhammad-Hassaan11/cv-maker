import AsyncStorage from '@react-native-async-storage/async-storage';
import { readPrivate, writePrivate } from './private-storage';
import { parseCvs, type Cv } from './model';

const CVS_KEY = 'cvmaker.cvs.v1';
// The photo (a JPEG data URI) lives under its own key so the CV list stays small.
const photoKey = (cv: string) => `cvmaker.photo.v1.${cv}`;

export const loadCvs = async () => parseCvs(await readPrivate(CVS_KEY));
export const saveCvs = (cvs: Cv[]) => writePrivate(CVS_KEY, JSON.stringify(cvs));
export async function loadPhoto(cv: string) {
  const value = await readPrivate(photoKey(cv));
  return value?.startsWith('data:image/jpeg;base64,') ? value : null;
}
export const savePhoto = (cv: string, dataUri: string) => writePrivate(photoKey(cv), dataUri);
export const deletePhoto = (cv: string) => AsyncStorage.removeItem(photoKey(cv));
export async function copyPhoto(from: string, to: string) {
  const photo = await loadPhoto(from);
  if (photo) await savePhoto(to, photo);
}
