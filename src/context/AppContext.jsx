import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

// Premium Mock Restaurants Data
const MOCK_RESTAURANTS = [
  {
    id: 'r1',
    name: 'Burger Craze',
    cuisine: 'Burgers • American • Fast Food',
    rating: 4.8,
    reviewsCount: 382,
    deliveryTime: '15-20 min',
    distance: '1.2 km',
    priceRange: '$',
    coverImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    tags: ['Popular', 'Burgers'],
    promo: 'Free Delivery on orders over $15',
    featured: true,
    menu: [
      {
        id: 'r1-m1',
        name: 'Signature Cheeseburger',
        price: 9.99,
        description: 'Prime Angus beef patty, cheddar cheese, leaf lettuce, vine-ripened tomato, signature burger sauce on a toasted brioche bun.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Single Patty', 'Double Patty (+$3.00)', 'Triple Patty (+$5.00)'],
          extras: ['Extra Cheese (+$1.00)', 'Crispy Bacon (+$1.50)', 'Avocado (+$2.00)', 'Gluten-Free Bun (+$1.00)']
        }
      },
      {
        id: 'r1-m2',
        name: 'Truffle Mushroom Swiss',
        price: 11.49,
        description: 'Flame-grilled patty, sautéed wild mushrooms, Swiss cheese, white truffle aioli, baby arugula.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Standard Size'],
          extras: ['Extra Swiss (+$1.00)', 'Sautéed Onions (+$0.75)']
        }
      },
      {
        id: 'r1-m3',
        name: 'Crispy Avocado Garden Burger',
        price: 10.49,
        description: 'House-made quinoa and black bean patty, crispy fried avocado slice, pepper jack, chipotle spread, alfalfa sprouts.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Standard Size'],
          extras: ['Extra Cheese (+$1.00)', 'Fried Egg (+$1.25)']
        }
      },
      {
        id: 'r1-m4',
        name: 'Loaded Truffle Fries',
        price: 5.99,
        description: 'Crispy thin-cut golden fries tossed in truffle oil, parmesan cheese, and fresh parsley. Served with garlic dip.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Regular', 'Large (+$1.50)'],
          extras: ['Extra Cheese sauce (+$1.25)']
        }
      }
    ]
  },
  {
    id: 'r2',
    name: 'Pizza Bella',
    cuisine: 'Italian • Stone-baked Pizza • Pasta',
    rating: 4.9,
    reviewsCount: 520,
    deliveryTime: '25-30 min',
    distance: '2.5 km',
    priceRange: '$$',
    coverImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    tags: ['Top Rated', 'Pizza'],
    promo: '20% OFF on selected items',
    featured: true,
    menu: [
      {
        id: 'r2-m1',
        name: 'Margherita Classica',
        price: 12.99,
        description: 'San Marzano tomato sauce, fresh buffalo mozzarella, organic basil, extra virgin olive oil drizzle on crust.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Personal 10"', 'Medium 12" (+$4.00)', 'Large 14" (+$7.00)'],
          extras: ['Extra Mozzarella (+$1.50)', 'Gluten Free Crust (+$2.50)', 'Garlic Butter Crust (+$0.75)']
        }
      },
      {
        id: 'r2-m2',
        name: 'Hot Honey Pepperoni',
        price: 15.99,
        description: 'Spicy calabrian salami, pepperoni, mozzarella, parmesan, finished with a generous drizzle of hot chili-infused honey.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Personal 10"', 'Medium 12" (+$4.00)', 'Large 14" (+$7.00)'],
          extras: ['Jalapeños (+$1.00)', 'Extra Pepperoni (+$2.00)']
        }
      },
      {
        id: 'r2-m3',
        name: 'Truffle Mushroom White Pizza',
        price: 16.49,
        description: 'Creamy ricotta base, wild mushrooms, caramelized onions, mozzarella, fresh rosemary, white truffle oil.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Personal 10"', 'Medium 12" (+$4.00)', 'Large 14" (+$7.00)'],
          extras: ['Prosciutto (+$3.00)', 'Arugula (+$1.00)']
        }
      }
    ]
  },
  {
    id: 'r3',
    name: 'Sushi Zen',
    cuisine: 'Japanese • Sushi • Asian',
    rating: 4.7,
    reviewsCount: 245,
    deliveryTime: '30-40 min',
    distance: '3.8 km',
    priceRange: '$$$',
    coverImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
    tags: ['Asian', 'Premium'],
    promo: 'Free Gyoza with orders over $40',
    featured: false,
    menu: [
      {
        id: 'r3-m1',
        name: 'Signature Dragon Roll',
        price: 16.99,
        description: 'Eel and cucumber inside, wrapped with sliced avocado on the outside, topped with tobiko eel sauce.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['8 Pieces', '12 Pieces (+$6.00)'],
          extras: ['Extra Spicy Mayo (+$0.50)', 'Wasabi & Ginger Cup (+$0.50)']
        }
      },
      {
        id: 'r3-m2',
        name: 'Premium Sashimi Platter',
        price: 24.99,
        description: 'Chef\'s selection of 12 pieces of premium fresh fish including Salmon, Tuna, and Yellowtail.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['12 Pieces', '18 Pieces (+$10.00)'],
          extras: ['Extra Salmon (+$4.00)']
        }
      },
      {
        id: 'r3-m3',
        name: 'Crispy Veggie Tempura Roll',
        price: 11.99,
        description: 'Lightly battered sweet potato, asparagus, and zucchini, rolled in roasted sesame seeds.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['8 Pieces'],
          extras: ['Cream Cheese (+$1.00)']
        }
      }
    ]
  },
  {
    id: 'r4',
    name: 'Green & Lean',
    cuisine: 'Salads • Healthy • Organic Bowls',
    rating: 4.6,
    reviewsCount: 198,
    deliveryTime: '20-25 min',
    distance: '1.8 km',
    priceRange: '$$',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    tags: ['Healthy', 'Salads'],
    promo: 'Buy 1 Salad Get 1 Smoothie at 50% Off',
    featured: false,
    menu: [
      {
        id: 'r4-m1',
        name: 'Harvest Quinoa Warm Bowl',
        price: 13.49,
        description: 'Warm quinoa, roasted sweet potatoes, organic baby kale, apples, goat cheese, toasted almonds, balsamic vinaigrette.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Regular Bowl', 'Jumbo Bowl (+$2.50)'],
          extras: ['Grilled Chicken Breast (+$3.00)', 'Organic Smoked Tofu (+$2.00)', 'Extra Goat Cheese (+$1.50)']
        }
      },
      {
        id: 'r4-m2',
        name: 'Zesty Sesame Ahi Poke Bowl',
        price: 15.99,
        description: 'Wild-caught marinated Ahi tuna, edamame, cucumber, shredded carrots, avocado, brown rice, sesame-ginger dressing.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Standard Bowl'],
          extras: ['Extra Avocado (+$2.00)', 'Spicy Sriracha Drizzle (+$0.50)']
        }
      },
      {
        id: 'r4-m3',
        name: 'Green Detox Smoothie',
        price: 6.99,
        description: 'Fresh blended spinach, kale, green apple, ginger, fresh mint, lemon juice, coconut water, and a scoop of organic chia seeds.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587caa9a?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['16 oz', '24 oz (+$2.00)'],
          extras: ['Vegan Protein Powder (+$1.50)', 'Maca Powder (+$1.00)']
        }
      }
    ]
  },
  {
    id: 'r5',
    name: 'Sweet Retreat',
    cuisine: 'Desserts • Bakery • Waffles & Crepes',
    rating: 4.9,
    reviewsCount: 412,
    deliveryTime: '10-15 min',
    distance: '0.9 km',
    priceRange: '$',
    coverImage: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    tags: ['Desserts', 'Top Rated'],
    promo: 'Buy 1 Get 1 Free Waffles',
    featured: true,
    menu: [
      {
        id: 'r5-m1',
        name: 'Belgian Chocolate Waffle',
        price: 8.49,
        description: 'Warm fluffy waffle loaded with fresh strawberries, premium Belgian milk chocolate drizzle, whipped cream, vanilla bean gelato.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1562376502-6f769499c886?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Single Waffle', 'Double Waffle Stack (+$4.00)'],
          extras: ['Extra Chocolate (+$1.00)', 'Crushed Oreos (+$0.75)', 'Warm Caramel (+$1.00)']
        }
      },
      {
        id: 'r5-m2',
        name: 'Strawberry Nutella Crepe',
        price: 7.99,
        description: 'Freshly folded warm crepe stuffed with Nutella hazelnut spread, fresh banana slices, ripe strawberries, dusted with powdered sugar.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Standard size'],
          extras: ['Crushed Hazelnuts (+$0.75)', 'Scoop of Gelato (+$1.50)']
        }
      },
      {
        id: 'r5-m3',
        name: 'Gourmet Red Velvet Cupcake',
        price: 3.99,
        description: 'Classic rich cocoa red velvet cake topped with cream cheese frosting and fine red sugar crystals.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['1 Cupcake', 'Box of 4 (+$10.00)'],
          extras: ['Chocolate flake toppings (+$0.50)']
        }
      }
    ]
  },
  {
    id: 'r6',
    name: 'Spice Route',
    cuisine: 'Indian • Traditional Curry • Halal',
    rating: 4.5,
    reviewsCount: 154,
    deliveryTime: '30-35 min',
    distance: '4.2 km',
    priceRange: '$$',
    coverImage: 'https://images.unsplash.com/photo-1585938338392-50a5d22b7c71?auto=format&fit=crop&w=600&q=80',
    tags: ['Indian'],
    promo: '15% Off Your First Order',
    featured: false,
    menu: [
      {
        id: 'r6-m1',
        name: 'Butter Chicken Masala',
        price: 14.99,
        description: 'Tender tandoori chicken chunks simmered in a smooth, creamy, mildly spiced tomato, butter, and cashew gravy.',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Mild Spice', 'Medium Spice', 'Indian Hot'],
          extras: ['Add Garlic Naan (+$2.50)', 'Extra Gravy (+$2.00)']
        }
      },
      {
        id: 'r6-m2',
        name: 'Paneer Tikka Butter Masala',
        price: 13.99,
        description: 'Grilled cubes of fresh cottage cheese cooked in a rich, buttery, creamy onion-tomato gravy with Indian spices.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1567819125304-9f901c22966d?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['Mild Spice', 'Medium Spice', 'Indian Hot'],
          extras: ['Add Plain Naan (+$1.75)', 'Jeera Rice (+$2.00)']
        }
      },
      {
        id: 'r6-m3',
        name: 'Classic Garlic Naan',
        price: 2.99,
        description: 'Traditional leavened flour bread baked in tandoor clay oven, brushed with melted butter and fresh minced garlic.',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=200&q=80',
        customization: {
          sizes: ['1 Piece', 'Basket of 3 (+$5.00)'],
          extras: ['Add Cheese Stuffing (+$1.50)']
        }
      }
    ]
  }
];

