import test from 'node:test';
import assert from 'node:assert/strict';
import { shareAndKeep } from '../src/cv/share-file.ts';

// A folder in memory that records the order of steps.
function setup(share: (file: string) => Promise<void> = async () => {}) {
  const files = new Set<string>(['old.pdf']), log: string[] = [];
  const steps = {
    clearOld: () => { log.push('clear'); files.clear(); },
    write: async () => { log.push('write'); files.add('new.pdf'); return 'new.pdf'; },
    share: async (file: string) => { log.push('share'); await share(file); },
    remove: (file: string) => { log.push('remove'); files.delete(file); },
  };
  return { files, log, steps };
}

test('a shared file is kept, because the receiving app may still be reading it', async () => {
  const { files, log, steps } = setup();
  await shareAndKeep(steps);
  assert.deepEqual([...files], ['new.pdf']);
  assert.deepEqual(log, ['clear', 'write', 'share']);
});

test('the next share clears the file of the one before', async () => {
  const { files, steps } = setup();
  await shareAndKeep(steps);
  await shareAndKeep({ ...steps, write: async () => { files.add('second.pdf'); return 'second.pdf'; } });
  assert.deepEqual([...files], ['second.pdf']);
});

test('when sharing fails the file is deleted at once and the error is passed on', async () => {
  const { files, steps } = setup(async () => { throw new Error('No app can open this file'); });
  await assert.rejects(shareAndKeep(steps), /No app can open this file/);
  assert.equal(files.size, 0);
});

test('when the PDF cannot be written nothing is shared', async () => {
  const { log, steps } = setup();
  await assert.rejects(shareAndKeep({ ...steps, write: async () => { throw new Error('Disk full'); } }), /Disk full/);
  assert.deepEqual(log, ['clear']);
});
