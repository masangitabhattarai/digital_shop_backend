require('./config/dotenv');
const app = require('./app');

// Models (for table auto-creation)
const User = require('./models/User.model');
const Product = require('./models/Product.model');
const Customer = require('./models/Customer.model');
const Order = require('./models/Order.model');
const OrderItem = require('./models/OrderItem.model');
const Payment = require('./models/Payment.model');
const Report = require('./models/Report.model');

const PORT = process.env.PORT || 3000;

async function initDB() {
  // Create tables in dependency order
  await User.createTable();
  await Product.createTable();
  await Customer.createTable();
  await Order.createTable();
  await OrderItem.createTable();
  await Payment.createTable();
  await Report.createTable();
  console.log('✅ All tables initialized.');
}

initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Failed to initialize DB:', err.message);
    process.exit(1);
  });
