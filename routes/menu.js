const express = require('express');
const router = express.Router();

const menuItems = [
  { id: 1, name: 'Espresso', category: 'Hot Beverages', description: 'Strong and bold', price: 120, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400' },
  { id: 2, name: 'Cappuccino', category: 'Hot Beverages', description: 'Creamy and smooth', price: 150, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
  { id: 3, name: 'Latte', category: 'Hot Beverages', description: 'Mild and milky', price: 160, image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400' },
  { id: 4, name: 'Americano', category: 'Hot Beverages', description: 'Classic black coffee', price: 130, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
  { id: 18, name: 'Mocha', category: 'Hot Beverages', description: 'Chocolate coffee blend', price: 170, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400' },
  { id: 19, name: 'Flat White', category: 'Hot Beverages', description: 'Velvety microfoam', price: 155, image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400' },
  { id: 5, name: 'Iced Coffee', category: 'Cold Beverages', description: 'Refreshing cold brew', price: 140, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400' },
  { id: 6, name: 'Cold Brew', category: 'Cold Beverages', description: 'Smooth and rich', price: 170, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  { id: 7, name: 'Frappe', category: 'Cold Beverages', description: 'Blended perfection', price: 180, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' },
  { id: 20, name: 'Iced Latte', category: 'Cold Beverages', description: 'Chilled creamy delight', price: 165, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400' },
  { id: 21, name: 'Iced Mocha', category: 'Cold Beverages', description: 'Cold chocolate coffee', price: 185, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  { id: 8, name: 'Lemonade', category: 'Refreshment', description: 'Fresh and tangy', price: 100, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400' },
  { id: 9, name: 'Mojito', category: 'Refreshment', description: 'Minty fresh', price: 120, image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400' },
  { id: 22, name: 'Fresh Juice', category: 'Refreshment', description: 'Seasonal fruit juice', price: 110, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400' },
  { id: 23, name: 'Smoothie', category: 'Refreshment', description: 'Healthy fruit blend', price: 130, image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400' },
  { id: 10, name: 'Coffee + Cake', category: 'Special Combos', description: 'Perfect pair', price: 250, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400' },
  { id: 11, name: 'Breakfast Combo', category: 'Special Combos', description: 'Coffee + Sandwich', price: 280, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400' },
  { id: 12, name: 'Chocolate Cake', category: 'Dessert', description: 'Rich and moist', price: 150, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
  { id: 13, name: 'Cheesecake', category: 'Dessert', description: 'Creamy delight', price: 180, image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400' },
  { id: 14, name: 'Brownie', category: 'Dessert', description: 'Fudgy goodness', price: 120, image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400' },
  { id: 24, name: 'Tiramisu', category: 'Dessert', description: 'Italian coffee dessert', price: 200, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
  { id: 25, name: 'Croissant', category: 'Dessert', description: 'Buttery and flaky', price: 90, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: 26, name: 'Muffin', category: 'Dessert', description: 'Freshly baked', price: 80, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400' },
  { id: 15, name: 'Classic Burger', category: 'Burger & French Fries', description: 'Juicy beef patty', price: 200, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: 16, name: 'Cheese Burger', category: 'Burger & French Fries', description: 'Extra cheesy', price: 220, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400' },
  { id: 17, name: 'French Fries', category: 'Burger & French Fries', description: 'Crispy and golden', price: 100, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' }
];

router.get('/', (req, res) => {
  res.json(menuItems);
});

router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const items = menuItems.filter(item => item.category === category);
  res.json(items);
});

router.get('/:id', (req, res) => {
  const item = menuItems.find(i => i.id === parseInt(req.params.id));
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

module.exports = router;
