export class ProfileNotFoundError extends Error {}

export interface ProfileStore {
  lookup(userId: string): string;
}

export function displayName(store: ProfileStore, userId: string): string {
  try {
    return store.lookup(userId);
  } catch (error) {
    if (error instanceof ProfileNotFoundError) {
      return "Guest";
    }
    throw error;
  }
}
