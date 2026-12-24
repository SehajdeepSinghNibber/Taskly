export type User = {
  _id: string;
  name: string;
  email: string;
};

export type Task = {
  _id: string;
  title: string;
  description: string;
  user: string;
  createdAt: string;
  updatedAt: string;
};

export type Credentials = {
  email: string;
  password: string;
};

export type SignUpValues = Credentials & {
  name: string;
};

export type TaskValues = {
  title: string;
  description: string;
};
