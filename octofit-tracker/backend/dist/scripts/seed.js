import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, sampleActivities, sampleLeaderboard, sampleTeams, sampleUsers, sampleWorkouts, Team, User, Workout, } from '../models.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        console.log('Seed the octofit_db database with test data');
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User.deleteMany({}),
            Team.deleteMany({}),
            Activity.deleteMany({}),
            LeaderboardEntry.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.insertMany(sampleUsers);
        const teams = await Team.insertMany(sampleTeams);
        const activities = await Activity.insertMany(sampleActivities);
        const leaderboard = await LeaderboardEntry.insertMany(sampleLeaderboard);
        const workouts = await Workout.insertMany(sampleWorkouts);
        console.log(`Database seeding complete: ${users.length} users, ${teams.length} teams, ${activities.length} activities, ${leaderboard.length} leaderboard entries, and ${workouts.length} workouts.`);
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
