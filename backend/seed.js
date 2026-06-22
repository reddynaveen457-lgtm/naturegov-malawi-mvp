const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const WasteReport = require('./models/WasteReport');
const LandRecord = require('./models/LandRecord');
const TourismBooking = require('./models/TourismBooking');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Promise.all([
      User.deleteMany({}),
      WasteReport.deleteMany({}),
      LandRecord.deleteMany({}),
      TourismBooking.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@naturegov.mw',
      password: 'admin123',
      role: 'admin',
    });

    const user = await User.create({
      name: 'John Banda',
      email: 'john@naturegov.mw',
      password: 'user123',
      role: 'user',
    });

    console.log('Users created');

    await WasteReport.insertMany([
      { user: user._id, location: 'Lilongwe City Centre', description: 'Large pile of plastic waste near the market area. Blocking drainage.', status: 'pending' },
      { user: user._id, location: 'Area 25, Lilongwe', description: 'Illegal dumping site behind the primary school. Health hazard for children.', status: 'in_progress' },
      { user: admin._id, location: 'Blantyre Old Town', description: 'Industrial waste leaking into stream near residential area.', status: 'resolved' },
      { user: user._id, location: 'Zomba Market', description: 'Overflowing waste bins at main market entrance. Needs urgent collection.', status: 'pending' },
      { user: admin._id, location: 'Mzuzu Bus Depot', description: 'Accumulated waste and litter around the bus terminal area.', status: 'pending' },
    ]);
    console.log('Waste reports created');

    await LandRecord.insertMany([
      { ownerName: 'James Phiri', location: 'Lilongwe District, Area 43', size: '2.5 hectares', description: 'Agricultural land with maize cultivation', registeredBy: admin._id },
      { ownerName: 'Grace Banda', location: 'Blantyre District, Limbe', size: '0.8 hectares', description: 'Residential plot with building', registeredBy: admin._id },
      { ownerName: 'Peter Kamanga', location: 'Mangochi District, Monkey Bay', size: '5.0 hectares', description: 'Lakeshore tourism development land', registeredBy: admin._id },
      { ownerName: 'Mary Chirwa', location: 'Mzuzu City, Area 2', size: '1.2 hectares', description: 'Commercial plot in city center', registeredBy: user._id },
      { ownerName: 'David Mwale', location: 'Zomba District, Chancellor College Road', size: '3.0 hectares', description: 'Mixed-use agricultural and residential', registeredBy: user._id },
    ]);
    console.log('Land records created');

    await TourismBooking.insertMany([
      { user: user._id, experienceId: 'exp-1', experienceName: 'Lake Malawi Beach Resort', name: 'John Banda', email: 'john@naturegov.mw', phone: '+265991234567', date: new Date('2026-07-15'), guests: 2, status: 'confirmed' },
      { user: user._id, experienceId: 'exp-2', experienceName: 'Liwonde National Park Safari', name: 'John Banda', email: 'john@naturegov.mw', phone: '+265991234567', date: new Date('2026-08-01'), guests: 4, status: 'pending' },
      { user: admin._id, experienceId: 'exp-4', experienceName: 'Cape Maclear Diving', name: 'Admin User', email: 'admin@naturegov.mw', date: new Date('2026-07-20'), guests: 1, status: 'confirmed' },
    ]);
    console.log('Tourism bookings created');

    console.log('\nSeed complete! Login credentials:');
    console.log('Admin: admin@naturegov.mw / admin123');
    console.log('User:  john@naturegov.mw / user123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
