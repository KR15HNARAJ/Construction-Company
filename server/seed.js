const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const sampleProjects = [
  {
    title: 'Modern Family Villa',
    description: 'A beautiful 4-bedroom modern villa with state-of-the-art amenities, spacious living areas, and a stunning backyard pool. Built with premium materials and sustainable design principles.',
    category: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800'
    ]
  },
  {
    title: 'Downtown Office Complex',
    description: 'A state-of-the-art 15-story office building in the heart of downtown. Features modern workspace design, energy-efficient systems, and premium finishes throughout.',
    category: 'Commercial',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'
    ]
  },
  {
    title: 'Luxury Kitchen Remodel',
    description: 'Complete kitchen transformation with custom cabinetry, marble countertops, professional-grade appliances, and designer lighting. A perfect blend of functionality and elegance.',
    category: 'Renovation',
    images: [
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'
    ]
  },
  {
    title: 'Boutique Retail Store',
    description: 'Contemporary retail space design with custom fixtures, innovative lighting, and premium finishes. Created to enhance customer experience and showcase products beautifully.',
    category: 'Commercial',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800'
    ]
  },
  {
    title: 'Coastal Beach House',
    description: 'Stunning beachfront property with panoramic ocean views, open-concept living, floor-to-ceiling windows, and luxurious outdoor entertainment areas.',
    category: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'
    ]
  },
  {
    title: 'Executive Office Interior',
    description: 'Sophisticated executive office design featuring custom woodwork, premium materials, integrated technology, and a layout optimized for productivity and client meetings.',
    category: 'Interior',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'
    ]
  },
  {
    title: 'Historic Home Restoration',
    description: 'Careful restoration of a 1920s historic home, preserving original architectural details while modernizing systems and adding contemporary amenities.',
    category: 'Renovation',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800'
    ]
  },
  {
    title: 'Contemporary Living Space',
    description: 'Modern interior design featuring minimalist aesthetics, custom furniture, artistic lighting, and a cohesive color palette that creates a warm and inviting atmosphere.',
    category: 'Interior',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800'
    ]
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing projects
    await Project.deleteMany({});
    console.log('Cleared existing projects');

    // Insert sample projects
    await Project.insertMany(sampleProjects);
    console.log('Sample projects added successfully');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();