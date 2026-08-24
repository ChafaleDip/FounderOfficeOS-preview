export const API_BASE_URL = 'https://founderofficeos-app.onrender.com';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {'Content-Type': 'application/json', ...(options.headers || {})},
  });
  if (!response.ok) {
    throw new Error(`${options.method || 'GET'} ${path} failed: ${response.status}`);
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}

// --- Users ---
export type AppUser = {
  id: string;
  fullName: string;
  email: string;
  role: string;
  active: boolean;
  createdAt: string;
};

export function registerUser(fullName: string, email: string, role = 'FOUNDER') {
  return request<AppUser>('/api/v1/users/register', {
    method: 'POST',
    body: JSON.stringify({fullName, email, role}),
  });
}

// --- Signals ---
export function fetchSignals() {
  return request<any[]>('/api/v1/signals');
}

export function createSignal(
  senderId: string,
  signalType: string,
  priority = 'NORMAL',
  message = ''
) {
  return request('/api/v1/signals', {
    method: 'POST',
    body: JSON.stringify({senderId, signalType, priority, message}),
  });
}

export function transitionSignal(
  id: string,
  action: 'acknowledge' | 'start' | 'complete' | 'cancel'
) {
  return request(`/api/v1/signals/${id}/${action}`, {method: 'POST'});
}

// --- Schedule / Events ---
export function fetchEvents() {
  return request<any[]>('/api/v1/events');
}

export function createEvent(input: {
  title: string;
  startsAt: string;
  endsAt: string;
  locationName?: string;
  ownerId?: string;
}) {
  return request('/api/v1/events', {method: 'POST', body: JSON.stringify(input)});
}

// --- Tasks ---
export function fetchTasks() {
  return request<any[]>('/api/v1/tasks');
}

export function createTask(input: {
  title: string;
  assigneeId: string;
  createdBy: string;
  priority?: string;
}) {
  return request('/api/v1/tasks', {method: 'POST', body: JSON.stringify(input)});
}

export function updateTaskStatus(id: string, status: string) {
  return request(`/api/v1/tasks/${id}/status/${status}`, {method: 'POST'});
}

// --- Travel / Trips ---
export function fetchTrips() {
  return request<any[]>('/api/v1/trips');
}

export function createTrip(input: {
  requestedBy: string;
  pickupName: string;
  destinationName: string;
  passengerLabel?: string;
}) {
  return request('/api/v1/trips', {method: 'POST', body: JSON.stringify(input)});
}

// --- Conversations / Messages ---
export function fetchConversations() {
  return request<any[]>('/api/v1/conversations');
}

export function createConversation(title: string) {
  return request<any>('/api/v1/conversations', {
    method: 'POST',
    body: JSON.stringify({title}),
  });
}

export function fetchMessages(conversationId: string) {
  return request<any[]>(`/api/v1/conversations/${conversationId}/messages`);
}

export function sendMessage(conversationId: string, senderId: string, body: string) {
  return request(`/api/v1/conversations/${conversationId}/messages`, {
    method: 'POST',
    body: JSON.stringify({senderId, body}),
  });
}
