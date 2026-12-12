import { Directory, File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { shareAndKeep } from './share-file';

const sharedFolder = () => new Directory(Paths.cache, 'shared-cvs');

// Removes PDFs left from earlier shares. A file that cannot be removed now is tried again next time.
export function clearSharedFiles() {
  try {
    const folder = sharedFolder();
    if (folder.exists) folder.delete();
  } catch {}
}

// Phones: the paginated HTML from the preview is printed to an A4 PDF. A4 = 595 × 842 points.
async function writePdf(html: string, name: string) {
  const { uri } = await Print.printToFileAsync({ html, width: 595, height: 842 });
  const printed = new File(uri);
  try {
    const folder = sharedFolder();
    folder.create({ intermediates: true, idempotent: true });
    const target = new File(folder, name);
    if (target.exists) target.delete();
    await printed.copy(target);
    return target;
  } finally {
    if (printed.exists) printed.delete();
  }
}

export async function sharePdf(html: string, name: string, title: string) {
  if (!(await Sharing.isAvailableAsync())) throw new Error('Sharing is not available on this device.');
  await shareAndKeep({
    clearOld: clearSharedFiles,
    write: () => writePdf(html, name),
    share: (file) => Sharing.shareAsync(file.uri, { mimeType: 'application/pdf', dialogTitle: title, UTI: 'com.adobe.pdf' }),
    remove: (file) => {
      if (file.exists) file.delete();
    },
  });
}
