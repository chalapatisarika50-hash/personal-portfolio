import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const DATA_DIR = path.resolve('./data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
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

interface DatabaseSchema {
  users: User[];
  projects: Project[];
  certificates: Certificate[];
  blogs: Blog[];
  messages: Message[];
}

class FileDatabase_DB {
  private cache: DatabaseSchema = {
    users: [],
    projects: [],
    certificates: [],
    blogs: [],
    messages: []
  };

  constructor() {
    this.init();
  }

  private init() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.cache = JSON.parse(raw);
      } catch (err) {
        console.error('Error loading db.json, recovering with fresh database...', err);
        this.seedInitialData();
      }
    } else {
      this.seedInitialData();
    }
  }

  private seedInitialData() {
    const salt = bcrypt.genSaltSync(10);
    // Default admin login is: admin@portfolio.pro / admin123
    const adminPasswordHash = bcrypt.hashSync('admin123', salt);

    this.cache = {
      users: [
        {
          id: 'admin-1',
          name: 'Alex Morgan',
          email: 'admin@portfolio.pro',
          passwordHash: adminPasswordHash,
          role: 'admin'
        }
      ],
      projects: [
        {
          id: 'p-1',
          title: 'SaaS Analytics Engine',
          description: 'A high-throughput monitoring dashboard processing up to 15,000 telemetry packets per second. Features secure custom multi-tenant charts, heatmaps, live status reports, and database metrics integrations.',
          technologies: ['React', 'Node.js', 'Express.js', 'Tailwind CSS', 'Recharts', 'D3'],
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
          githubLink: 'https://github.com/alex-morgan/saas-analytics',
          liveLink: 'https://example.com/demo/saas',
          category: 'Full-Stack',
          createdAt: new Date('2026-01-10T12:00:00Z').toISOString()
        },
        {
          id: 'p-2',
          title: 'NeuroFlow: Collaborative AI Planner',
          description: 'Real-time diagram visualizer backed by the Gemini cognitive synthesis engine. Designed for developers to organize system architectures, write active notes, and trigger deep contextual expansions on sub-modules.',
          technologies: ['React', 'TypeScript', 'Tailwind', 'Motion', 'Gemini API'],
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
          githubLink: 'https://github.com/alex-morgan/neuroflow',
          liveLink: 'https://example.com/demo/neuroflow',
          category: 'AI / ML',
          createdAt: new Date('2026-03-15T08:30:00Z').toISOString()
        },
        {
          id: 'p-3',
          title: 'Aeronautic Fleet Optimizer',
          description: 'Custom microservice architecture simulating high-altitude glider trajectories. Uses machine learning parameters to minimize thermic instability, saving flight teams hours of trajectory forecasting.',
          technologies: ['Python', 'Docker', 'React', 'D3', 'Express'],
          image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80',
          githubLink: 'https://github.com/alex-morgan/aero-optimizer',
          liveLink: 'https://example.com/demo/aeronautic',
          category: 'Systems / Go',
          createdAt: new Date('2026-02-28T14:15:00Z').toISOString()
        },
        {
          id: 'p-4',
          title: 'Sovereign Cryptographic Ledger',
          description: 'Compact sandboxed blockchain layer implementing verifiable proof-of-authority algorithms. Integrates React client-side dashboards to watch block minting, gas expenditures, and address histories.',
          technologies: ['React', 'NodeJS', 'CSS3', 'TypeScript', 'Crypto'],
          image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
          githubLink: 'https://github.com/alex-morgan/cryptoledger',
          liveLink: 'https://example.com/demo/sovereign-ledger',
          category: 'Blockchain',
          createdAt: new Date('2026-04-05T19:40:00Z').toISOString()
        }
      ],
      certificates: [
        {
          id: 'c-1',
          title: 'Google Professional Cloud Architect',
          organization: 'Google Cloud Platform (GCP)',
          issueDate: '2025-08-14',
          image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80',
          certificateLink: 'https://cloud.google.com/certification'
        },
        {
          id: 'c-2',
          title: 'AWS Certified Solutions Architect',
          organization: 'Amazon Web Services (AWS)',
          issueDate: '2026-02-02',
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80',
          certificateLink: 'https://aws.amazon.com/certification'
        },
        {
          id: 'c-3',
          title: 'Advanced Full-Stack Engineering Masterclass',
          organization: 'Meta Developer Circles',
          issueDate: '2024-11-20',
          image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80',
          certificateLink: 'https://meta.com'
        }
      ],
      blogs: [
        {
          id: 'b-1',
          title: 'Demystifying Modern State Machines in React 19',
          content: 'React 19 brings powerful updates. With the birth of useActionState and structural transitions, managing complex browser state loops no longer requires multi-kilobyte libraries. We dive into the specific mechanics of state transitions and optimizing standard asynchronous rendering nodes.',
          author: 'Alex Morgan',
          thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
          createdAt: new Date('2026-05-12T10:15:00Z').toISOString()
        },
        {
          id: 'b-2',
          title: 'Architecting Secure Full-Stack Proxies for Large Cognitive Models',
          content: 'Exposing specialized cloud orchestration tokens to standard browser inspections is the number one vector for API usage exhaustion. By crafting rigorous Express routing handlers layered behind rate limit shields, we verify key integrity while serving lightning-fast streaming contents cleanly.',
          author: 'Alex Morgan',
          thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
          createdAt: new Date('2026-05-18T16:45:00Z').toISOString()
        },
        {
          id: 'b-3',
          title: 'A Deep Dive into Fluid Vector Matrix Transformations in Browser Canvases',
          content: 'Drawing real-time nodes on relative zoom scales often introduces massive input delay and jitter. Implementing clean pointer multipliers on Coordinate spaces preserves natural inertia. In this guide, we analyze SVG viewport tracking, scale multipliers, and resize thresholds.',
          author: 'Alex Morgan',
          thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
          createdAt: new Date('2026-05-22T09:00:00Z').toISOString()
        }
      ],
      messages: [
        {
          id: 'm-1',
          name: 'Sarah Jenkins',
          email: 'sjenkins@enterprise-labs.org',
          subject: 'Contract Collaboration Q3',
          message: 'Hi Alex! Outstanding portfolio. We are highly intrigued by your Sovereign Ledger work. Are you open to freelance consulting for a 6-month scale-up operation heading into Q3/Q4? Let us know if you could hop on a video call.',
          read: false,
          createdAt: new Date('2026-05-23T06:12:00Z').toISOString()
        }
      ]
    };

    this.save();
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.cache, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving state to file:', err);
    }
  }

  // --- Users CRUD ---
  public getUsers() { return this.cache.users; }
  public getUserByEmail(email: string) { return this.cache.users.find(u => u.email.toLowerCase() === email.toLowerCase()); }
  public createUser(user: Omit<User, 'id'>) {
    const newUser: User = { ...user, id: `u-${Date.now()}` };
    this.cache.users.push(newUser);
    this.save();
    return newUser;
  }

  // --- Projects CRUD ---
  public getProjects() { return this.cache.projects; }
  public getProjectById(id: string) { return this.cache.projects.find(p => p.id === id); }
  public createProject(project: Omit<Project, 'id' | 'createdAt'>) {
    const newProject: Project = {
      ...project,
      id: `p-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.cache.projects.push(newProject);
    this.save();
    return newProject;
  }
  public updateProject(id: string, fields: Partial<Omit<Project, 'id' | 'createdAt'>>) {
    const idx = this.cache.projects.findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.cache.projects[idx] = { ...this.cache.projects[idx], ...fields };
    this.save();
    return this.cache.projects[idx];
  }
  public deleteProject(id: string) {
    const idx = this.cache.projects.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.cache.projects.splice(idx, 1);
    this.save();
    return true;
  }

  // --- Certificates CRUD ---
  public getCertificates() { return this.cache.certificates; }
  public createCertificate(certificate: Omit<Certificate, 'id'>) {
    const newCert: Certificate = {
      ...certificate,
      id: `c-${Date.now()}`
    };
    this.cache.certificates.push(newCert);
    this.save();
    return newCert;
  }
  public updateCertificate(id: string, fields: Partial<Omit<Certificate, 'id'>>) {
    const idx = this.cache.certificates.findIndex(c => c.id === id);
    if (idx === -1) return null;
    this.cache.certificates[idx] = { ...this.cache.certificates[idx], ...fields };
    this.save();
    return this.cache.certificates[idx];
  }
  public deleteCertificate(id: string) {
    const idx = this.cache.certificates.findIndex(c => c.id === id);
    if (idx === -1) return false;
    this.cache.certificates.splice(idx, 1);
    this.save();
    return true;
  }

  // --- Blogs CRUD ---
  public getBlogs() { return this.cache.blogs; }
  public getBlogById(id: string) { return this.cache.blogs.find(b => b.id === id); }
  public createBlog(blog: Omit<Blog, 'id' | 'createdAt'>) {
    const newBlog: Blog = {
      ...blog,
      id: `b-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.cache.blogs.push(newBlog);
    this.save();
    return newBlog;
  }
  public updateBlog(id: string, fields: Partial<Omit<Blog, 'id' | 'createdAt'>>) {
    const idx = this.cache.blogs.findIndex(b => b.id === id);
    if (idx === -1) return null;
    this.cache.blogs[idx] = { ...this.cache.blogs[idx], ...fields };
    this.save();
    return this.cache.blogs[idx];
  }
  public deleteBlog(id: string) {
    const idx = this.cache.blogs.findIndex(b => b.id === id);
    if (idx === -1) return false;
    this.cache.blogs.splice(idx, 1);
    this.save();
    return true;
  }

  // --- Messages CRUD ---
  public getMessages() { return this.cache.messages; }
  public createMessage(msg: Omit<Message, 'id' | 'read' | 'createdAt'>) {
    const newMsg: Message = {
      ...msg,
      id: `m-${Date.now()}`,
      read: false,
      createdAt: new Date().toISOString()
    };
    this.cache.messages.push(newMsg);
    this.save();
    return newMsg;
  }
  public markMessageAsRead(id: string) {
    const idx = this.cache.messages.findIndex(m => m.id === id);
    if (idx === -1) return false;
    this.cache.messages[idx].read = true;
    this.save();
    return true;
  }
}

export const db = new FileDatabase_DB();