export const AppProvider = ({ children }) => {
  // Navigation & View States
  const [activeView, setActiveView] = useState('dashboard');
  const [activeRestaurant, setActiveRestaurant] = useState(null);
  
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('food-app-theme');
    return saved || 'light';
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'rating', 'time', 'distance'

  // Cart State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('food-app-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Address and Payment state (stored for tracking)
  const [deliveryAddress, setDeliveryAddress] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    landmark: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Order Simulator State
  const [orderStatus, setOrderStatus] = useState('none'); // 'none', 'confirmed', 'preparing', 'delivering', 'arrived'
  const [orderTimeRemaining, setOrderTimeRemaining] = useState(0);
  const [driverPosition, setDriverPosition] = useState({ lat: 12.9715, lng: 77.5945, progress: 0 }); // Bangalore center coords

  // Apply Theme on Body change
  useEffect(() => {
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
    localStorage.setItem('food-app-theme', theme);
  }, [theme]);

  // Sync Cart to local storage
  useEffect(() => {
    localStorage.setItem('food-app-cart', JSON.stringify(cart));
  }, [cart]);

  // Simulated Order Progress Tracker
  useEffect(() => {
    let interval = null;
    if (orderStatus !== 'none' && orderStatus !== 'arrived') {
      interval = setInterval(() => {
        setOrderStatus((current) => {
          if (current === 'confirmed') {
            setOrderTimeRemaining(25);
            return 'preparing';
          }
          if (current === 'preparing') {
            setOrderTimeRemaining(15);
            return 'delivering';
          }
          if (current === 'delivering') {
            setOrderTimeRemaining(0);
            return 'arrived';
          }
          return current;
        });
      }, 12000); // Transitions every 12 seconds
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [orderStatus]);

  // Driver GPS mapping simulation
  useEffect(() => {
    let mapInterval = null;
    if (orderStatus === 'delivering') {
      mapInterval = setInterval(() => {
        setDriverPosition(prev => {
          const newProgress = Math.min(prev.progress + 5, 100);
          // Interpolate coordinate between restaurant and user location
          // Start location offset: restaurant coordinate
          const startLat = 12.9780;
          const startLng = 77.5890;
          const destLat = 12.9690;
          const destLng = 77.6010;
          
          const lat = startLat + ((destLat - startLat) * newProgress) / 100;
          const lng = startLng + ((destLng - startLng) * newProgress) / 100;
          
          if (newProgress >= 100) {
            clearInterval(mapInterval);
          }
          return { lat, lng, progress: newProgress };
        });
        setOrderTimeRemaining(prev => Math.max(prev - 1, 1));
      }, 1000); // Moves driver every second
    } else if (orderStatus === 'preparing') {
      setDriverPosition({ lat: 12.9780, lng: 77.5890, progress: 0 }); // Restaurant position
    }
    return () => {
      if (mapInterval) clearInterval(mapInterval);
    };
  }, [orderStatus]);

  // Navigation controller
  const navigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Restaurant view controller
  const selectRestaurant = (restaurant) => {
    setActiveRestaurant(restaurant);
    navigate('restaurant-detail');
  };

  // Cart operations
  const addToCart = (menuItem, quantity = 1, selectedSize, selectedExtras) => {
    // Generate unique ID based on item selection and configurations
    const configString = `${selectedSize}-${selectedExtras.sort().join(',')}`;
    const cartItemId = `${menuItem.id}-${configString}`;

    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => item.cartItemId === cartItemId);
      
      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        return [...prevCart, {
          cartItemId,
          id: menuItem.id,
          name: menuItem.name,
          basePrice: menuItem.price,
          // Calculate dynamic cost of toppings/extras
          customPrice: calculateCustomPrice(menuItem.price, selectedSize, selectedExtras),
          image: menuItem.image,
          quantity,
          customization: {
            size: selectedSize,
            extras: selectedExtras
          }
        }];
      }
    });

    setIsCartOpen(true);
  };

  const calculateCustomPrice = (base, size, extras) => {
    let total = base;
    if (size) {
      const match = size.match(/\(+\$([0-9.]+)\)/);
      if (match) total += parseFloat(match[1]);
    }
    if (extras && extras.length > 0) {
      extras.forEach(extra => {
        const match = extra.match(/\(+\$([0-9.]+)\)/);
        if (match) total += parseFloat(match[1]);
      });
    }
    return parseFloat(total.toFixed(2));
  };

  const removeFromCart = (cartItemId) => {
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
  };

  const updateCartQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prevCart => prevCart.map(item => 
      item.cartItemId === cartItemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Checkout operations
  const placeOrder = (address) => {
    setDeliveryAddress(address);
    setOrderStatus('confirmed');
    setOrderTimeRemaining(30);
    clearCart();
    navigate('order-status');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Computed Cart metrics
  const cartSubtotal = parseFloat(cart.reduce((sum, item) => sum + (item.customPrice * item.quantity), 0).toFixed(2));
  const deliveryFee = cartSubtotal > 15 ? 0 : 2.99;
  const tax = parseFloat((cartSubtotal * 0.08).toFixed(2)); // 8% tax
  const cartTotal = parseFloat((cartSubtotal + deliveryFee + tax).toFixed(2));
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      restaurants: MOCK_RESTAURANTS,
      activeView,
      activeRestaurant,
      theme,
      searchQuery,
      selectedCategory,
      vegetarianOnly,
      sortBy,
      cart,
      isCartOpen,
      deliveryAddress,
      paymentMethod,
      orderStatus,
      orderTimeRemaining,
      driverPosition,
      cartSubtotal,
      deliveryFee,
      tax,
      cartTotal,
      cartItemsCount,
      
      setSearchQuery,
      setSelectedCategory,
      setVegetarianOnly,
      setSortBy,
      setIsCartOpen,
      setPaymentMethod,
      setOrderStatus,
      
      navigate,
      selectRestaurant,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      placeOrder,
      toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
