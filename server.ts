import express, { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from './server_db.js'; // Use .js for ES Module resolution compatibility
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const JWT_SECRET = process.env.JWT_SECRET || 'alex_morgan_portfolio_secret_master_key_2026';

// CORS header configuration
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Authentication middleware
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: 'admin' | 'user';
  };
}

function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token is required. Please login.' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: 'Token is invalid or expired. Please re-authenticate.' });
    }
    req.user = user;
    next();
  });
}

// ------------------------------------------------
// 1. AUTHENTICATION ROUTES
// ------------------------------------------------

// Register a new administrator
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { name, email, password, role = 'admin' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const existingUser = db.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    const newUser = db.createUser({
      name,
      email,
      passwordHash,
      role: role === 'admin' ? 'admin' : 'user'
    });

    // Generate JWT token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error while creating user' });
  }
});

// Admin login
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = bcrypt.compareSync(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during authentication' });
  }
});

// Verifying token status
app.get('/api/auth/verify', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  res.json({ valid: true, user: req.user });
});

// ------------------------------------------------
// 2. PROJECTS ROUTES
// ------------------------------------------------

// Fetch all projects
app.get('/api/projects', (req: Request, res: Response) => {
  try {
    res.json(db.getProjects());
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to retrieve projects list' });
  }
});

// Single project
app.get('/api/projects/:id', (req: Request, res: Response) => {
  const project = db.getProjectById(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(project);
});

// Create new project
app.post('/api/projects', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, description, technologies, image, githubLink, liveLink, category } = req.body;
    if (!title || !description || !technologies) {
      return res.status(400).json({ error: 'Title, description, and technologies are required.' });
    }

    const newProject = db.createProject({
      title,
      description,
      technologies: Array.isArray(technologies) ? technologies : String(technologies).split(',').map(t => t.trim()),
      image: image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
      githubLink: githubLink || '',
      liveLink: liveLink || '',
      category: category || 'General'
    });

    res.status(201).json(newProject);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create project.' });
  }
});

// Update project
app.put('/api/projects/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, description, technologies, image, githubLink, liveLink, category } = req.body;
    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (image !== undefined) updateData.image = image;
    if (githubLink !== undefined) updateData.githubLink = githubLink;
    if (liveLink !== undefined) updateData.liveLink = liveLink;
    if (category !== undefined) updateData.category = category;
    if (technologies !== undefined) {
      updateData.technologies = Array.isArray(technologies) ? technologies : String(technologies).split(',').map(t => t.trim());
    }

    const updated = db.updateProject(req.params.id, updateData);
    if (!updated) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update project attributes' });
  }
});

// Delete project
app.delete('/api/projects/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const success = db.deleteProject(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json({ success: true, message: 'Project successfully deleted' });
});


// ------------------------------------------------
// 3. CERTIFICATES ROUTES
// ------------------------------------------------

// Fetch all certificates
app.get('/api/certificates', (req: Request, res: Response) => {
  res.json(db.getCertificates());
});

// Create certificate
app.post('/api/certificates', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, organization, issueDate, image, certificateLink } = req.body;
    if (!title || !organization) {
      return res.status(400).json({ error: 'Title and issuing organization are required.' });
    }

    const newCert = db.createCertificate({
      title,
      organization,
      issueDate: issueDate || new Date().toISOString().split('T')[0],
      image: image || 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=80',
      certificateLink: certificateLink || ''
    });

    res.status(201).json(newCert);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to add certificate' });
  }
});

// Update certificate
app.put('/api/certificates/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, organization, issueDate, image, certificateLink } = req.body;
    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (organization !== undefined) updateData.organization = organization;
    if (issueDate !== undefined) updateData.issueDate = issueDate;
    if (image !== undefined) updateData.image = image;
    if (certificateLink !== undefined) updateData.certificateLink = certificateLink;

    const updated = db.updateCertificate(req.params.id, updateData);
    if (!updated) {
      return res.status(404).json({ error: 'Certificate reference not found' });
    }
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update certificate reference' });
  }
});

// Delete certificate
app.delete('/api/certificates/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const success = db.deleteCertificate(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Certificate reference not found' });
  }
  res.json({ success: true, message: 'Certificate reference successfully deleted' });
});


