export class ProfileNotFoundError extends Error {}

export interface ProfileStore {
  lookup(userId: string): string;
}

export function displayName(store: ProfileStore, userId: string): string {
  throw new Error("Write your solution here");
}
