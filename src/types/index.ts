export interface Blog {
  id: number;
  title: string;
  content: string;
  authorName: string;
}

export interface AuthRequest {
  email: string;
  password: string;
  username?: string;
}