import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { WebSocket } from 'ws';
import { subscribeRoomClient, unsubscribeRoomClient } from '../src/roomClients';

test('switching rooms removes a socket from the previous room', () => {
  const registry = new Map<string, Set<WebSocket>>();
  const socket = {} as WebSocket;

  subscribeRoomClient(registry, socket, null, 'ROOM-A');
  assert.equal(registry.get('ROOM-A')?.has(socket), true);

  subscribeRoomClient(registry, socket, 'ROOM-A', 'ROOM-B');
  assert.equal(registry.has('ROOM-A'), false);
  assert.equal(registry.get('ROOM-B')?.has(socket), true);
});

test('rejoining the same room does not duplicate a socket', () => {
  const registry = new Map<string, Set<WebSocket>>();
  const socket = {} as WebSocket;

  subscribeRoomClient(registry, socket, null, 'ROOM-A');
  subscribeRoomClient(registry, socket, 'ROOM-A', 'ROOM-A');

  assert.equal(registry.get('ROOM-A')?.size, 1);
});

test('disconnecting removes the final room subscription', () => {
  const registry = new Map<string, Set<WebSocket>>();
  const socket = {} as WebSocket;

  subscribeRoomClient(registry, socket, null, 'ROOM-A');
  unsubscribeRoomClient(registry, socket, 'ROOM-A');

  assert.equal(registry.has('ROOM-A'), false);
});