// ------------------------------------------------
// 4. BLOGS ROUTES
// ------------------------------------------------

// Fetch all blogs
app.get('/api/blogs', (req: Request, res: Response) => {
  res.json(db.getBlogs());
});

// Single blog contents
app.get('/api/blogs/:id', (req: Request, res: Response) => {
  const blog = db.getBlogById(req.params.id);
  if (!blog) {
    return res.status(404).json({ error: 'Blog not found' });
  }
  res.json(blog);
});

// Create new blog post
app.post('/api/blogs', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, content, author, thumbnail } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and body content are required' });
    }

    const newBlog = db.createBlog({
      title,
      content,
      author: author || 'Alex Morgan',
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80'
    });

    res.status(201).json(newBlog);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to publish blog post' });
  }
});

// Update blog post
app.put('/api/blogs/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, content, author, thumbnail } = req.body;
    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (content !== undefined) updateData.content = content;
    if (author !== undefined) updateData.author = author;
    if (thumbnail !== undefined) updateData.thumbnail = thumbnail;

    const updated = db.updateBlog(req.params.id, updateData);
    if (!updated) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update blog post' });
  }
});

// Delete blog post
app.delete('/api/blogs/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const success = db.deleteBlog(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Blog post not found' });
  }
  res.json({ success: true, message: 'Blog post successfully deleted' });
});


// ------------------------------------------------
// 5. MESSAGES CONTACT ROUTES
// ------------------------------------------------

// Save public contact form message
app.post('/api/messages', (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'A valid email address is required.' });
    }

    const newMsg = db.createMessage({
      name,
      email,
      subject: subject || 'No Subject',
      message
    });

    res.status(201).json({ success: true, message: 'Message sent successfully!', data: newMsg });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to store contact invitation' });
  }
});

// Retrieve messages list (Secure)
app.get('/api/messages', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json(db.getMessages());
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch stored contact messages' });
  }
});

// Mark message as read
app.put('/api/messages/:id/read', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const success = db.markMessageAsRead(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Message reference not found' });
  }
  res.json({ success: true, message: 'Message flagged as read' });
});


// ------------------------------------------------
// 6. DASHBOARD ANALYTICS COUNTS (Admin Security verified)
// ------------------------------------------------
app.get('/api/dashboard/stats', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const projects = db.getProjects().length;
    const certificates = db.getCertificates().length;
    const blogs = db.getBlogs().length;
    const messages = db.getMessages();

    const totalMessages = messages.length;
    const unreadMessages = messages.filter(m => !m.read).length;

    res.json({
      projectsCount: projects,
      certificatesCount: certificates,
      blogsCount: blogs,
      totalMessagesCount: totalMessages,
      unreadMessagesCount: unreadMessages
    });
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch workspace stats analytics' });
  }
});

