const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/epo', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create users
    const users = [
      {
        username: 'admin',
        email: 'admin@epo.com',
        password: 'password',
        role: 'admin',
        fullName: 'Administrator',
        phone: '0800000001'
      },
      {
        username: 'cashier',
        email: 'cashier@epo.com',
        password: 'password',
        role: 'cashier',
        fullName: 'Cashier Staff',
        phone: '0800000002'
      },
      {
        username: 'sale',
        email: 'sale@epo.com',
        password: 'password',
        role: 'sale',
        fullName: 'Sale Staff',
        phone: '0800000003'
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log('✅ Users created successfully');

    // Create products
    const products = [
      {
        name: 'Pad Thai',
        description: 'Traditional Thai stir-fried rice noodles with shrimp, tofu, and peanuts',
        price: 120,
        category: 'food',
        image: 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Pad+Thai',
        available: true,
        preparationTime: 15
      },
      {
        name: 'Tom Yum Soup',
        description: 'Spicy and sour Thai soup with shrimp and mushrooms',
        price: 150,
        category: 'food',
        image: 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Tom+Yum',
        available: true,
        preparationTime: 20
      },
      {
        name: 'Green Curry',
        description: 'Thai green curry with chicken and vegetables',
        price: 140,
        category: 'food',
        image: 'https://via.placeholder.com/300x200/45B7D1/FFFFFF?text=Green+Curry',
        available: true,
        preparationTime: 18
      },
      {
        name: 'Mango Sticky Rice',
        description: 'Sweet mango with coconut sticky rice',
        price: 80,
        category: 'dessert',
        image: 'https://via.placeholder.com/300x200/FFA07A/FFFFFF?text=Mango+Sticky+Rice',
        available: true,
        preparationTime: 5
      },
      {
        name: 'Thai Iced Tea',
        description: 'Sweet and creamy Thai tea with milk',
        price: 45,
        category: 'beverage',
        image: 'https://via.placeholder.com/300x200/FFD93D/000000?text=Thai+Iced+Tea',
        available: true,
        preparationTime: 3
      },
      {
        name: 'Coconut Water',
        description: 'Fresh natural coconut water',
        price: 35,
        category: 'beverage',
        image: 'https://via.placeholder.com/300x200/98D8C8/FFFFFF?text=Coconut+Water',
        available: true,
        preparationTime: 2
      },
      {
        name: 'Spring Rolls',
        description: 'Crispy vegetable spring rolls with sweet chili sauce',
        price: 60,
        category: 'food',
        image: 'https://via.placeholder.com/300x200/F7DC6F/000000?text=Spring+Rolls',
        available: true,
        preparationTime: 10
      },
      {
        name: 'Papaya Salad',
        description: 'Spicy green papaya salad with peanuts and tomatoes',
        price: 90,
        category: 'food',
        image: 'https://via.placeholder.com/300x200/52BE80/FFFFFF?text=Papaya+Salad',
        available: true,
        preparationTime: 12
      }
    ];

    await Product.insertMany(products);
    console.log('✅ Products created successfully');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('Admin: admin / password');
    console.log('Cashier: cashier / password');
    console.log('Sale: sale / password');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedData();
