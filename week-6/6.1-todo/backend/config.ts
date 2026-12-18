require('dotenv').config();

export const MONGO_URL = process.env.MONGO_URL as string;
console.log(MONGO_URL);