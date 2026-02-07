const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./server/models/User');
const Agent = require('./server/models/Agent');
const Property = require('./server/models/Property');
const Lead = require('./server/models/Lead');

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@realestate.com',
    password: 'Admin@123456',
    role: 'admin'
  }
];

const agents = [
  {
    name: 'John Adeyemi',
    email: 'john@realestate.com',
    phone: '+234 803 123 4567',
    whatsapp: '2348031234567',
    specialization: 'Residential Properties',
    bio: 'Experienced real estate agent with 10+ years in the Lagos property market.',
    experience: 10,
    propertiesSold: 150
  },
  {
    name: 'Sarah Okonkwo',
    email: 'sarah@realestate.com',
    phone: '+234 805 987 6543',
    whatsapp: '2348059876543',
    specialization: 'Commercial Properties',
    bio: 'Specialist in commercial real estate and investment properties across Nigeria.',
    experience: 8,
    propertiesSold: 85
  },
  {
    name: 'Ibrahim Musa',
    email: 'ibrahim@realestate.com',
    phone: '+234 807 555 1234',
    whatsapp: '2348075551234',
    specialization: 'Luxury Homes',
    bio: 'Dedicated to finding the perfect luxury home for discerning clients.',
    experience: 12,
    propertiesSold: 200
  }
];

// Properties will be created after agents are saved
const getPropertiesData = (agentIds) => [
  {
    title: 'Luxury 5 Bedroom Duplex in Lekki Phase 1',
    description: 'Exquisite 5-bedroom duplex with modern finishing, swimming pool, and 24/7 security in the prestigious Lekki Phase 1. Features include fitted kitchen, spacious living areas, en-suite bedrooms, boys quarter, and ample parking space.',
    propertyType: 'House',
    status: 'For Sale',
    price: 85000000,
    location: {
      address: '15 Admiralty Way, Lekki Phase 1',
      city: 'Lagos',
      state: 'Lagos',
      zipCode: '106104'
    },
    features: {
      bedrooms: 5,
      bathrooms: 6,
      area: 450,
      areaUnit: 'sqm',
      parking: 4,
      yearBuilt: 2022
    },
    amenities: ['Swimming Pool', 'Security', 'Garden', 'Gym', 'Parking', 'Boys Quarter'],
    images: [
      { url: '/uploads/properties/sample1.jpg', caption: 'Front View' },
      { url: '/uploads/properties/sample2.jpg', caption: 'Living Room' }
    ],
    agent: agentIds[0],
    isFeatured: true
  },
  {
    title: 'Modern 3 Bedroom Apartment in Victoria Island',
    description: 'Beautifully finished 3-bedroom apartment in a serviced estate on Victoria Island. Perfect for young professionals and small families. Features include modern fittings, 24-hour power supply, and excellent security.',
    propertyType: 'Apartment',
    status: 'For Rent',
    price: 3500000,
    location: {
      address: '23 Kofo Abayomi Street, Victoria Island',
      city: 'Lagos',
      state: 'Lagos'
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      area: 150,
      areaUnit: 'sqm',
      parking: 2,
      yearBuilt: 2021
    },
    amenities: ['24hr Power', 'Security', 'Elevator', 'Parking', 'Swimming Pool'],
    images: [
      { url: '/uploads/properties/sample3.jpg', caption: 'Bedroom' }
    ],
    agent: agentIds[0],
    isFeatured: true
  },
  {
    title: 'Commercial Office Space in Ikeja',
    description: 'Prime commercial office space in the heart of Ikeja GRA. Ideal for corporate offices, suitable for up to 50 staff. Features include elevators, dedicated parking, 24/7 security, and backup generator.',
    propertyType: 'Office',
    status: 'For Rent',
    price: 5000000,
    location: {
      address: '45 Allen Avenue, Ikeja GRA',
      city: 'Lagos',
      state: 'Lagos'
    },
    features: {
      bedrooms: 0,
      bathrooms: 4,
      area: 300,
      areaUnit: 'sqm',
      parking: 10,
      yearBuilt: 2020
    },
    amenities: ['Elevator', 'Security', 'Generator', 'Parking', 'Conference Room'],
    images: [],
    agent: agentIds[1],
    isFeatured: true
  },
  {
    title: 'Beautiful 4 Bedroom Terrace in Abuja',
    description: 'Newly built 4-bedroom terrace duplex in Gwarinpa, Abuja. Features modern design, spacious rooms, fitted kitchen, and is located in a secure, well-planned estate.',
    propertyType: 'Townhouse',
    status: 'For Sale',
    price: 45000000,
    location: {
      address: '12 Estate Road, Gwarinpa',
      city: 'Abuja',
      state: 'FCT'
    },
    features: {
      bedrooms: 4,
      bathrooms: 5,
      area: 280,
      areaUnit: 'sqm',
      parking: 2,
      yearBuilt: 2023
    },
    amenities: ['Security', 'Parking', 'Garden', 'Fitted Kitchen'],
    images: [],
    agent: agentIds[1],
    isFeatured: false
  },
  {
    title: 'Plot of Land in Ibeju-Lekki',
    description: 'Prime 600sqm plot of land in the rapidly developing Ibeju-Lekki area. Perfect for residential or commercial development. Clear title documents available.',
    propertyType: 'Land',
    status: 'For Sale',
    price: 15000000,
    location: {
      address: 'Ibeju-Lekki Express',
      city: 'Lagos',
      state: 'Lagos'
    },
    features: {
      bedrooms: 0,
      bathrooms: 0,
      area: 600,
      areaUnit: 'sqm',
      parking: 0
    },
    amenities: ['Clear Title', 'Fenced', 'Gated Estate'],
    images: [],
    agent: agentIds[2],
    isFeatured: false
  },
  {
    title: 'Luxury Villa in Banana Island',
    description: 'Ultra-luxury 7-bedroom waterfront villa in Banana Island. Features include cinema room, infinity pool, private jetty, gym, sauna, and smart home automation. One of the most exclusive properties in Nigeria.',
    propertyType: 'Villa',
    status: 'For Sale',
    price: 950000000,
    location: {
      address: 'Banana Island',
      city: 'Lagos',
      state: 'Lagos'
    },
    features: {
      bedrooms: 7,
      bathrooms: 9,
      area: 1200,
      areaUnit: 'sqm',
      parking: 8,
      yearBuilt: 2023
    },
    amenities: ['Swimming Pool', 'Cinema', 'Gym', 'Smart Home', 'Private Jetty', 'Security', 'Garden', 'Sauna'],
    images: [],
    agent: agentIds[2],
    isFeatured: true
  }
];

