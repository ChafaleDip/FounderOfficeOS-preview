export type AuthSession = {
  accessToken: string;
  refreshToken?: string;
  userId: string;
  role: 'FOUNDER'|'COS'|'EA'|'PA'|'DRIVER'|'SECURITY'|'ADMIN';
};

export async function login(email: string, password: string): Promise<AuthSession> {
  const response = await fetch('http://localhost:8080/api/v1/auth/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password}),
  });

  if (!response.ok) throw new Error(`Login failed: ${response.status}`);

  // Placeholder until the production identity provider is configured.
  throw new Error('Identity provider not configured in development build.');
}