// ------------------------------------------------
// 7. GEMINI AI PORTFOLIO CHATBOT ASSISTANT
// ------------------------------------------------
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null; // Gracefully run in simulated factsheet companion mode if key is missing
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message content is required.' });
    }

    const ai = getGeminiClient();
    
    // Detailed factsheet detailing Alex's career, education, and credentials
    const promptContextHeadline = `You are Alex Morgan's official AI Portfolio Assistant.
Your task is to respond to recruiters, internship panels, and managers looking at Alex's page.

Alex Morgan Factual Background:
- Name: Alex Morgan
- Roles:
  * Senior Full-Stack Cloud Architect at InnovateTech Labs (2025 - Present): Architecting React frontends with less than sub-second paint times, low-latency API proxy modules using Express and Node to streamline Gemini cognitive model requests, migrating database nodes to high-volume Mongo backplanes.
  * Full-Stack Software Engineer at Creative Web Solutions (2024 - 2025): Optimized Vite + React microservices, ledger synchronization pipelines.
- Degrees & Credentials:
  * B.S. Science in Computer Science & Engineering from Stanford University (2020 - 2024) - Specialized in Distributed Systems & AI, graduated with Honors (Summa Cum Laude, GPA 3.9/4.0). completed research in fast node sync.
  * Meta Developer Circles Advanced Residency (2024, 6 months)
- Mastered Technologies:
  * Front-End: HTML5, CSS3, JavaScript ES6+, React, Vite, Tailwind CSS, TypeScript, Frame Motion.
  * Back-End: Node.js, Express.js, Python, Java, JWT security, password hashing, bcrypt.
  * Databases & Containers: MongoDB, MySQL, Redis Caching, Docker, GitHub, CI/CD pipelines.
- Core Portfolio Projects:
  1. SaaS Analytics Engine: high-throughput monitoring dashboard processing up to 15,000 telemetry packets per second, rendering visual heatmaps with Recharts and D3.
  2. NeuroFlow: Collaborative AI planner backed by the Gemini cognitive synthesis engine. Built with React and Framer Motion.
  3. Aeronautic Fleet Optimizer: Python microservice calculating trajectories of low-altitude gliders; won Stanford Hackathon with a $10,000 prize.
  4. Sovereign Cryptographic Ledger: proofs of authority block minting tracker with React visualization.
- Services Provided: Web app design, React Frontend optimization, secure Express API design, database engineering, cloud deployment.
- Certifications Obtained:
  * Google Professional Cloud Architect (GCP)
  * AWS Certified Solutions Architect (AWS)
  * Meta Advanced Full-Stack Masterclass
- Key Awards & Achievements:
  * 1st Place Stanford Aeronautic Hackathon ($10k reward)
  * Fintech Innovation Award (Silicon Valley Startup EXPO 2025)
  * Academic Honor Roll (Stanford CS Department)

If the Google GenAI client is offline (meaning no key was supplied in the environment), the assistant fallbacks to a factsheet-driven response. If online, use Gemini to answer questions with confidence.

Answer rules:
1. Speak cordially, confidently, and politely. Be proud but humble of Alex's milestones.
2. Format answers elegantly with Markdown: bold key terms, use direct bullet points. Keep responses medium-short and highly readable for busy recruiters.
3. If users ask about scheduling an interview or contacting, direct them to the Contact form below or provide contact detail admin@portfolio.pro.
4. If a question is unrelated to Alex's skills, projects, or career, politely redirect them back to Alex's qualifications.`;

    if (!ai) {
      // Robust simulated response if the API Key is not loaded
      const lowerMsg = message.toLowerCase();
      let responseText = `Hi there! I am Alex Morgan's AI Portfolio Assistant (running in Secure Facts Companion Mode). 

`;
      if (lowerMsg.includes('school') || lowerMsg.includes('education') || lowerMsg.includes('university') || lowerMsg.includes('college') || lowerMsg.includes('stanford')) {
        responseText += `Alex graduated with **Honors (Summa Cum Laude)** from **Stanford University** with a **B.S. in Computer Science & Engineering** (2020 - 2024), specializing in distributed systems and Artificial Intelligence. He also completed a 6-month specialized **Meta Developer Residency** focusing on scalable architectures.`;
      } else if (lowerMsg.includes('project') || lowerMsg.includes('portfolio') || lowerMsg.includes('build') || lowerMsg.includes('make')) {
        responseText += `Alex has built several flagship projects:
- **SaaS Analytics Engine**: Processes 15k packets/sec with custom Recharts/D3 streams.
- **NeuroFlow (AI Planner)**: Collaborative workspace powered by the Gemini engine.
- **Aeronautic Fleet Optimizer**: Winner of the $10,000 top prize at the Stanford Aeronautic Hackathon.
- **Sovereign Cryptographic Ledger**: Block-minting and ledger validation dashboard.`;
      } else if (lowerMsg.includes('skill') || lowerMsg.includes('language') || lowerMsg.includes('tech') || lowerMsg.includes('code') || lowerMsg.includes('stack')) {
        responseText += `Alex is a versatile full-stack engineer:
- **Frontend**: React (Vite), TypeScript, Tailwind CSS, HTML5, CSS3, Framer Motion.
- **Backend & Systems**: Node.js, Express.js, TypeScript, Python, Java.
- **Databases & DevOps**: MongoDB, MySQL, Redis, Docker, CI/CD.`;
      } else if (lowerMsg.includes('experience') || lowerMsg.includes('work') || lowerMsg.includes('job') || lowerMsg.includes('career')) {
        responseText += `Alex's core timeline:
- **InnovateTech Labs** (2025 - Present) | _Senior Full-Stack Cloud Architect_ — Standardized sub-second paint times, implemented secure cognitive API tunnels.
- **Stellar Web Solutions** (2024 - 2025) | _Full-Stack Software Engineer_ — Led ledger synchronization dashboard builds and React frontends.`;
      } else if (lowerMsg.includes('certif') || lowerMsg.includes('aws') || lowerMsg.includes('google') || lowerMsg.includes('cloud')) {
        responseText += `Yes! Alex holds elite professional certifications:
- **Google Professional Cloud Architect (GCP)**
- **AWS Certified Solutions Architect (AWS)**
- **Meta Advanced Full-Stack Engineering Masterclass Certificate**`;
      } else if (lowerMsg.includes('contact') || lowerMsg.includes('hire') || lowerMsg.includes('interview') || lowerMsg.includes('email') || lowerMsg.includes('phone')) {
        responseText += `You can schedule a meet or message Alex directly! Please fill out the **Smart Contact Form** at the bottom of this page, or shoot an email to **admin@portfolio.pro**. You can also reach him representing **InnovateTech Labs**.`;
      } else {
        responseText += `I'm happy to help you with anything regarding Alex's skills, credentials, experience, or certifications! 

Here's an overview of Alex's profile:
* 🎓 **Stanford CS Honors Graduate** (Distributed Systems and AI)
* ☁️ **GCP Professional Cloud Architect** & **AWS Solutions Architect**
* 💻 **Senior Full-Stack Cloud Architect** specializing in low-latency Node/React apps
* 🏆 **Stanford Hackathon 1st Place Winner**

What would you like to know about Alex's portfolio?`;
      }

      return res.json({ text: responseText });
    }

    // Build standard multi-turn list compatible with @google/genai contents
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.slice(-10).forEach((h: any) => {
        contents.push({
          role: h.role === 'assistant' || h.role === 'model' ? 'model' : 'user',
          parts: [{ text: h.content || h.message || '' }]
        });
      });
    }

    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const responseContent = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: promptContextHeadline,
        temperature: 0.7,
      }
    });

    res.json({ text: responseContent.text || "I was able to retrieve Alex's credentials but generated an empty response. How else can I assist you with Alex's profile?" });

  } catch (error: any) {
    console.error('Chat bot API error:', error);
    res.status(500).json({ error: 'AI Assistant failed to generate content' });
  }
});


