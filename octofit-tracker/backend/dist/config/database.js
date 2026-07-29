import mongoose from 'mongoose';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const db = mongoose.connection;
mongoose
    .connect(connectionString)
    .then(() => {
    console.log('Connected to octofit_db');
})
    .catch((error) => {
    console.warn('MongoDB unavailable, continuing without a database connection:', error.message);
});
db.on('error', (error) => {
    console.error('connection error:', error);
});
db.on('disconnected', () => {
    console.warn('MongoDB disconnected');
});
export default db;
