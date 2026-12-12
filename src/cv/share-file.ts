// What to do with a shared file, kept free of device APIs so it can be tested.
export type ShareSteps<F> = {
  clearOld: () => void;
  write: () => Promise<F>;
  share: (file: F) => Promise<void>;
  remove: (file: F) => void;
};

// On Android the share call returns when the share sheet closes, which can be before the receiving app has
// read the file. So the file stays after a successful share and is cleared at the next share or app start.
export async function shareAndKeep<F>({ clearOld, write, share, remove }: ShareSteps<F>) {
  clearOld();
  const file = await write();
  try {
    await share(file);
  } catch (error) {
    remove(file);
    throw error;
  }
}
