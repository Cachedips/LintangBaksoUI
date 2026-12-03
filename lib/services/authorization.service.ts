
import { getCurrentUser } from '@/lib/services/auth.service';
import type { User, UserRole } from '@/lib/types';

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error('UNAUTHORIZED');
  }

  return user;
}

export async function requireRole(
  allowedRoles: UserRole[],
): Promise<User> {
  const user = await requireAuth();

  if (!allowedRoles.includes(user.role)) {
    throw new Error('FORBIDDEN');
  }

  return user;
}

export async function requireOwner(): Promise<User> {
  return requireRole(['owner']);
}

export async function requireKitchenStaff(): Promise<User> {
  return requireRole(['kitchen_staff']);
}
