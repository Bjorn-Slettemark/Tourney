# Tournament Bracket System - Design Proposal

## Project Overview

A web-based tournament management system for local LAN events at a folkehøgskole. The system handles player registration, bracket generation, match scheduling, live displays, and admin management for multiple simultaneous tournaments.

**Environment**: Trusted local LAN with ~30 participants, 2-3 admins coordinating in the same room, large display screen for spectators.

---

## Table of Contents

1. [Requirements Summary](#requirements-summary)
2. [Technology Stack](#technology-stack)
3. [System Architecture](#system-architecture)
4. [Database Design](#database-design)
5. [User Roles & Access](#user-roles--access)
6. [Core Features](#core-features)
7. [Page Structure](#page-structure)
8. [Tournament Formats](#tournament-formats)
9. [Team Formation System](#team-formation-system)
10. [Real-time Display System](#real-time-display-system)
11. [API Endpoints](#api-endpoints)
12. [UI/UX Design Guidelines](#uiux-design-guidelines)
13. [Development Phases](#development-phases)
14. [File Structure](#file-structure)
15. [Deployment](#deployment)

---

## Requirements Summary

### Functional Requirements

| Requirement | Details |
|-------------|---------|
| **Tournament Types** | Single elimination, double elimination, round-robin, Swiss system |
| **Match Formats** | Best-of-1, Best-of-3, Best-of-5, etc. |
| **Games Supported** | Mario Kart, CS2, Smash Bros, FIFA, Chess (expandable) |
| **Team Modes** | Solo, 2v2, 3v3, 5v5 (configurable per tournament) |
| **Player Capacity** | 10-15 players per tournament |
| **Concurrent Tournaments** | 2-3 simultaneously |
| **Seeding** | Manual seeding support |
| **Team Assignment** | System-assigned or admin-controlled teams |
| **Stations** | Match assignment to specific gaming stations |
| **Scheduling** | Automatic + manual bracket advancement |
| **Admin Control** | Full manual override for brackets, matchups, teams |

### Non-Functional Requirements

| Requirement | Details |
|-------------|---------|
| **Network** | Local network only (trusted LAN) |
| **Language** | English |
| **Display** | Single large screen showing all live tournaments |
| **Real-time** | Auto-refresh for live bracket updates |
| **Database** | SQLite (simple, file-based) |
| **Security** | Basic admin auth (low-risk trusted environment) |

---

## Technology Stack

### Recommended: SvelteKit + SQLite

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | SvelteKit | Simple syntax, excellent reactivity, fast rendering, built-in routing |
| **Backend** | SvelteKit API routes | Full-stack in one framework, no separate server needed |
| **Database** | SQLite + better-sqlite3 | File-based, zero config, perfect for local deployment |
| **Styling** | Tailwind CSS | Rapid UI development, utility-first, responsive |
| **Real-time** | Server-Sent Events (SSE) | Simple one-way updates for display screen |
| **Auth** | Custom session-based | Simple admin auth with cookies |

### Why SvelteKit over React?

1. **Simpler codebase** - Less boilerplate, easier to maintain for a one-shot project
2. **Built-in SSR** - Better for display screens that need fast initial load
3. **Full-stack** - API routes built-in, no need for separate Express server
4. **Reactive by default** - Perfect for live tournament updates
5. **Smaller bundle** - Faster load times on local network

### Alternative: React + Express

If the team prefers React:
- Frontend: React + Vite + React Router
- Backend: Express.js
- State: Zustand or React Query
- This adds complexity but may be preferred if team has React experience

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        LOCAL NETWORK                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐    │
│  │   Players    │     │    Admins    │     │   Display    │    │
│  │   (Phones/   │     │  (Laptops)   │     │   (Big TV)   │    │
│  │   Laptops)   │     │              │     │              │    │
│  └──────┬───────┘     └──────┬───────┘     └──────┬───────┘    │
│         │                    │                    │             │
│         └────────────────────┼────────────────────┘             │
│                              │                                  │
│                              ▼                                  │
│                    ┌──────────────────┐                         │
│                    │   SvelteKit      │                         │
│                    │   Server         │                         │
│                    │   (Node.js)      │                         │
│                    └────────┬─────────┘                         │
│                             │                                   │
│                             ▼                                   │
│                    ┌──────────────────┐                         │
│                    │     SQLite       │                         │
│                    │   Database       │                         │
│                    │  (tournament.db) │                         │
│                    └──────────────────┘                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
Player Signup → Database → Bracket Generator → Match Scheduler
                                    ↓
Admin Panel ←→ Match Results → Bracket Update → SSE Push → Display Screen
                                    ↓
                            Player Schedule Page
```

---

## Database Design

### Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     admins      │       │   tournaments   │       │     games       │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │       │ id (PK)         │
│ username        │       │ name            │       │ name            │
│ password_hash   │       │ game_id (FK)    │◄──────│ icon            │
│ created_at      │       │ format          │       │ default_team_   │
└─────────────────┘       │ status          │       │   size          │
                          │ best_of         │       │ supports_teams  │
                          │ station_id (FK) │       └─────────────────┘
                          │ scheduled_time  │
                          │ created_at      │
                          └────────┬────────┘
                                   │
          ┌────────────────────────┼────────────────────────┐
          │                        │                        │
          ▼                        ▼                        ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    players      │       │  tournament_    │       │    matches      │
├─────────────────┤       │    players      │       ├─────────────────┤
│ id (PK)         │       ├─────────────────┤       │ id (PK)         │
│ name            │       │ id (PK)         │       │ tournament_id   │
│ nickname        │       │ tournament_id   │       │ round           │
│ created_at      │       │ player_id (FK)  │       │ match_number    │
└────────┬────────┘       │ team_id (FK)    │       │ team1_id (FK)   │
         │                │ seed            │       │ team2_id (FK)   │
         │                │ checked_in      │       │ winner_id (FK)  │
         │                └─────────────────┘       │ score_team1     │
         │                                          │ score_team2     │
         │                        ▲                 │ station_id (FK) │
         │                        │                 │ scheduled_time  │
         └────────────────────────┘                 │ status          │
                                                    │ next_match_id   │
                                                    └─────────────────┘
                                                            │
                                                            ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    stations     │       │     teams       │       │  match_games    │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │       │ id (PK)         │
│ name            │       │ tournament_id   │       │ match_id (FK)   │
│ location        │       │ name            │       │ game_number     │
│ game_types JSON │       │ seed            │       │ winner_id (FK)  │
│ is_available    │       └─────────────────┘       │ score_team1     │
└─────────────────┘               │                 │ score_team2     │
                                  │                 └─────────────────┘
                                  ▼
                          ┌─────────────────┐       ┌─────────────────┐
                          │  team_members   │       │   admin_log     │
                          ├─────────────────┤       ├─────────────────┤
                          │ id (PK)         │       │ id (PK)         │
                          │ team_id (FK)    │       │ admin_id (FK)   │
                          │ player_id (FK)  │       │ action          │
                          └─────────────────┘       │ entity_type     │
                                                    │ entity_id       │
                                                    │ old_value JSON  │
                                                    │ new_value JSON  │
                                                    │ created_at      │
                                                    └─────────────────┘
```

### Table Definitions

#### `admins`
```sql
CREATE TABLE admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### `games`
```sql
CREATE TABLE games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon TEXT,
    default_team_size INTEGER DEFAULT 1,
    supports_teams BOOLEAN DEFAULT FALSE,
    description TEXT
);

-- Seed data
INSERT INTO games (name, slug, default_team_size, supports_teams) VALUES
    ('Mario Kart', 'mario-kart', 1, FALSE),
    ('Counter-Strike 2', 'cs2', 5, TRUE),
    ('Super Smash Bros', 'smash-bros', 1, FALSE),
    ('FIFA', 'fifa', 1, TRUE),
    ('Chess', 'chess', 1, FALSE);
```

#### `tournaments`
```sql
CREATE TABLE tournaments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    game_id INTEGER REFERENCES games(id),
    format TEXT NOT NULL, -- 'single_elim', 'double_elim', 'round_robin', 'swiss'
    status TEXT DEFAULT 'registration', -- 'registration', 'in_progress', 'completed', 'cancelled'
    team_size INTEGER DEFAULT 1,
    best_of INTEGER DEFAULT 1,
    max_players INTEGER,
    description TEXT,
    rules TEXT,
    scheduled_start DATETIME,
    actual_start DATETIME,
    completed_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### `players`
```sql
CREATE TABLE players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    nickname TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(name, nickname)
);
```

#### `tournament_players`
```sql
CREATE TABLE tournament_players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tournament_id INTEGER REFERENCES tournaments(id) ON DELETE CASCADE,
    player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
    team_id INTEGER REFERENCES teams(id) ON DELETE SET NULL,
    seed INTEGER,
    registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tournament_id, player_id)
);
```

#### `teams`
```sql
CREATE TABLE teams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tournament_id INTEGER REFERENCES tournaments(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    seed INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### `team_members`
```sql
CREATE TABLE team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    team_id INTEGER REFERENCES teams(id) ON DELETE CASCADE,
    player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
    UNIQUE(team_id, player_id)
);
```

#### `stations`
```sql
CREATE TABLE stations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT,
    game_types TEXT, -- JSON array of compatible game slugs, e.g. '["cs2", "fifa"]'
    is_available BOOLEAN DEFAULT TRUE
);

-- Example stations
INSERT INTO stations (name, location, game_types) VALUES
    ('PC-1', 'Computer Lab', '["cs2", "fifa"]'),
    ('PC-2', 'Computer Lab', '["cs2", "fifa"]'),
    ('Switch-1', 'Main Hall', '["mario-kart", "smash-bros"]'),
    ('Switch-2', 'Main Hall', '["mario-kart", "smash-bros"]'),
    ('Chess Table 1', 'Cafeteria', '["chess"]');
```

#### `matches`
```sql
CREATE TABLE matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tournament_id INTEGER REFERENCES tournaments(id) ON DELETE CASCADE,
    round INTEGER NOT NULL,
    match_number INTEGER NOT NULL,
    bracket_type TEXT DEFAULT 'winners', -- 'winners', 'losers', 'grand_final'
    team1_id INTEGER REFERENCES teams(id),
    team2_id INTEGER REFERENCES teams(id),
    winner_id INTEGER REFERENCES teams(id),
    score_team1 INTEGER DEFAULT 0,
    score_team2 INTEGER DEFAULT 0,
    result_type TEXT DEFAULT 'pending', -- 'pending', 'normal', 'bye', 'forfeit', 'dq'
    station_id INTEGER REFERENCES stations(id),
    scheduled_time DATETIME,
    status TEXT DEFAULT 'pending', -- 'pending', 'ready', 'in_progress', 'completed'
    next_match_id INTEGER REFERENCES matches(id),
    loser_next_match_id INTEGER REFERENCES matches(id), -- For double elim
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### `admin_log`
Tracks admin actions for accountability (who changed what score?).
```sql
CREATE TABLE admin_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    admin_id INTEGER REFERENCES admins(id),
    action TEXT NOT NULL, -- 'update_score', 'add_player', 'remove_player', 'create_tournament', etc.
    entity_type TEXT, -- 'match', 'tournament', 'player', 'team'
    entity_id INTEGER,
    old_value TEXT, -- JSON of previous state
    new_value TEXT, -- JSON of new state
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### `match_games`
```sql
CREATE TABLE match_games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,
    game_number INTEGER NOT NULL,
    winner_id INTEGER REFERENCES teams(id),
    score_team1 INTEGER,
    score_team2 INTEGER,
    completed_at DATETIME,
    UNIQUE(match_id, game_number)
);
```

---

## User Roles & Access

### Public (No Login)
- View tournament list and status
- View live brackets
- Sign up for tournaments
- View personal schedule (by entering nickname)

### Admin (Login Required)
- All public access
- Create/edit/delete tournaments
- Manage player registrations
- Form teams (auto or manual)
- Generate brackets
- Update match scores
- Assign stations
- Manage scheduling
- Add/remove players mid-tournament

### Authentication Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Login Page │────▶│  Validate   │────▶│  Set Cookie │
│             │     │  Credentials│     │  Session    │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                           ▼ (invalid)
                    ┌─────────────┐
                    │ Show Error  │
                    └─────────────┘
```

---

## Core Features

### 1. Tournament Management

#### Create Tournament
- Select game
- Choose format (single/double elim, round robin, swiss)
- Set team size (1 for solo, 2+ for teams)
- Configure best-of for matches
- Set player limit
- Add description and rules
- Schedule start time (optional)

#### Admin Manual Controls

Admins have **full override power** for any bracket:

| Control | Description |
|---------|-------------|
| **Edit Matchups** | Change who plays who in any match |
| **Reassign Teams** | Move players between teams |
| **Set Seeds** | Manually set seeding order |
| **Skip Matches** | Mark as bye, forfeit, or DQ |
| **Adjust Scores** | Fix incorrect score entries |
| **Add/Remove Players** | Mid-tournament roster changes |
| **Custom Brackets** | Create non-standard bracket layouts |

This approach means complex scenarios (like CS2 2v2 → 5v5) are handled by creating separate tournaments with manual team assignment, rather than automated multi-phase logic.

### 2. Player Registration

#### Sign-up Flow
```
┌──────────────────────────────────────────────────────────┐
│                    Tournament Sign-up                     │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Full Name: [_________________________]                  │
│                                                          │
│  Nickname:  [_________________________]                  │
│  (This will be shown on brackets)                        │
│                                                          │
│  Select Tournament(s):                                   │
│  ┌────────────────────────────────────────────────────┐ │
│  │ ☑ Mario Kart Championship    [12/16 players]       │ │
│  │ ☑ CS2 2v2→5v5 Tournament     [8/15 players]        │ │
│  │ ☐ Smash Bros Ultimate        [FULL]                │ │
│  │ ☑ Chess Swiss                [5/12 players]        │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│              [ Register for Selected ]                   │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### 3. Bracket Generation

#### Single Elimination
```
Round 1          Quarter         Semi          Final
   │                │              │              │
[P1]─┐              │              │              │
     ├─[W1]─┐       │              │              │
[P2]─┘      │       │              │              │
            ├─[W5]─┐│              │              │
[P3]─┐      │      ││              │              │
     ├─[W2]─┘      │├─[W7]─┐       │              │
[P4]─┘             ││      │       │              │
                   ││      ├─[W9]──┼──[CHAMPION]  │
[P5]─┐             ││      │       │              │
     ├─[W3]─┐      │├─[W8]─┘       │              │
[P6]─┘      │      ││              │              │
            ├─[W6]─┘│              │              │
[P7]─┐      │       │              │              │
     ├─[W4]─┘       │              │              │
[P8]─┘              │              │              │
```

#### Double Elimination
Includes winners bracket + losers bracket + grand final

#### Round Robin
Each player/team plays every other player/team once

#### Swiss System
Players with similar scores are paired each round

### 4. Team Formation

#### Auto-Assignment Algorithm
```python
def form_teams(players, team_size, seeds=None):
    """
    Distribute players across teams, optionally using seeds
    to ensure balanced teams.
    """
    if seeds:
        # Sort by seed, then snake-draft into teams
        sorted_players = sort_by_seed(players, seeds)
        teams = snake_draft(sorted_players, team_size)
    else:
        # Random assignment
        shuffle(players)
        teams = chunk(players, team_size)
    
    return teams
```

#### Snake Draft Example (8 players, 2v2)
```
Seeds: [1, 2, 3, 4, 5, 6, 7, 8]

Team A: Player 1, Player 4, Player 5, Player 8
Team B: Player 2, Player 3, Player 6, Player 7

(Ensures balanced skill distribution)
```

### 5. Match Scheduling

#### Auto-Scheduling
- Assign matches to available stations
- Estimate match duration based on game type
- Queue matches when stations are occupied
- Prioritize matches blocking bracket progression

#### Manual Override
- Admin can drag-drop matches to stations
- Admin can set specific times
- Admin can force-start or delay matches

### 6. Score Entry

#### Match Score Interface (Admin)
```
┌─────────────────────────────────────────────────────────┐
│  Match #7 - Smash Bros Semi-Final (Best of 5)          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   "ProGamer"          vs          "ChampionX"           │
│                                                         │
│   Game 1:    [ 1 ] ─────────────── [ 0 ]               │
│   Game 2:    [ 0 ] ─────────────── [ 1 ]               │
│   Game 3:    [ 1 ] ─────────────── [ 0 ]               │
│   Game 4:    [ _ ] ─────────────── [ _ ]               │
│   Game 5:    [ _ ] ─────────────── [ _ ]               │
│                                                         │
│   Series:      2          -          1                  │
│                                                         │
│   Result Type: [Normal ▼]                              │
│   Options: Normal | Forfeit | DQ | Bye                 │
│                                                         │
│   [ Save Progress ]    [ Complete Match ]               │
│                                                         │
│   Station: PC-3    Time: 14:30                         │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Result Types
| Type | When to Use |
|------|-------------|
| **Normal** | Match played normally |
| **Bye** | Player advances with no opponent (odd brackets) |
| **Forfeit** | Opponent didn't show up or conceded |
| **DQ** | Player disqualified (rule violation) |

---

## Page Structure

### Public Pages

| Route | Description |
|-------|-------------|
| `/` | Home - Overview of all tournaments |
| `/tournaments` | List of all tournaments with status |
| `/tournaments/[id]` | Tournament details + bracket |
| `/signup` | Player registration form |
| `/schedule` | Personal schedule lookup (by nickname) |
| `/display` | Full-screen display mode for big screen |

### Admin Pages

| Route | Description |
|-------|-------------|
| `/admin/login` | Admin login |
| `/admin` | Dashboard - quick overview |
| `/admin/tournaments` | Tournament management |
| `/admin/tournaments/[id]` | Edit specific tournament |
| `/admin/tournaments/[id]/bracket` | Bracket management + scoring |
| `/admin/tournaments/[id]/players` | Player/team management |
| `/admin/players` | Global player list |
| `/admin/stations` | Station management |
| `/admin/settings` | System settings |

### Page Wireframes

#### Home Page (`/`)
```
┌─────────────────────────────────────────────────────────────────┐
│  🎮 FOLKEHØGSKOLE LAN TOURNAMENT                    [Sign Up]   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────── LIVE NOW ───────────────────┐            │
│  │                                                 │            │
│  │  🔴 Mario Kart Championship                     │            │
│  │     Semi-Finals • 4 players remaining           │            │
│  │     [View Bracket →]                            │            │
│  │                                                 │            │
│  │  🔴 CS2 2v2 Tournament                          │            │
│  │     Round 2 • Match 3 in progress               │            │
│  │     [View Bracket →]                            │            │
│  │                                                 │            │
│  └─────────────────────────────────────────────────┘            │
│                                                                 │
│  ┌─────────────────── UPCOMING ───────────────────┐            │
│  │                                                 │            │
│  │  ⏰ Smash Bros Ultimate - Starts 15:00          │            │
│  │     Registration open • 8/16 players            │            │
│  │     [Sign Up →]                                 │            │
│  │                                                 │            │
│  │  ⏰ Chess Swiss - Starts 16:30                  │            │
│  │     Registration open • 4/12 players            │            │
│  │     [Sign Up →]                                 │            │
│  │                                                 │            │
│  └─────────────────────────────────────────────────┘            │
│                                                                 │
│  ┌─────────────────── COMPLETED ──────────────────┐            │
│  │                                                 │            │
│  │  🏆 FIFA 1v1 - Winner: "GoalMachine"            │            │
│  │     [View Results →]                            │            │
│  │                                                 │            │
│  └─────────────────────────────────────────────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### Display Page (`/display`)
Optimized for big screen, auto-refreshes every 5 seconds:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     🎮 TOURNAMENT OVERVIEW                                  │
├───────────────────────────────┬─────────────────────────────────────────────┤
│                               │                                             │
│  MARIO KART CHAMPIONSHIP      │  CS2 2v2 TOURNAMENT                         │
│  ════════════════════════     │  ════════════════════                       │
│                               │                                             │
│        ┌───────┐              │      ┌───────┐                              │
│  R1    │Player1│─┐            │  R1  │Team A │─┐                            │
│        └───────┘ │ ┌───────┐  │      └───────┘ │ ┌───────┐                  │
│        ┌───────┐ ├─│Player1│  │      ┌───────┐ ├─│Team A │                  │
│        │Player2│─┘ └───────┘  │      │Team B │─┘ └───────┘                  │
│        └───────┘      │       │      └───────┘       │                      │
│                       │       │                      │                      │
│        ┌───────┐      │       │      ┌───────┐      │  ┌───────┐           │
│        │Player3│─┐    │       │      │Team C │─┐   ├──│  ???  │           │
│        └───────┘ │ ┌───────┐  │      └───────┘ │ ┌───────┐                  │
│        ┌───────┐ ├─│  ???  │──┘      ┌───────┐ ├─│Team C │──┘               │
│        │Player4│─┘ └───────┘         │Team D │─┘ └───────┘                  │
│        └───────┘                     └───────┘                              │
│                               │                                             │
│  🔴 LIVE: Player1 vs Player3  │  🔴 LIVE: Team A vs Team C                  │
│     Station: Switch-1         │     Station: PC-2                           │
│                               │                                             │
├───────────────────────────────┴─────────────────────────────────────────────┤
│  NEXT UP: Smash Bros @ 15:00 (8 players) │ Chess @ 16:30 (4 players)        │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Player Schedule Page (`/schedule`)
```
┌─────────────────────────────────────────────────────────────────┐
│  📅 MY SCHEDULE                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Enter your nickname: [ProGamer123______] [Search]              │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Hello, ProGamer123!                                            │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ 🔴 NOW - Mario Kart Championship                          │ │
│  │    Match: Semi-Final vs "SpeedDemon"                      │ │
│  │    Station: SWITCH-1 (Main Hall, Left Side)               │ │
│  │    ⚠️ Please head to your station now!                    │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ ⏰ ~15:30 - CS2 Tournament                                 │ │
│  │    Team: "Alpha Squad" (with: Player2, Player5)           │ │
│  │    Match: Round 2 vs "Beta Team"                          │ │
│  │    Station: PC-3 (Computer Lab)                           │ │
│  │    Waiting for: Match 4 to complete                       │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ ⏰ 16:30 - Chess Swiss Tournament                         │ │
│  │    Round 1 opponent: TBD (after pairings)                 │ │
│  │    Station: Chess Tables (Cafeteria)                      │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Tournament Formats

### Single Elimination

```javascript
function generateSingleElimBracket(teams) {
    const rounds = Math.ceil(Math.log2(teams.length));
    const bracketSize = Math.pow(2, rounds);
    
    // Add byes if needed
    const byes = bracketSize - teams.length;
    
    // Seed teams (1 vs last, 2 vs second-last, etc.)
    const seededMatchups = createSeededMatchups(teams, byes);
    
    // Generate all rounds
    const matches = [];
    let matchNumber = 1;
    
    for (let round = 1; round <= rounds; round++) {
        const matchesInRound = bracketSize / Math.pow(2, round);
        for (let i = 0; i < matchesInRound; i++) {
            matches.push({
                round,
                matchNumber: matchNumber++,
                // Teams filled in for round 1, null for later rounds
            });
        }
    }
    
    return matches;
}
```

### Double Elimination

Winners bracket + Losers bracket + Grand Final

- Losers of winners bracket drop to losers bracket
- Must lose twice to be eliminated
- Grand final: Winners bracket champion vs Losers bracket champion
- If losers bracket winner wins grand final, bracket reset (optional)

### Round Robin

Every participant plays every other participant once.

```javascript
function generateRoundRobin(teams) {
    const matches = [];
    for (let i = 0; i < teams.length; i++) {
        for (let j = i + 1; j < teams.length; j++) {
            matches.push({
                team1: teams[i],
                team2: teams[j]
            });
        }
    }
    return matches;
}
```

### Swiss System

Pairs players with similar records each round.

```javascript
function generateSwissRound(players, previousResults) {
    // Sort by current score
    const sorted = players.sort((a, b) => b.score - a.score);
    
    // Pair adjacent players (avoiding rematches)
    const pairs = [];
    const paired = new Set();
    
    for (const player of sorted) {
        if (paired.has(player.id)) continue;
        
        // Find highest-ranked unpaired opponent not yet faced
        const opponent = sorted.find(p => 
            !paired.has(p.id) && 
            p.id !== player.id &&
            !hasPlayed(player, p, previousResults)
        );
        
        if (opponent) {
            pairs.push([player, opponent]);
            paired.add(player.id);
            paired.add(opponent.id);
        }
    }
    
    return pairs;
}
```

---

## Team Formation System

### Approach: Separate Tournaments with Admin Control

For games like CS2 where you want different team sizes (2v2 early, 5v5 finals), create **separate tournaments** rather than complex multi-phase automation:

```
Example CS2 Event:
├── Tournament 1: "CS2 2v2 Warmup" (team_size: 2)
│   ├── Single elimination
│   └── Winner bragging rights
│
└── Tournament 2: "CS2 5v5 Championship" (team_size: 5)
    ├── Admin manually creates 2 teams from interested players
    ├── Best of 5 grand final
    └── Main event
```

This gives admins full flexibility to:
- Create any bracket structure they want
- Manually assign players to teams
- Set custom matchups (not just auto-seeded)
- Adjust on the fly if players drop out

### Auto Team Formation (Snake Draft)

When admin clicks "Auto-form Teams", the system uses snake draft for balanced teams:

---

## Real-time Display System

### Server-Sent Events (SSE)

```javascript
// Server endpoint: /api/events
export async function GET({ request }) {
    const stream = new ReadableStream({
        start(controller) {
            const sendUpdate = (data) => {
                controller.enqueue(`data: ${JSON.stringify(data)}\n\n`);
            };
            
            // Subscribe to database changes
            const unsubscribe = subscribeToUpdates((update) => {
                sendUpdate(update);
            });
            
            // Cleanup on disconnect
            request.signal.addEventListener('abort', () => {
                unsubscribe();
                controller.close();
            });
        }
    });
    
    return new Response(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        }
    });
}
```

### Client Display Component

```svelte
<script>
    import { onMount, onDestroy } from 'svelte';
    
    let tournaments = [];
    let eventSource;
    
    onMount(() => {
        // Initial load
        loadTournaments();
        
        // Subscribe to updates
        eventSource = new EventSource('/api/events');
        eventSource.onmessage = (event) => {
            const update = JSON.parse(event.data);
            handleUpdate(update);
        };
        
        // Fallback: poll every 10 seconds
        const interval = setInterval(loadTournaments, 10000);
        
        return () => {
            clearInterval(interval);
        };
    });
    
    onDestroy(() => {
        eventSource?.close();
    });
</script>
```

---

## API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tournaments` | List all tournaments |
| GET | `/api/tournaments/[id]` | Get tournament details |
| GET | `/api/tournaments/[id]/bracket` | Get bracket data |
| GET | `/api/tournaments/[id]/matches` | Get all matches |
| POST | `/api/players` | Register new player |
| POST | `/api/tournaments/[id]/signup` | Sign up for tournament |
| GET | `/api/schedule/[nickname]` | Get player's schedule |
| GET | `/api/events` | SSE stream for live updates |

### Admin Endpoints (Authenticated)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| POST | `/api/admin/logout` | Admin logout |
| POST | `/api/admin/tournaments` | Create tournament |
| PUT | `/api/admin/tournaments/[id]` | Update tournament |
| DELETE | `/api/admin/tournaments/[id]` | Delete tournament |
| POST | `/api/admin/tournaments/[id]/generate-bracket` | Generate bracket |
| POST | `/api/admin/tournaments/[id]/form-teams` | Auto-form teams |
| PUT | `/api/admin/matches/[id]` | Update match score |
| POST | `/api/admin/matches/[id]/complete` | Complete match |
| PUT | `/api/admin/tournaments/[id]/players/[playerId]` | Update player (seed, team) |
| DELETE | `/api/admin/tournaments/[id]/players/[playerId]` | Remove player |
| POST | `/api/admin/tournaments/[id]/players` | Add player mid-tournament |

---

## UI/UX Design Guidelines

### Design Principles

1. **High Contrast** - Readable on large screens from distance
2. **Large Touch Targets** - Easy to use on phones for players
3. **Clear Status Indicators** - Live, upcoming, completed states obvious
4. **Minimal Clicks** - Players find their matches quickly
5. **Real-time Feel** - Updates appear instantly

### Color Scheme

```css
:root {
    /* Status Colors */
    --live: #ef4444;        /* Red - live/urgent */
    --upcoming: #f59e0b;    /* Amber - upcoming */
    --completed: #22c55e;   /* Green - completed */
    --pending: #6b7280;     /* Gray - waiting */
    
    /* UI Colors */
    --primary: #3b82f6;     /* Blue - actions */
    --background: #0f172a;  /* Dark blue - background */
    --surface: #1e293b;     /* Slate - cards */
    --text: #f8fafc;        /* White - text */
    --text-muted: #94a3b8;  /* Gray - secondary text */
    
    /* Game Colors (for visual distinction) */
    --mario-kart: #e60012;
    --cs2: #de9b35;
    --smash: #e60012;
    --fifa: #326295;
    --chess: #769656;
}
```

### Typography

```css
/* Display (big screen) */
.display-title { font-size: 3rem; font-weight: 700; }
.display-match { font-size: 1.5rem; }
.display-player { font-size: 1.25rem; }

/* Desktop/Tablet */
.title { font-size: 2rem; }
.heading { font-size: 1.5rem; }
.body { font-size: 1rem; }

/* Mobile */
@media (max-width: 640px) {
    .title { font-size: 1.5rem; }
    .body { font-size: 0.875rem; }
}
```

### Bracket Visualization

Use SVG or Canvas for smooth bracket rendering:

```svelte
<svg viewBox="0 0 800 400">
    {#each matches as match}
        <!-- Match box -->
        <rect 
            x={match.x} 
            y={match.y} 
            width="150" 
            height="60"
            class="match-box"
            class:live={match.status === 'in_progress'}
        />
        
        <!-- Team names -->
        <text x={match.x + 10} y={match.y + 25}>
            {match.team1?.name || 'TBD'}
        </text>
        <text x={match.x + 10} y={match.y + 50}>
            {match.team2?.name || 'TBD'}
        </text>
        
        <!-- Connector lines -->
        {#if match.nextMatch}
            <path d={getConnectorPath(match)} class="connector" />
        {/if}
    {/each}
</svg>
```

---

## Development Phases

### Phase 1: Foundation (Core Setup)
- [ ] Project setup (SvelteKit + Node adapter + Tailwind)
- [ ] Database schema + seed data
- [ ] Basic CRUD for tournaments, players, games, stations
- [ ] Admin authentication (multiple admins, single role)
- [ ] Basic UI layout and navigation

### Phase 2: Tournament Logic
- [ ] Single elimination bracket generation
- [ ] Seeding algorithm (manual + auto)
- [ ] Match progression logic
- [ ] Score entry system with result types (normal, bye, forfeit, DQ)
- [ ] Bracket visualization component (SVG)
- [ ] Admin action logging

### Phase 3: Player Experience
- [ ] Player registration flow
- [ ] Personal schedule page (lookup by nickname)
- [ ] Tournament signup with player limits
- [ ] Station/location display

### Phase 4: Admin Controls
- [ ] Manual matchup editing
- [ ] Team formation (auto snake draft + manual override)
- [ ] Player/team reassignment mid-tournament
- [ ] Add/remove players
- [ ] Bracket structure editing

### Phase 5: Live Display
- [ ] Display page layout (multiple tournaments)
- [ ] Auto-refresh (polling every 5-10 seconds)
- [ ] SSE real-time updates (enhancement)
- [ ] Large screen optimized typography

### Phase 6: Advanced Formats + Polish
- [ ] Double elimination brackets
- [ ] Round robin format
- [ ] Swiss system (basic implementation)
- [ ] Error handling and edge cases
- [ ] Responsive design testing

---

## File Structure

```
tournament_brackets/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── Bracket/
│   │   │   │   ├── SingleElimBracket.svelte
│   │   │   │   ├── DoubleElimBracket.svelte
│   │   │   │   ├── RoundRobinTable.svelte
│   │   │   │   ├── SwissStandings.svelte
│   │   │   │   ├── MatchCard.svelte
│   │   │   │   └── BracketConnector.svelte
│   │   │   ├── Tournament/
│   │   │   │   ├── TournamentCard.svelte
│   │   │   │   ├── TournamentStatus.svelte
│   │   │   │   └── TournamentForm.svelte
│   │   │   ├── Player/
│   │   │   │   ├── PlayerCard.svelte
│   │   │   │   ├── PlayerForm.svelte
│   │   │   │   └── TeamList.svelte
│   │   │   ├── Admin/
│   │   │   │   ├── ScoreEntry.svelte
│   │   │   │   ├── PlayerManager.svelte
│   │   │   │   └── StationManager.svelte
│   │   │   └── UI/
│   │   │       ├── Button.svelte
│   │   │       ├── Card.svelte
│   │   │       ├── Modal.svelte
│   │   │       ├── Input.svelte
│   │   │       └── StatusBadge.svelte
│   │   ├── server/
│   │   │   ├── db/
│   │   │   │   ├── index.ts          # Database connection
│   │   │   │   ├── schema.sql        # Table definitions
│   │   │   │   ├── seed.ts           # Initial data
│   │   │   │   └── migrations/       # Schema changes
│   │   │   ├── auth.ts               # Admin authentication
│   │   │   ├── brackets/
│   │   │   │   ├── singleElim.ts
│   │   │   │   ├── doubleElim.ts
│   │   │   │   ├── roundRobin.ts
│   │   │   │   └── swiss.ts
│   │   │   ├── teams.ts              # Team formation logic
│   │   │   └── scheduler.ts          # Match scheduling
│   │   ├── stores/
│   │   │   ├── tournaments.ts
│   │   │   ├── players.ts
│   │   │   └── realtime.ts           # SSE connection
│   │   └── utils/
│   │       ├── bracketLayout.ts      # SVG positioning
│   │       └── formatters.ts         # Date, time, score formatting
│   ├── routes/
│   │   ├── +page.svelte              # Home
│   │   ├── +layout.svelte            # Main layout
│   │   ├── tournaments/
│   │   │   ├── +page.svelte          # Tournament list
│   │   │   └── [id]/
│   │   │       └── +page.svelte      # Tournament bracket
│   │   ├── signup/
│   │   │   └── +page.svelte          # Player registration
│   │   ├── schedule/
│   │   │   └── +page.svelte          # Personal schedule
│   │   ├── display/
│   │   │   └── +page.svelte          # Big screen display
│   │   ├── admin/
│   │   │   ├── +layout.svelte        # Admin layout (auth check)
│   │   │   ├── login/
│   │   │   │   └── +page.svelte
│   │   │   ├── +page.svelte          # Dashboard
│   │   │   ├── tournaments/
│   │   │   │   ├── +page.svelte      # Tournament management
│   │   │   │   ├── new/
│   │   │   │   │   └── +page.svelte  # Create tournament
│   │   │   │   └── [id]/
│   │   │   │       ├── +page.svelte  # Edit tournament
│   │   │   │       ├── bracket/
│   │   │   │       │   └── +page.svelte  # Bracket + scoring
│   │   │   │       └── players/
│   │   │   │           └── +page.svelte  # Player management
│   │   │   ├── players/
│   │   │   │   └── +page.svelte      # All players
│   │   │   └── stations/
│   │   │       └── +page.svelte      # Station management
│   │   └── api/
│   │       ├── tournaments/
│   │       │   ├── +server.ts        # GET all, POST new
│   │       │   └── [id]/
│   │       │       ├── +server.ts    # GET, PUT, DELETE
│   │       │       ├── bracket/
│   │       │       │   └── +server.ts
│   │       │       ├── matches/
│   │       │       │   └── +server.ts
│   │       │       └── signup/
│   │       │           └── +server.ts
│   │       ├── players/
│   │       │   └── +server.ts
│   │       ├── schedule/
│   │       │   └── [nickname]/
│   │       │       └── +server.ts
│   │       ├── events/
│   │       │   └── +server.ts        # SSE endpoint
│   │       └── admin/
│   │           ├── login/
│   │           │   └── +server.ts
│   │           ├── logout/
│   │           │   └── +server.ts
│   │           └── matches/
│   │               └── [id]/
│   │                   └── +server.ts
│   └── app.html
├── static/
│   ├── favicon.ico
│   └── game-icons/
│       ├── mario-kart.svg
│       ├── cs2.svg
│       ├── smash.svg
│       ├── fifa.svg
│       └── chess.svg
├── data/
│   └── tournament.db                 # SQLite database
├── package.json
├── svelte.config.js
├── tailwind.config.js
├── vite.config.js
├── tsconfig.json
├── DESIGN_PROPOSAL.md               # This file
└── README.md                        # Setup instructions
```

---

## Deployment

### Local Network Setup

1. **Server Machine Requirements**
   - Node.js 18+ (LTS recommended)
   - Any OS (Windows/Mac/Linux)
   - Static IP on local network (e.g., 192.168.1.100)

2. **SvelteKit Configuration**
   
   Use the **Node adapter** for SQLite write support:
   ```bash
   npm install @sveltejs/adapter-node
   ```
   
   Update `svelte.config.js`:
   ```javascript
   import adapter from '@sveltejs/adapter-node';
   
   export default {
       kit: {
           adapter: adapter({
               out: 'build',
               precompress: false
           })
       }
   };
   ```

3. **Build and Run (Production)**
   ```bash
   # Install dependencies
   npm install
   
   # Build for production
   npm run build
   
   # Start the server (NOT preview!)
   node build
   
   # Or with explicit host/port:
   HOST=0.0.0.0 PORT=3000 node build
   ```
   
   > ⚠️ **Important**: Do NOT use `npm run preview` for production. 
   > The preview server is for static sites and may not support SQLite writes.

4. **Access Points**
   - Players: `http://192.168.1.100:3000`
   - Admins: `http://192.168.1.100:3000/admin`
   - Display: `http://192.168.1.100:3000/display`

5. **Big Screen Setup**
   - Open browser in kiosk/fullscreen mode (F11)
   - Navigate to `/display`
   - Disable screensaver on the display machine

### Optional: Simple Backup

SQLite is a single file. For peace of mind, copy it periodically:

```bash
# Windows (run every hour or so)
copy data\tournament.db data\backup\tournament_%date:~-4%%date:~4,2%%date:~7,2%_%time:~0,2%%time:~3,2%.db

# Linux/Mac
cp data/tournament.db data/backup/tournament_$(date +%Y%m%d_%H%M).db
```

Or just manually copy `tournament.db` before the event starts as a restore point.

---

## Security Notes

Since this is a **trusted local LAN** at a folkehøgskole with known participants:

1. **Admin Passwords** - Hash with bcrypt, never store plaintext
2. **Session Management** - HTTP-only cookies, 8-hour expiry
3. **Input Validation** - Basic sanitization to prevent accidents (not attacks)

HTTPS and firewalls are unnecessary for this trusted environment.

---

## Summary

This design provides a complete tournament management system optimized for local LAN events at a folkehøgskole. Key highlights:

- **SvelteKit + Node adapter** for full-stack development with SQLite support
- **SQLite** for zero-config persistent storage
- **4 bracket formats**: Single elim, double elim, round robin, Swiss
- **Flexible team sizes** via separate tournaments (not complex multi-phase automation)
- **Full admin control** for manual bracket adjustments, team assignments, and overrides
- **Real-time display** for the big screen with auto-refresh
- **Mobile-friendly** player schedule lookup by nickname
- **Admin action logging** for accountability ("who changed that score?")
- **Match result types** for bye, forfeit, and DQ handling

The design prioritizes **admin flexibility** over automation - complex scenarios like CS2 2v2→5v5 are handled by creating separate tournaments with manual control, keeping the system simple and predictable.
