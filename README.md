# Emojinary - Memory Game

A full-stack memory game application built with React, TypeScript, Express.js, and Supabase. Test your memory skills by matching emoji pairs across different difficulty levels!

## 🎮 Features

### Game Features
- **Three Difficulty Levels:**
  - **Easy**: 4x4 grid, 8 lives, 10 seconds to memorize
  - **Medium**: 6x6 grid, 12 lives, 15 seconds to memorize
  - **Hard**: 8x8 grid, 20 lives, 20 seconds to memorize

- **Game Mechanics:**
  - Pause/Resume functionality
  - Restart button during gameplay
  - Real-time score tracking
  - Lives system
  - Timer tracking

### User Features
- **Authentication:**
  - Sign up with email and password
  - Sign in
  - Forgot password functionality
  - Secure session management with Supabase

- **Profile Management:**
  - View game statistics
  - Track total games played
  - Win rate calculation
  - Best score tracking
  - Average score and time

- **Leaderboard:**
  - View top scores by difficulty
  - Real-time rankings
  - Dummy data for demonstration

### UI/UX Features
- Fully responsive design
- Modern, clean interface
- Smooth animations
- Toast notifications (top-right corner, auto-dismiss in 3 seconds)
- Perfect alignment and spacing
- Difficulty-based button colors

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI components
- **React Router** - Routing
- **Supabase** - Authentication & Database
- **TanStack Query** - Data fetching
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MVC Architecture** - Clean code structure
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
memory-game-fullstack/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── ui/            # Shadcn UI components
│   │   │   ├── GameBoard.tsx  # Main game component
│   │   │   └── GameCard.tsx   # Card component
│   │   ├── pages/             # Page components
│   │   │   ├── Index.tsx      # Home/Menu page
│   │   │   ├── Auth.tsx       # Authentication page
│   │   │   ├── Profile.tsx     # User profile page
│   │   │   ├── Leaderboard.tsx # Leaderboard page
│   │   │   └── NotFound.tsx   # 404 page
│   │   ├── hooks/             # Custom React hooks
│   │   │   ├── useGameLogic.ts # Game logic hook
│   │   │   └── use-toast.ts   # Toast notifications
│   │   ├── types/             # TypeScript types
│   │   │   └── game.ts        # Game type definitions
│   │   ├── integrations/      # External integrations
│   │   │   └── supabase/      # Supabase client
│   │   └── lib/               # Utility functions
│   └── public/                # Static assets
│
└── server/                    # Backend Express application
    ├── controllers/           # Request handlers (MVC)
    │   ├── auth.controller.js
    │   ├── leaderboard.controller.js
    │   └── score.controller.js
    ├── services/             # Business logic (MVC)
    │   ├── auth.service.js
    │   ├── leaderboard.service.js
    │   └── score.service.js
    ├── repositories/         # Data access layer (MVC)
    │   ├── auth.repository.js
    │   ├── leaderboard.repository.js
    │   └── score.repository.js
    ├── routes/              # API routes
    │   ├── auth.routes.js
    │   ├── leaderboard.routes.js
    │   └── score.routes.js
    ├── app.js               # Express app configuration
    └── server.js            # Server entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account (for authentication)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd memory-game-fullstack
```

2. **Install Frontend Dependencies**
```bash
cd client
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../server
npm install
```

4. **Set up Environment Variables**

Create a `.env` file in the `client` directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

5. **Start the Development Servers**

**Frontend (Terminal 1):**
```bash
cd client
npm run dev
```

**Backend (Terminal 2):**
```bash
cd server
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173` (or the port Vite assigns)
- Backend: `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Sign up a new user
  - Body: `{ email, password, username (optional) }`
- `POST /api/auth/signin` - Sign in a user
  - Body: `{ email, password }`
- `POST /api/auth/forgot-password` - Request password reset
  - Body: `{ email }`
  - Returns: `{ message, resetToken }`
- `POST /api/auth/reset-password` - Reset password with token
  - Body: `{ token, newPassword }`
- `GET /api/auth/user/:userId` - Get user by ID

### Leaderboard
- `GET /api/leaderboard` - Get top scores
  - Query params: `difficulty` (optional), `limit` (optional, default: 10)

### Scores
- `POST /api/score` - Submit a new score
  - Body: `{ userId, score, difficulty, livesRemaining, timeTaken }`
- `GET /api/score/user/:userId` - Get all scores for a user

### Health Check
- `GET /api/health` - Server health check

## 🎯 Game Rules

1. **Memorize Phase**: Cards are revealed for a set time based on difficulty
2. **Match Phase**: Click cards to flip them and find matching pairs
3. **Lives**: You lose a life for each incorrect match
4. **Win Condition**: Match all pairs before running out of lives
5. **Score Calculation**: Based on time taken, lives remaining, and difficulty multiplier

## 🔐 Authentication

The application uses Supabase for authentication:
- Email/password sign up
- Email/password sign in
- Password reset via email
- Secure session management

## 🎨 UI Features

- **Responsive Design**: Works on mobile, tablet, and desktop
- **Color-coded Difficulties**: 
  - Easy: Green buttons
  - Medium: Yellow buttons
  - Hard: Red buttons
- **Notifications**: Toast notifications appear in top-right corner
- **Smooth Animations**: Card flips and transitions

## 🏗️ Architecture

### MVC Pattern (Backend)
- **Models**: Data structures (handled by repositories)
- **Views**: API responses (JSON)
- **Controllers**: Handle HTTP requests and responses
- **Services**: Business logic layer
- **Repositories**: Data access layer

### Frontend Architecture
- **Component-based**: Reusable React components
- **Custom Hooks**: Game logic and utilities
- **Type Safety**: Full TypeScript implementation
- **State Management**: React hooks and context

## 📝 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## 🔧 Configuration

### Vite Configuration
Path aliases are configured for clean imports:
- `@/` maps to `src/`

### Tailwind Configuration
Custom theme variables defined in `index.css` for consistent styling.

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the port in `server.js` or kill the process using the port

2. **Supabase connection errors**
   - Verify environment variables are set correctly
   - Check Supabase project settings

3. **Build errors**
   - Clear `node_modules` and reinstall dependencies
   - Check Node.js version compatibility

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

Created with ❤️ for memory game enthusiasts.

---

**Enjoy playing Emojinary! 🎮**

