import type { WebSocket } from 'ws';

export type RoomClientRegistry = Map<string, Set<WebSocket>>;

export function subscribeRoomClient(
  registry: RoomClientRegistry,
  socket: WebSocket,
  previousSecret: string | null,
  nextSecret: string
): void {
  if (previousSecret && previousSecret !== nextSecret) {
    const previousClients = registry.get(previousSecret);
    previousClients?.delete(socket);
    if (previousClients?.size === 0) {
      registry.delete(previousSecret);
    }
  }

  if (!registry.has(nextSecret)) {
    registry.set(nextSecret, new Set());
  }
  registry.get(nextSecret)!.add(socket);
}

export function unsubscribeRoomClient(
  registry: RoomClientRegistry,
  socket: WebSocket,
  roomSecret: string | null
): void {
  if (!roomSecret) return;

  const clients = registry.get(roomSecret);
  clients?.delete(socket);
  if (clients?.size === 0) {
    registry.delete(roomSecret);
  }
}
