import { join } from 'path';
import { fileURLToPath } from 'url';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, '..');

const dbPath = join(__dirname, '..', '..', 'coy_discover.json');

let db = {
  users: [],
  profiles: [],
  swipes: [],
  matches: []
};

let nextIds = {
  users: 1,
  profiles: 1,
  swipes: 1,
  matches: 1
};

function loadDatabase() {
  if (existsSync(dbPath)) {
    try {
      const data = JSON.parse(readFileSync(dbPath, 'utf-8'));
      db = data.db || db;
      nextIds = data.nextIds || nextIds;
    } catch (error) {
      console.error('Failed to load database:', error);
    }
  } else {
    initializeDatabase();
  }
}

function saveDatabase() {
  try {
    writeFileSync(dbPath, JSON.stringify({ db, nextIds }, null, 2));
  } catch (error) {
    console.error('Failed to save database:', error);
  }
}

function initializeDatabase() {
  db.users = [{ id: 1, name: 'Demo User' }];
  nextIds.users = 2;

  const profiles = [
    { name: "Ananya", age: 23, photo: "/images/profile-1.jpg", bio: "Coffee lover, traveler and music enthusiast.", city: "Bangalore", interests: ["Travel", "Music", "Photography"] },
    { name: "Rahul", age: 25, photo: "/images/profile-2.jpg", bio: "Software engineer who loves hiking and good food.", city: "Mumbai", interests: ["Hiking", "Cooking", "Tech"] },
    { name: "Priya", age: 22, photo: "/images/profile-3.jpg", bio: "Artist and dreamer. Painting my way through life.", city: "Delhi", interests: ["Art", "Reading", "Yoga"] },
    { name: "Arjun", age: 26, photo: "/images/profile-4.jpg", bio: "Fitness enthusiast and coffee addict.", city: "Chennai", interests: ["Fitness", "Coffee", "Movies"] },
    { name: "Sneha", age: 24, photo: "/images/profile-5.jpg", bio: "Marketing professional. Love exploring new cafes.", city: "Pune", interests: ["Food", "Travel", "Dancing"] },
    { name: "Karan", age: 27, photo: "/images/profile-6.jpg", bio: "Entrepreneur building cool stuff. Weekend cyclist.", city: "Hyderabad", interests: ["Cycling", "Startups", "Gaming"] },
    { name: "Meera", age: 23, photo: "/images/profile-7.jpg", bio: "Teacher by day, stargazer by night.", city: "Kolkata", interests: ["Astronomy", "Books", "Music"] },
    { name: "Vikram", age: 25, photo: "/images/profile-8.jpg", bio: "Architect with a passion for sustainable design.", city: "Ahmedabad", interests: ["Architecture", "Photography", "Travel"] },
    { name: "Aditi", age: 22, photo: "/images/profile-9.jpg", bio: "Student researcher in AI. Love solving puzzles.", city: "Bangalore", interests: ["AI", "Puzzles", "Chess"] },
    { name: "Rohan", age: 26, photo: "/images/profile-10.jpg", bio: "Chef in training. Food is my love language.", city: "Mumbai", interests: ["Cooking", "Food", "Wine"] },
    { name: "Kavya", age: 24, photo: "/images/profile-11.jpg", bio: "UX designer creating delightful experiences.", city: "Delhi", interests: ["Design", "Psychology", "Hiking"] },
    { name: "Siddharth", age: 28, photo: "/images/profile-12.jpg", bio: "Investment banker. Early morning runner.", city: "Chennai", interests: ["Running", "Finance", "Reading"] },
    { name: "Ishita", age: 23, photo: "/images/profile-13.jpg", bio: "Content creator and storyteller.", city: "Pune", interests: ["Writing", "Video", "Travel"] },
    { name: "Neel", age: 25, photo: "/images/profile-14.jpg", bio: "Data scientist. Turning data into insights.", city: "Hyderabad", interests: ["Data", "ML", "Gaming"] },
    { name: "Tara", age: 22, photo: "/images/profile-15.jpg", bio: "Fashion student. Sustainable style advocate.", city: "Kolkata", interests: ["Fashion", "Sustainability", "Art"] },
    { name: "Aarav", age: 27, photo: "/images/profile-16.jpg", bio: "Pilot. Living life above the clouds.", city: "Ahmedabad", interests: ["Aviation", "Travel", "Photography"] },
    { name: "Diya", age: 24, photo: "/images/profile-17.jpg", bio: "Veterinarian. Animal lover and protector.", city: "Bangalore", interests: ["Animals", "Nature", "Hiking"] },
    { name: "Kabir", age: 26, photo: "/images/profile-18.jpg", bio: "Musician. Guitar and late night jams.", city: "Mumbai", interests: ["Music", "Guitar", "Concerts"] },
    { name: "Riya", age: 23, photo: "/images/profile-19.jpg", bio: "Journalist chasing stories that matter.", city: "Delhi", interests: ["Journalism", "Reading", "Travel"] },
    { name: "Dev", age: 25, photo: "/images/profile-20.jpg", bio: "Marine biologist. Ocean conservationist.", city: "Chennai", interests: ["Ocean", "Diving", "Conservation"] },
    { name: "Maya", age: 22, photo: "/images/profile-21.jpg", bio: "Psychology student. Understanding minds.", city: "Pune", interests: ["Psychology", "Books", "Meditation"] },
    { name: "Arnav", age: 28, photo: "/images/profile-22.jpg", bio: "Civil engineer building bridges.", city: "Hyderabad", interests: ["Engineering", "Hiking", "Photography"] },
    { name: "Zara", age: 24, photo: "/images/profile-23.jpg", bio: "Event planner. Making moments magical.", city: "Kolkata", interests: ["Events", "Design", "Parties"] },
    { name: "Reyansh", age: 26, photo: "/images/profile-24.jpg", bio: "Robotics engineer. Building the future.", city: "Ahmedabad", interests: ["Robotics", "AI", "Gaming"] },
    { name: "Nisha", age: 23, photo: "/images/profile-25.jpg", bio: "Nutritionist. Food as medicine.", city: "Bangalore", interests: ["Nutrition", "Cooking", "Yoga"] },
    { name: "Veer", age: 27, photo: "/images/profile-26.jpg", bio: "Lawyer fighting for justice.", city: "Mumbai", interests: ["Law", "Reading", "Debate"] },
    { name: "Aisha", age: 22, photo: "/images/profile-27.jpg", bio: "Graphic designer. Visual storyteller.", city: "Delhi", interests: ["Design", "Illustration", "Art"] },
    { name: "Om", age: 25, photo: "/images/profile-28.jpg", bio: "Astronomer. Exploring the cosmos.", city: "Chennai", interests: ["Space", "Physics", "Photography"] },
    { name: "Kiara", age: 24, photo: "/images/profile-29.jpg", bio: "Dancer. Expressing through movement.", city: "Pune", interests: ["Dance", "Music", "Fitness"] },
    { name: "Shaan", age: 26, photo: "/images/profile-30.jpg", bio: "Product manager. Building products people love.", city: "Hyderabad", interests: ["Product", "Tech", "Hiking"] },
    { name: "Anika", age: 23, photo: "/images/profile-31.jpg", bio: "Environmental scientist. Saving the planet.", city: "Kolkata", interests: ["Environment", "Nature", "Hiking"] },
    { name: "Rudra", age: 28, photo: "/images/profile-32.jpg", bio: "Filmmaker. Capturing stories on film.", city: "Ahmedabad", interests: ["Film", "Photography", "Writing"] }
  ];

  db.profiles = profiles.map((p, i) => ({ id: i + 1, ...p, interests: JSON.stringify(p.interests) }));
  nextIds.profiles = profiles.length + 1;

  db.swipes = [
    { id: 1, from_user_id: 1, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 2, from_user_id: 3, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 3, from_user_id: 5, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 4, from_user_id: 7, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 5, from_user_id: 9, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 6, from_user_id: 11, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 7, from_user_id: 13, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() },
    { id: 8, from_user_id: 15, to_profile_id: 1, action: 'like', created_at: new Date().toISOString() }
  ];
  nextIds.swipes = 9;

  db.matches = [];
  nextIds.matches = 1;

  saveDatabase();
}

export async function initializeDatabaseAsync() {
  loadDatabase();
}

export function getDatabase() {
  return db;
}

export function persistDatabase() {
  saveDatabase();
}

function generateId(table) {
  return nextIds[table]++;
}