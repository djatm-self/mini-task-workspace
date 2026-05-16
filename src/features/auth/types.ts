export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
};

export type LoginParams = {
  username: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: User;
};
