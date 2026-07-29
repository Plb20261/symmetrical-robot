import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    role: { type: String, default: 'member' },
    points: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sport: { type: String, required: true },
    members: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const activitySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    type: { type: String, required: true },
    duration: { type: Number, default: 0 },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

const leaderboardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    points: { type: Number, required: true },
    team: { type: String, default: 'Unassigned' },
  },
  { timestamps: true }
);

const workoutSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    focus: { type: String, required: true },
    duration: { type: Number, required: true },
    difficulty: { type: String, default: 'beginner' },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
export const Team = mongoose.model('Team', teamSchema);
export const Activity = mongoose.model('Activity', activitySchema);
export const LeaderboardEntry = mongoose.model('LeaderboardEntry', leaderboardSchema);
export const Workout = mongoose.model('Workout', workoutSchema);

export const sampleUsers = [
  { name: 'Maya Chen', email: 'maya@example.com', role: 'captain', points: 320 },
  { name: 'Jordan Alvarez', email: 'jordan@example.com', role: 'member', points: 280 },
  { name: 'Sam Patel', email: 'sam@example.com', role: 'member', points: 240 },
];

export const sampleTeams = [
  { name: 'North Stars', sport: 'running', members: 8 },
  { name: 'Peak Crew', sport: 'strength', members: 6 },
];

export const sampleActivities = [
  { userId: 'maya', type: 'run', duration: 35, notes: 'Morning jog' },
  { userId: 'jordan', type: 'strength', duration: 45, notes: 'Upper body workout' },
];

export const sampleLeaderboard = [
  { name: 'Maya Chen', points: 320, team: 'North Stars' },
  { name: 'Jordan Alvarez', points: 280, team: 'Peak Crew' },
  { name: 'Sam Patel', points: 240, team: 'North Stars' },
];

export const sampleWorkouts = [
  { title: 'Tempo Run', focus: 'cardio', duration: 30, difficulty: 'intermediate' },
  { title: 'Core Blast', focus: 'core', duration: 20, difficulty: 'beginner' },
];
