import express from 'express';
import './config/database.js';
import { Activity, LeaderboardEntry, sampleActivities, sampleLeaderboard, sampleTeams, sampleUsers, sampleWorkouts, Team, User, Workout, } from './models.js';
const app = express();
const port = process.env.PORT || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : `http://localhost:${port}`;
app.use(express.json());
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend', apiBaseUrl: baseUrl });
});
app.get('/api/users/', async (_req, res) => {
    try {
        const users = await User.find().lean();
        if (users.length > 0) {
            res.json(users);
            return;
        }
        const seeded = await User.insertMany(sampleUsers);
        res.json(seeded);
    }
    catch (error) {
        res.json(sampleUsers);
    }
});
app.get('/api/teams/', async (_req, res) => {
    try {
        const teams = await Team.find().lean();
        if (teams.length > 0) {
            res.json(teams);
            return;
        }
        const seeded = await Team.insertMany(sampleTeams);
        res.json(seeded);
    }
    catch (error) {
        res.json(sampleTeams);
    }
});
app.get('/api/activities/', async (_req, res) => {
    try {
        const activities = await Activity.find().lean();
        if (activities.length > 0) {
            res.json(activities);
            return;
        }
        const seeded = await Activity.insertMany(sampleActivities);
        res.json(seeded);
    }
    catch (error) {
        res.json(sampleActivities);
    }
});
app.get('/api/leaderboard/', async (_req, res) => {
    try {
        const leaderboard = await LeaderboardEntry.find().lean();
        if (leaderboard.length > 0) {
            res.json(leaderboard);
            return;
        }
        const seeded = await LeaderboardEntry.insertMany(sampleLeaderboard);
        res.json(seeded);
    }
    catch (error) {
        res.json(sampleLeaderboard);
    }
});
app.get('/api/workouts/', async (_req, res) => {
    try {
        const workouts = await Workout.find().lean();
        if (workouts.length > 0) {
            res.json(workouts);
            return;
        }
        const seeded = await Workout.insertMany(sampleWorkouts);
        res.json(seeded);
    }
    catch (error) {
        res.json(sampleWorkouts);
    }
});
app.listen(port, () => {
    console.log(`OctoFit backend listening on port ${port}`);
    console.log(`API base URL: ${baseUrl}`);
});
