export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  isPopular: boolean;
  rating: number;
}

export const MENU_ITEMS: MenuItem[] = [
  // HOT COFFEE
  {
    id: "hc-1",
    name: "Espresso",
    description: "A rich, intense shot of pure espresso coffee, brewed under pressure.",
    price: 30,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1510707577719-ee7c14d51634?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "hc-2",
    name: "Americano",
    description: "Espresso shots topped with hot water, creating a light layer of crema.",
    price: 40,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.4
  },
  {
    id: "hc-3",
    name: "Hot Cappuccino",
    description: "An espresso-based coffee drink prepared with double espresso and steamed milk foam.",
    price: 50,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },
  {
    id: "hc-4",
    name: "Double Espresso",
    description: "A double shot of espresso, delivering a concentrated bold coffee flavor.",
    price: 60,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1579888944880-d98341148733?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "hc-5",
    name: "Cafe Latte",
    description: "A smooth espresso blended with steamed milk and a light layer of foam.",
    price: 70,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "hc-6",
    name: "Hazelnut Coffee",
    description: "Classic espresso with steamed milk and a rich, toasted hazelnut syrup flavor.",
    price: 70,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },
  {
    id: "hc-7",
    name: "Vanilla Coffee",
    description: "A creamy cup of hot coffee sweetened with a gentle hint of natural vanilla.",
    price: 70,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "hc-8",
    name: "Butterscotch Coffee",
    description: "A buttery and sweet butterscotch-infused espresso with hot steamed milk.",
    price: 80,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "hc-9",
    name: "Caramel Coffee",
    description: "Decadent caramel drizzle mixed with rich espresso and velvet microfoam.",
    price: 90,
    category: "☕ Hot Coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },

  // COLD COFFEE
  {
    id: "cc-1",
    name: "Cafe Freddo",
    description: "A classic Greek style iced coffee shaken until icy cold and super frothy.",
    price: 70,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.4
  },
  {
    id: "cc-2",
    name: "Brownie Cold Coffee",
    description: "Rich cold coffee blended with a whole gooey chocolate brownie and topped with chocolate sauce.",
    price: 80,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },
  {
    id: "cc-3",
    name: "Oreo Cold Coffee",
    description: "Creamy iced coffee blended with crunchy Oreo cookies and topped with cookie crumbs.",
    price: 80,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.7
  },
  {
    id: "cc-4",
    name: "Irish Cold Coffee",
    description: "Creamy cold brew infused with a premium non-alcoholic Irish cream syrup flavor.",
    price: 75,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "cc-5",
    name: "Vanilla Cold Coffee",
    description: "The classic vanilla shake merged with espresso, chilled to perfection.",
    price: 75,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "cc-6",
    name: "Butterscotch Cold Coffee",
    description: "Butterscotch sauce blended into classic cold coffee, offering a caramelized crunch.",
    price: 80,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "cc-7",
    name: "Chocolate Cold Coffee",
    description: "Double chocolate fudge blended with cold espresso shot and creamy milk.",
    price: 90,
    category: "🧊 Cold Coffee",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },

  // LATTE
  {
    id: "lt-1",
    name: "Ice Latte",
    description: "Chilled milk poured over double espresso shots and topped with ice cubes.",
    price: 50,
    category: "🥛 Latte",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "lt-2",
    name: "Hot Latte",
    description: "Warm espresso combined with smooth steamed milk and a thin layer of foam.",
    price: 60,
    category: "🥛 Latte",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "lt-3",
    name: "Chocolate Latte",
    description: "An espresso drink with rich cocoa powder, steamed milk, and chocolate swirls.",
    price: 70,
    category: "🥛 Latte",
    image: "https://images.unsplash.com/photo-1607681034540-2c46cc71896d?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },

  // ICE TEA
  {
    id: "it-1",
    name: "Lemon Ice Tea",
    description: "Refreshing black tea brewed with fresh lemon juice, mint leaves, and ice.",
    price: 50,
    category: "🍋 Ice Tea",
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },
  {
    id: "it-2",
    name: "Peach Ice Tea",
    description: "A cooling summer specialty brewed with sweet peach puree and fresh mint.",
    price: 50,
    category: "🍋 Ice Tea",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },

  // DALGONA CREAMY
  {
    id: "dg-1",
    name: "Dalgona Creamy",
    description: "Fluffy, whipped coffee cream spooned over ice-cold milk.",
    price: 80,
    category: "🍦 Dalgona Creamy",
    image: "https://images.unsplash.com/photo-1594911774802-8822a707caff?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },
  {
    id: "dg-2",
    name: "Dalgona Choco",
    description: "Creamy whipped chocolate fluff resting on a bed of sweet chilled milk.",
    price: 90,
    category: "🍦 Dalgona Creamy",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "dg-3",
    name: "Dalgona Kiwi",
    description: "A fruity twist on the Dalgona style with a whipped kiwi cream atop cold milk.",
    price: 90,
    category: "🍦 Dalgona Creamy",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.2
  },
  {
    id: "dg-4",
    name: "Mint Ice Creamy",
    description: "Chilled milk topped with fresh whipped mint-infused coffee cream and chocolate shavings.",
    price: 100,
    category: "🍦 Dalgona Creamy",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },

  // SHAKES
  {
    id: "sh-1",
    name: "Chocolate Shake",
    description: "Creamy shake blended with rich Belgian chocolate ice cream and hot fudge.",
    price: 90,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "sh-2",
    name: "KitKat Shake",
    description: "Crunchy KitKat bars blended with vanilla ice cream and topped with wafer bits.",
    price: 110,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },
  {
    id: "sh-3",
    name: "Oreo Shake",
    description: "A thick vanilla-based milkshake filled to the brim with crushed Oreos and cream.",
    price: 110,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },
  {
    id: "sh-4",
    name: "Chocolate Nutella Shake",
    description: "Heavenly Nutella blended with rich chocolate milk, vanilla ice cream, and hazelnuts.",
    price: 110,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1534706936160-d5ee67737049?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },
  {
    id: "sh-5",
    name: "Mint Mango Shake",
    description: "An exotic tropical blend of sweet Alphonso mangoes with a refreshing hint of mint.",
    price: 120,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1483919483177-d1a2829b1395?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "sh-6",
    name: "Date Brownie Shake",
    description: "Nutritious sweet dates blended with dark chocolate brownie and ice cream.",
    price: 130,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },
  {
    id: "sh-7",
    name: "Strawberry Mint Shake",
    description: "Fresh red strawberries blended with sweet cream and refreshing spearmint.",
    price: 130,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "sh-8",
    name: "Virgin Pina Colada",
    description: "Classic tropical mocktail with pineapple juice, sweet coconut cream, and crushed ice.",
    price: 130,
    category: "🥤 Shakes",
    image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },

  // PIZZA
  {
    id: "pz-1",
    name: "Classic Margherita Pizza",
    description: "Thin crust pizza topped with tangy tomato sauce, fresh buffalo mozzarella, and aromatic basil.",
    price: 180,
    category: "🍕 Pizza",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },
  {
    id: "pz-2",
    name: "Veg Supreme Pizza",
    description: "Overloaded with onions, capsicum, tomatoes, mushrooms, black olives, and jalapenos.",
    price: 220,
    category: "🍕 Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.6
  },
  {
    id: "pz-3",
    name: "Paneer Tikka Pizza",
    description: "Tandoori marinated paneer cubes, capsicum, red onion, and fresh coriander over mozzarella.",
    price: 240,
    category: "🍕 Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },
  {
    id: "pz-4",
    name: "Brewtopia Special Pizza",
    description: "Our signature pizza loaded with double cheese, exotic veggies, sweet corn, and a drizzle of pesto.",
    price: 260,
    category: "🍕 Pizza",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },

  // PASTA
  {
    id: "ps-1",
    name: "Alfredo White Sauce Pasta",
    description: "Penne pasta tossed in a rich, velvety white sauce made from fresh cream, butter, and parmesan.",
    price: 160,
    category: "🍝 Pasta",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },
  {
    id: "ps-2",
    name: "Arrabbiata Red Sauce Pasta",
    description: "Penne cooked in a spicy tomato sauce infused with garlic, chili flakes, and extra virgin olive oil.",
    price: 150,
    category: "🍝 Pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "ps-3",
    name: "Creamy Pink Sauce Pasta",
    description: "The perfect harmony of rich alfredo cream and robust, tangy red arrabbiata sauce.",
    price: 170,
    category: "🍝 Pasta",
    image: "https://images.unsplash.com/photo-1563379971899-660589a01cc3?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },

  // SANDWICHES
  {
    id: "sw-1",
    name: "Veg Grilled Sandwich",
    description: "Classic Mumbai style grilled sandwich with potatoes, cucumber, tomato, green chutney, and cheese.",
    price: 80,
    category: "🥪 Sandwiches",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.4
  },
  {
    id: "sw-2",
    name: "Cheese Corn Toast",
    description: "Toasted bread topped with sweet golden corn kernels, mixed herbs, and loaded mozzarella cheese.",
    price: 90,
    category: "🥪 Sandwiches",
    image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.6
  },
  {
    id: "sw-3",
    name: "Paneer Tikka Sandwich",
    description: "Grilled multi-grain bread stuffed with spicy tandoori paneer filling and mint mayo.",
    price: 110,
    category: "🥪 Sandwiches",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },

  // BURGERS
  {
    id: "bg-1",
    name: "Classic Veg Burger",
    description: "Crispy potato and pea patty with fresh lettuce, tomato, onion, and signature burger sauce.",
    price: 80,
    category: "🍔 Burgers",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: "bg-2",
    name: "Loaded Cheese Burger",
    description: "Our signature patty topped with a thick slice of cheddar cheese, gherkins, and burger dressing.",
    price: 100,
    category: "🍔 Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },
  {
    id: "bg-3",
    name: "Spicy Paneer Burger",
    description: "A thick crispy fried paneer patty glazed with hot sauce, jalapenos, and spicy mayo.",
    price: 120,
    category: "🍔 Burgers",
    image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },

  // SNACKS
  {
    id: "sk-1",
    name: "Classic French Fries",
    description: "Golden and crispy shoestring potatoes lightly salted to perfection.",
    price: 70,
    category: "🍟 Snacks",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: false,
    rating: 4.4
  },
  {
    id: "sk-2",
    name: "Peri Peri Fries",
    description: "Crispy fries tossed in our signature hot and tangy African Peri-Peri spice dust.",
    price: 80,
    category: "🍟 Snacks",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.7
  },
  {
    id: "sk-3",
    name: "Cheese Garlic Bread",
    description: "Artisan bread slices smeared with garlic butter, topped with herbs and melted mozzarella.",
    price: 100,
    category: "🍟 Snacks",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  },

  // DESSERTS
  {
    id: "ds-1",
    name: "Warm Choco Lava Cake",
    description: "Oven fresh chocolate sponge cake oozing with a warm liquid chocolate center.",
    price: 90,
    category: "🍰 Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },
  {
    id: "ds-2",
    name: "Sizzling Brownie with Ice Cream",
    description: "A hot chocolate brownie on a sizzler plate, topped with rich vanilla ice cream and hot chocolate fudge.",
    price: 130,
    category: "🍰 Desserts",
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.9
  },
  {
    id: "ds-3",
    name: "Blueberry Cheesecake Slice",
    description: "New York style cheesecake slice with graham cracker crust and a sweet blueberry compote.",
    price: 140,
    category: "🍰 Desserts",
    image: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=500&auto=format&fit=crop&q=60",
    isVeg: true,
    isPopular: true,
    rating: 4.8
  }
];
