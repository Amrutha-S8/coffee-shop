const express = require('express');
const router = express.Router();

const galleryImages = [
  { id: 1, title: 'Fresh Coffee', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600', category: 'coffee' },
  { id: 2, title: 'Latte Art', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600', category: 'coffee' },
  { id: 3, title: 'Coffee Beans', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600', category: 'beans' },
  { id: 4, title: 'Espresso Shot', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600', category: 'coffee' },
  { id: 5, title: 'Cafe Interior', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600', category: 'cafe' },
  { id: 6, title: 'Cold Brew', image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600', category: 'coffee' },
  { id: 7, title: 'Cappuccino', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600', category: 'coffee' },
  { id: 8, title: 'Coffee Shop', image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600', category: 'cafe' },
  { id: 9, title: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', category: 'food' },
  { id: 10, title: 'Iced Coffee', image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600', category: 'coffee' },
  { id: 11, title: 'Latte', image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600', category: 'coffee' },
  { id: 12, title: 'Americano', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600', category: 'coffee' },
  { id: 13, title: 'Frappe', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600', category: 'coffee' },
  { id: 14, title: 'Lemonade', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600', category: 'drinks' },
  { id: 15, title: 'Mojito', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600', category: 'drinks' },
  { id: 16, title: 'Coffee & Cake', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600', category: 'combo' },
  { id: 17, title: 'Breakfast', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600', category: 'combo' },
  { id: 18, title: 'Chocolate Cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', category: 'dessert' },
  { id: 19, title: 'Cheesecake', image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=600', category: 'dessert' },
  { id: 20, title: 'Brownie', image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=600', category: 'dessert' },
  { id: 21, title: 'Classic Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', category: 'food' },
  { id: 22, title: 'Cheese Burger', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600', category: 'food' },
  { id: 23, title: 'French Fries', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600', category: 'food' },
  { id: 24, title: 'Coffee Roasting', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600', category: 'beans' },
  { id: 25, title: 'Barista at Work', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600', category: 'cafe' },
  { id: 26, title: 'Coffee Pour', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600', category: 'coffee' },
  { id: 27, title: 'Cozy Cafe', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600', category: 'cafe' }
];

router.get('/', (req, res) => {
  res.json(galleryImages);
});

module.exports = router;
