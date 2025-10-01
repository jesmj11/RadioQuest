# Radio Wizardry - Gamified Ham Radio Learning Platform

## Project Overview
Radio Wizardry transforms FCC Technician exam preparation into an epic quest using JavaScript Game Stack. Students progress through magical "stations" learning radio waves, circuits, safety, operating rules, and FCC regulations via interactive lessons, mini-games, and Circuit Whiz kit missions.

## Current State
**MVP Complete** - Frontend game with 3D world map, interactive lessons, mini-games, and progress tracking

## Recent Changes (October 2025)

### Course Content Expansion (Just Completed)
- ✅ Added **Introduction Portal** (Station 0) with setup and exam prep lessons
- ✅ Expanded **Operating Chamber** with transceiver basics lesson
- ✅ Added **Band Plans & Privileges** lesson to Radio Waves station
- ✅ Created **Activity Hub** station covering emergency comms, contests, and digital modes
- ✅ Added **Transistors** lesson to Circuit Sanctuary
- ✅ **Course now covers ALL required FCC Technician exam topics:**
  - Introduction/Setup ✓
  - Operating Your Radio (Transceiver, Communication, Repeaters) ✓
  - FCC Rules & Regulations ✓  
  - Things to Do (Activities/Special Events) ✓
  - Wavelength, Frequency & Bands (with Band Plans) ✓
  - Signal Propagation ✓
  - Electronics (Components, Circuits, Transistors) ✓
  - RF Exposure Safety ✓

### Authentication System (Completed)
- ✅ Passport.js authentication with local strategy
- ✅ Express session management
- ✅ Login/Signup UI components
- ✅ User info display and logout button in main menu
- ✅ Progress syncs with backend API
- ✅ Protected routes requiring authentication

### Database Infrastructure (Completed)
- ✅ Created PostgreSQL database with Drizzle ORM
- ✅ Implemented full CRUD operations with security:
  - Users (student/teacher/parent roles) with bcrypt password hashing
  - Student progress tracking (XP, badges, lessons, quizzes, mini-games)
  - Classes with teacher dashboards
  - FCC exam results storage
- ✅ Fixed Drizzle import and query syntax issues
- ✅ Password security: bcrypt hashing with SALT_ROUNDS=10

### Frontend Features (Completed)
- ✅ 3D world map with magical stations (React Three Fiber)
- ✅ Interactive lessons with FCC content
- ✅ Four mini-games:
  - Frequency Match (pattern recognition)
  - Circuit Builder (component assembly)
  - Call Sign Memory (memory challenge)
  - Regulation Quiz (FCC rules)
- ✅ Progress tracking: XP, badges, ranks (Signal Scout → Frequency Mage)
- ✅ Badge automation (checks lessons, quizzes, mini-games)

### Bug Fixes
- ✅ WorldMap Line rendering issue
- ✅ Badge automation logic (comprehensive requirement checking)
- ✅ FrequencyMatch accuracy calculation
- ✅ Drizzle ORM syntax (eq, and operators)

## Tech Stack
- **Frontend**: React, React Three Fiber, Zustand
- **Backend**: Express, PostgreSQL (Neon), Drizzle ORM
- **Security**: bcrypt password hashing, session management
- **3D Graphics**: @react-three/fiber, @react-three/drei

## Database Schema

### Users Table
- id (serial), username, email, password (bcrypt hashed), role (student/teacher/parent)

### Student Progress Table
- Tracks XP, level, rank, unlocked stations, completed lessons, earned badges
- JSON fields for quiz scores and mini-game statistics

### Classes Table
- Teacher-created classes with unique codes for student enrollment

### Exam Results Table
- FCC exam attempts with scores, passed status, and answer records

## Next Priorities
1. **Authentication System**: Implement login/signup with session management
2. **Teacher Dashboard**: Class management, student progress viewing
3. **FCC Exam Mode**: Real exam simulation with question pool

## Project Structure
- `client/` - React frontend with 3D game
- `server/` - Express backend with database
- `shared/` - Drizzle schema and types
- `client/src/components/Game/` - 3D game components
- `client/src/data/` - Lessons, questions, stations data

## Key Files
- `server/storage.ts` - Database layer with full CRUD
- `shared/schema.ts` - Drizzle database schema
- `client/src/lib/stores/useProgress.tsx` - Progress state management
- `client/src/lib/utils/badgeChecker.ts` - Badge automation logic
- `client/src/components/Game/WorldMap.tsx` - 3D world rendering
- `client/src/data/fccQuestions.ts` - FCC exam question pool

## User Preferences
- Focus on educational value and FCC exam preparation
- Gamification to increase engagement
- Support for teachers, students, and parents
- Real FCC Technician exam question pool integration
