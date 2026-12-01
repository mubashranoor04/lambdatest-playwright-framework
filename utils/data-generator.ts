import users from '../test-data/users.json';

export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

/** Unique e-mail so every run can register a brand-new account. */
export function uniqueEmail(prefix = 'qa.user'): string {
  const stamp = Date.now();
  const rand = Math.floor(Math.random() * 1_000_000);
  return `${prefix}.${stamp}.${rand}@example.com`;
}

/** Valid registration data (all fields inside the allowed limits). */
export function generateUser(overrides: Partial<UserData> = {}): UserData {
  return {
    firstName: users.defaultFirstName,
    lastName: users.defaultLastName,
    email: uniqueEmail(),
    password: users.defaultPassword,
    ...overrides,
  };
}

/** Returns a string of exactly `length` characters (used for boundary tests). */
export function stringOfLength(length: number, char = 'a'): string {
  return char.repeat(length);
}
