// User test data fixtures
export const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
} as const;

export const mockUsers = [
  mockUser,
  {
    id: '2',
    name: 'Jane Doe',
    email: 'jane@example.com',
  },
  {
    id: '3',
    name: 'John Smith',
    email: 'john@example.com',
  },
] as const;
