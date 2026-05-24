export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubLink: string;
  liveLink: string;
  category: string;
  createdAt: string;
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  image: string;
  certificateLink: string;
}

export interface Blog {
  id: string;
  title: string;
  content: string;
  author: string;
  thumbnail: string;
  createdAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface DashboardStats {
  projectsCount: number;
  certificatesCount: number;
  blogsCount: number;
  totalMessagesCount: number;
  unreadMessagesCount: number;
}