const getLeadsData = (propertyIds, agentIds) => [
  {
    name: 'Chidi Okafor',
    email: 'chidi@example.com',
    phone: '+234 802 111 2222',
    message: 'I am interested in viewing the luxury duplex in Lekki',
    propertyInterest: propertyIds[0],
    leadType: 'Property Inquiry',
    status: 'New',
    source: 'Website',
    assignedTo: agentIds[0]
  },
  {
    name: 'Amina Hassan',
    email: 'amina@example.com',
    phone: '+234 803 333 4444',
    message: 'Looking for a 3-bedroom apartment for rent in Victoria Island',
    propertyInterest: propertyIds[1],
    leadType: 'Property Inquiry',
    status: 'Contacted',
    source: 'WhatsApp',
    assignedTo: agentIds[0]
  },
  {
    name: 'Emeka Nwankwo',
    email: 'emeka@company.com',
    phone: '+234 805 555 6666',
    message: 'Need office space for our company, around 300sqm',
    propertyInterest: propertyIds[2],
    leadType: 'Property Inquiry',
    status: 'Qualified',
    source: 'Website',
    assignedTo: agentIds[1]
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Agent.deleteMany({});
    await Property.deleteMany({});
    await Lead.deleteMany({});
    console.log('Existing data cleared');

    // Create users
    console.log('Creating users...');
    const createdUsers = await User.create(users);
    console.log(`${createdUsers.length} users created`);

    // Create agents
    console.log('Creating agents...');
    const createdAgents = await Agent.create(agents);
    console.log(`${createdAgents.length} agents created`);

    // Create properties
    console.log('Creating properties...');
    const agentIds = createdAgents.map(agent => agent._id);
    const propertiesData = getPropertiesData(agentIds);
    const createdProperties = await Property.create(propertiesData);
    console.log(`${createdProperties.length} properties created`);

    // Create leads
    console.log('Creating leads...');
    const propertyIds = createdProperties.map(property => property._id);
    const leadsData = getLeadsData(propertyIds, agentIds);
    const createdLeads = await Lead.create(leadsData);
    console.log(`${createdLeads.length} leads created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users: ${createdUsers.length}`);
    console.log(`   Agents: ${createdAgents.length}`);
    console.log(`   Properties: ${createdProperties.length}`);
    console.log(`   Leads: ${createdLeads.length}`);
    console.log('\n🔐 Admin Credentials:');
    console.log(`   Email: ${users[0].email}`);
    console.log(`   Password: ${users[0].password}`);
    console.log('\n⚠️  Please change the admin password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
