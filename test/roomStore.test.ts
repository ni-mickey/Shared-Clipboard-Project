import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

test('room lifecycle and item ownership', async () => {
  const originalCwd = process.cwd();
  const isolatedDirectory = mkdtempSync(path.join(tmpdir(), 'shared-clipboard-test-'));

  try {
    process.chdir(isolatedDirectory);
    const store = await import('../src/roomStore');

    const room = store.createRoom('Test participant', 24);
    assert.match(room.secret, /^[A-F0-9]{8}$/);
    assert.equal(store.getActiveRoom(room.secret)?.secret, room.secret);

    const item = store.addItemToRoom(room.secret, 'Test participant', 'device-a', 'first note');
    assert.ok(item);
    assert.equal(store.editItemInRoom(room.secret, item.id, 'device-b', 'unauthorized edit'), null);

    const edited = store.editItemInRoom(room.secret, item.id, 'device-a', 'updated note');
    assert.equal(edited?.content, 'updated note');
    assert.equal(edited?.edited, true);

    assert.equal(store.deleteItemFromRoom(room.secret, item.id, 'device-b'), false);
    assert.equal(store.deleteItemFromRoom(room.secret, item.id, 'device-a'), true);
    assert.equal(store.getActiveRoom(room.secret)?.items.length, 0);
  } finally {
    process.chdir(originalCwd);
    rmSync(isolatedDirectory, { recursive: true, force: true });
  }
});
