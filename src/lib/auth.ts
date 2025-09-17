import { NextRequest } from 'next/server';

export type DemoUser = { id: string, email: string, name?: string };

export function getDemoUser(req?: NextRequest): DemoUser | null {
  // For demo purposes: read cookie "demo_user"
  try {
    // in server actions you can pass headers.cookie
    const cookie = (req as any)?.cookies?.get?.('demo_user')?.value || (typeof window !== 'undefined' ? document.cookie : '').split('; ').find(Boolean);
  } catch (e) {}
  // We'll return a fixed demo user for simplicity
  return { id: 'demo-user-id', email: 'demo@example.com', name: 'Demo User' };
}
