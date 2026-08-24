export type RealtimeEvent = {
  type: string;
  entityId?: string;
  recipientId: string;
  title: string;
  body?: string;
  createdAt: string;
};

/*
 Production implementation:
 - Use an authenticated WebSocket/STOMP client.
 - Do not place access tokens in URLs.
 - Reconnect with backoff.
 - Refresh unread state after reconnect.
 - Ignore events for a different authenticated user.
*/
export class RealtimeClient {
  private connected = false;

  connect() {
    this.connected = true;
    console.log('Realtime development connection initialized');
  }

  disconnect() {
    this.connected = false;
  }

  isConnected() {
    return this.connected;
  }
}
