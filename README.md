# Next.js 15 Enterprise Template

A production-ready Next.js 15 template with authentication, state management, and best practices.

## 🚀 Features

### Authentication (NextAuth v5)

- ✅ Credentials & Google OAuth
- ✅ JWT-based sessions
- ✅ Protected routes with middleware
- ✅ Server & client auth utilities
- ✅ Backend API integration
- ✅ Type-safe implementation

### State Management (Zustand)

- ✅ SSR-safe vanilla store pattern
- ✅ Client-only direct hook pattern
- ✅ Persist middleware (localStorage/sessionStorage)
- ✅ Immer middleware (mutable updates)
- ✅ DevTools integration
- ✅ Full TypeScript support

### UI Components (Shadcn/ui)

- ✅ 40+ pre-built components
- ✅ Tailwind CSS v4
- ✅ Dark mode ready
- ✅ Accessible (Radix UI)
- ✅ Customizable themes

### Developer Experience

- ✅ TypeScript strict mode
- ✅ ESLint + Prettier
- ✅ Comprehensive documentation
- ✅ Example components
- ✅ Live demo pages

## 📦 Tech Stack

- **Framework:** Next.js 15.5.4 (App Router)
- **Language:** TypeScript 5.x
- **Auth:** NextAuth v5.0.0-beta.29
- **State:** Zustand 5.x + Immer
- **UI:** Shadcn/ui + Radix UI
- **Styling:** Tailwind CSS v4
- **Forms:** React Hook Form + Zod
- **HTTP:** Axios

## 🏃 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and configure:

- `AUTH_SECRET` - Generate with: `openssl rand -base64 32`
- `GOOGLE_CLIENT_ID` - From Google Cloud Console
- `GOOGLE_CLIENT_SECRET` - From Google Cloud Console
- `NEXT_PUBLIC_API_URL` - Your backend API URL

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Try Demo Pages

- **Home:** [http://localhost:3000](http://localhost:3000)
- **Authentication:** [http://localhost:3000/login](http://localhost:3000/login)
- **Dashboard:** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
- **Zustand Demo:** [http://localhost:3000/zustand-demo](http://localhost:3000/zustand-demo)

## 📚 Documentation

### Authentication

- **[AUTH_README.md](./AUTH_README.md)** - Complete authentication guide (400+ lines)
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Step-by-step setup instructions
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Quick reference for auth patterns
- **[ARCHITECTURE_DIAGRAMS.md](./ARCHITECTURE_DIAGRAMS.md)** - Visual flow diagrams

### State Management (Zustand)

- **[ZUSTAND_INDEX.md](./ZUSTAND_INDEX.md)** - 📖 **START HERE** - Documentation navigation
- **[ZUSTAND_QUICKSTART.md](./ZUSTAND_QUICKSTART.md)** - ⚡ 5-minute quick start guide
- **[ZUSTAND_GUIDE.md](./ZUSTAND_GUIDE.md)** - 📚 Complete reference guide (600+ lines)
- **[ZUSTAND_SUMMARY.md](./ZUSTAND_SUMMARY.md)** - 📋 Implementation overview (500+ lines)
- **[ZUSTAND_COMPLETE.md](./ZUSTAND_COMPLETE.md)** - ✅ Completion report (400+ lines)
- **[ZUSTAND_DIAGRAMS.md](./ZUSTAND_DIAGRAMS.md)** - 📊 Visual Mermaid diagrams (12 diagrams)
- **[ZUSTAND_VERIFICATION.md](./ZUSTAND_VERIFICATION.md)** - ✅ Code verification report

### General

- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Overall implementation details
- **[CHECKLIST.md](./CHECKLIST.md)** - Setup and testing checklist
- **[VERIFICATION_REPORT.md](./VERIFICATION_REPORT.md)** - Code verification report

## 🗂️ Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── api/                     # API routes
│   │   ├── auth/                # NextAuth endpoints
│   │   └── register/            # Registration endpoint
│   ├── dashboard/               # Protected dashboard
│   ├── login/                   # Login page
│   ├── signup/                  # Signup page
│   ├── zustand-demo/            # Zustand demo page
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/
│   ├── ui/                      # Shadcn/ui components (40+)
│   ├── examples/                # Zustand example components
│   └── providers/               # React providers
├── lib/
│   └── auth/                    # Authentication utilities
│       ├── actions.ts           # Server actions
│       ├── api-client.ts        # HTTP client
│       ├── auth.config.ts       # Auth config
│       ├── auth.ts              # NextAuth setup
│       ├── auth.d.ts            # Type definitions
│       └── utils.ts             # Auth utilities
├── stores/                       # Zustand stores
│   ├── auth-store.ts            # Auth state (vanilla)
│   ├── counter-store.ts         # Counter (vanilla)
│   ├── ui-store.ts              # UI state (direct)
│   ├── todos-store.ts           # Todos (direct)
│   └── index.ts                 # Store exports
├── providers/                    # Store providers
│   ├── auth-store-provider.tsx
│   ├── counter-store-provider.tsx
│   ├── store-providers.ts
│   └── index.ts
└── hooks/                        # Custom hooks
    └── use-store.ts             # SSR-safe hooks
```

## 🎨 Usage Examples

### Authentication

```tsx
// Server Component
import { requireAuth, getCurrentUser } from "@/lib/auth/utils";

export default async function ProtectedPage() {
  await requireAuth(); // Redirects if not authenticated
  const user = await getCurrentUser();
  return <div>Welcome {user?.name}</div>;
}

// Client Component
("use client");
import { useSession } from "next-auth/react";

export function UserProfile() {
  const { data: session } = useSession();
  return <div>{session?.user?.name}</div>;
}
```

### State Management (Zustand)

```tsx
// Client-Only Store (Simple)
import { useUIStore } from "@/stores";

export function ThemeToggle() {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);
  return <button onClick={() => setTheme("dark")}>{theme}</button>;
}

// SSR-Safe Store (Provider Pattern)
import { useAuthStore } from "@/providers";

export function UserWidget() {
  const user = useAuthStore((state) => state.user);
  return <div>{user?.name}</div>;
}
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server (localhost:3000)

# Build
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

## 🛠️ Customization

### Add New Auth Provider

Edit `src/lib/auth/auth.ts`:

```typescript
import GitHub from "next-auth/providers/github";

export const { auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      /* ... */
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
});
```

### Create New Store

```typescript
// src/stores/my-store.ts
import { create } from "zustand";

interface MyStore {
  data: string;
  setData: (data: string) => void;
}

export const useMyStore = create<MyStore>()((set) => ({
  data: "",
  setData: (data) => set({ data }),
}));
```

### Add New UI Component

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Type checking
npm run type-check
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this template for any project!

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [NextAuth.js](https://next-auth.js.org/) - Authentication for Next.js
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Radix UI](https://www.radix-ui.com/) - Unstyled accessible components

---

**Built with ❤️ by GitHub Copilot AI**  
**Version:** Next.js 15.5.4 + NextAuth v5 + Zustand 5.x  
**Last Updated:** 2025-10-04
