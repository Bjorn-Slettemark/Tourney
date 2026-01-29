# Tournament Bracket System

A web-based tournament management system for local LAN events. Handles player registration, bracket generation, match scheduling, live displays, and admin management for multiple simultaneous tournaments.

## Features

- **Tournament Formats**: Single elimination, double elimination, round-robin, Swiss system
- **Team Support**: Solo (1v1), 2v2, 3v3, 5v5 (configurable)
- **Real-time Display**: Big screen display with live bracket updates
- **Admin Controls**: Full manual override for brackets, matchups, teams
- **Player Schedule**: Personal match schedule lookup by nickname
- **Station Management**: Assign matches to gaming stations

## Tech Stack

- **Frontend/Backend**: SvelteKit with Node adapter
- **Database**: SQLite with better-sqlite3
- **Styling**: Tailwind CSS
- **Real-time**: Server-Sent Events (SSE)

## Quick Start

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd tournament_brackets

# Install dependencies
npm install

# Initialize and seed the database
npm run db:seed
```

### Development

```bash
# Start development server
npm run dev

# Access the application
# Main site: http://localhost:3000
# Admin panel: http://localhost:3000/admin
# Display screen: http://localhost:3000/display
```

### Production

```bash
# Build for production
npm run build

# Start the server
node build

# Or with explicit host/port for LAN access
HOST=0.0.0.0 PORT=3000 node build
```

## Default Admin Account

- **Username**: admin
- **Password**: admin123

⚠️ Change this password in production by modifying `src/lib/server/db/seed.ts` before running `npm run db:seed`.

## Project Structure

```
tournament_brackets/
├── src/
│   ├── lib/
│   │   ├── components/     # Svelte components
│   │   ├── server/         # Server-side code
│   │   │   ├── db/         # Database schema and connection
│   │   │   ├── brackets/   # Bracket generation logic
│   │   │   └── auth.ts     # Authentication
│   │   ├── stores/         # Svelte stores
│   │   └── utils/          # Utility functions
│   └── routes/             # SvelteKit routes
│       ├── api/            # API endpoints
│       ├── admin/          # Admin pages
│       ├── tournaments/    # Tournament pages
│       ├── signup/         # Player registration
│       ├── schedule/       # Player schedule lookup
│       └── display/        # Big screen display
├── data/
│   └── tournament.db       # SQLite database
└── static/                 # Static assets
```

## Pages

### Public

- `/` - Home page with tournament overview
- `/tournaments` - List of all tournaments
- `/tournaments/[id]` - Tournament bracket view
- `/signup` - Player registration
- `/schedule` - Personal schedule lookup
- `/display` - Full-screen display for big screen

### Admin (requires login)

- `/admin` - Dashboard
- `/admin/tournaments` - Tournament management
- `/admin/tournaments/new` - Create tournament
- `/admin/tournaments/[id]` - Edit tournament
- `/admin/tournaments/[id]/bracket` - Bracket management & scoring
- `/admin/tournaments/[id]/players` - Player management
- `/admin/players` - All players list
- `/admin/stations` - Station management

## API Endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tournaments` | List all tournaments |
| GET | `/api/tournaments/[id]` | Get tournament details |
| GET | `/api/tournaments/[id]/matches` | Get all matches |
| POST | `/api/players` | Register new player |
| POST | `/api/tournaments/[id]/signup` | Sign up for tournament |
| GET | `/api/schedule/[nickname]` | Get player's schedule |
| GET | `/api/events` | SSE stream for live updates |

### Admin (authenticated)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| POST | `/api/admin/logout` | Admin logout |
| POST | `/api/tournaments` | Create tournament |
| PUT | `/api/tournaments/[id]` | Update tournament |
| DELETE | `/api/tournaments/[id]` | Delete tournament |
| POST | `/api/admin/tournaments/[id]/generate-bracket` | Generate bracket |
| POST | `/api/admin/tournaments/[id]/form-teams` | Auto-form teams |
| PUT | `/api/admin/matches/[id]` | Update match |
| POST | `/api/admin/matches/[id]` | Complete match |

## LAN Setup

1. **Server**: Run the application on a machine with a static IP (e.g., 192.168.1.100)
2. **Players**: Access `http://192.168.1.100:3000` from phones/laptops
3. **Admins**: Access `http://192.168.1.100:3000/admin`
4. **Display**: Open `http://192.168.1.100:3000/display` in fullscreen (F11) on the big screen

## Database Backup

The SQLite database is a single file at `data/tournament.db`. To backup:

```bash
# Windows
copy data\tournament.db data\backup\tournament_backup.db

# Linux/Mac
cp data/tournament.db data/backup/tournament_backup.db
```

## License

MIT