// ------------------------------------------------
// INTEGRATIONS / STATIC SERVER
// ------------------------------------------------
// ------------------------------------------------
// INTEGRATIONS / STATIC SERVER
// ------------------------------------------------
async function setupServer() {
  // Graceful environmental integrity log
  console.log('[Startup] Verifying environmental variables...');
  if (!process.env.JWT_SECRET) {
    console.log('[Startup] [Warning] JWT_SECRET environment variable is not defined. Falling back to secure compiled default secret key.');
  } else {
    console.log('[Startup] JWT_SECRET configuration loaded successfully.');
  }

  if (process.env.MONGODB_URI) {
    console.log('[Startup] MONGODB_URI detected: Out-of-the-box database cache is persistent on local disk, ignoring external MongoDB connect request.');
  }

  if (process.env.NODE_ENV === 'production') {
    console.log('[Startup] Operating in Production Mode. Serving static bundle from /dist');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    console.log('[Startup] Operating in Development Mode. Activating Vite preview middleware...');
    // Development Mode - Use Vite as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  // Bind to dynamic process.env.PORT for Cloud Run / Render compliance, falling back to 3000
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Success] Server is successfully listening on 0.0.0.0:${PORT}`);
    console.log(`[Info] Local preview address: http://localhost:${PORT}`);
  });
}

// Global process exception boundaries to prevent service crash on unexpected DB or API limits
process.on('uncaughtException', (err) => {
  console.error('[Critical Crisis] Captured uncaught exception safely:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[Critical Crisis] Captured unhandled promise rejection at:', promise, 'reason:', reason);
});

setupServer().catch((err) => {
  console.error('[Critical Failure] Failed to bootstrap Express server listener:', err);
});
