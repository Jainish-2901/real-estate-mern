import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users.js';
import properties from './data/properties.js';
import User from './models/userModel.js';
import Property from './models/propertyModel.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // 1. Clear existing data
    await Property.deleteMany();
    await User.deleteMany();

    // 2. Create users one by one to trigger the 'pre-save' hook for hashing
    // This is the crucial change!
    const createdUsers = await Promise.all(
      users.map(async (user) => {
        return await User.create(user);
      })
    );

    console.log('Users created and passwords hashed!');

    // 3. Import properties
    await Property.insertMany(properties);
    console.log('Properties Imported!');

    console.log('Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error during data import: ${error}`);
    process.exit(1);
  }
};


const destroyData = async () => {
  try {
    await Property.deleteMany();
    await User.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}