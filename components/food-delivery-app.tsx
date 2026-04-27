"use client";

import { useState } from "react";
import {
  Home,
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  Bell,
  Star,
  Clock,
  ChevronRight,
  Plus,
  Minus,
  ArrowLeft,
  Filter,
  Bike,
  CreditCard,
  CheckCircle2,
} from "lucide-react";

// Types
type Screen =
  | "home"
  | "search"
  | "restaurant"
  | "cart"
  | "checkout"
  | "tracking"
  | "profile"
  | "favorites";

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  restaurant: string;
  category: string;
}

interface CartItem extends FoodItem {
  quantity: number;
}

// Sample Data
const categories = [
  { id: 1, name: "Pizza", icon: "🍕", color: "bg-red-100" },
  { id: 2, name: "Burger", icon: "🍔", color: "bg-amber-100" },
  { id: 3, name: "Sushi", icon: "🍱", color: "bg-blue-100" },
  { id: 4, name: "Pasta", icon: "🍝", color: "bg-yellow-100" },
  { id: 5, name: "Salad", icon: "🥗", color: "bg-green-100" },
  { id: 6, name: "Dessert", icon: "🍰", color: "bg-pink-100" },
];

const restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    rating: 4.8,
    deliveryTime: "20-30 min",
    deliveryFee: "Free",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    cuisine: "Italian",
  },
  {
    id: 2,
    name: "Burger Hub",
    rating: 4.6,
    deliveryTime: "15-25 min",
    deliveryFee: "$2.99",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    cuisine: "American",
  },
  {
    id: 3,
    name: "Sushi Master",
    rating: 4.9,
    deliveryTime: "25-35 min",
    deliveryFee: "$3.99",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
    cuisine: "Japanese",
  },
];

const popularFoods: FoodItem[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella, basil",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=400&fit=crop",
    rating: 4.8,
    restaurant: "Pizza Palace",
    category: "Pizza",
  },
  {
    id: 2,
    name: "Classic Burger",
    description: "Beef patty, cheese, lettuce, tomato",
    price: 9.99,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop",
    rating: 4.6,
    restaurant: "Burger Hub",
    category: "Burger",
  },
  {
    id: 3,
    name: "Salmon Sushi Roll",
    description: "Fresh salmon, avocado, cucumber",
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=400&fit=crop",
    rating: 4.9,
    restaurant: "Sushi Master",
    category: "Sushi",
  },
  {
    id: 4,
    name: "Caesar Salad",
    description: "Romaine, parmesan, croutons",
    price: 8.99,
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=400&fit=crop",
    rating: 4.5,
    restaurant: "Green Kitchen",
    category: "Salad",
  },
  {
    id: 5,
    name: "Pepperoni Pizza",
    description: "Spicy pepperoni, mozzarella, tomato sauce",
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=400&fit=crop",
    rating: 4.7,
    restaurant: "Pizza Palace",
    category: "Pizza",
  },
  {
    id: 6,
    name: "Chocolate Cake",
    description: "Rich chocolate layers with ganache",
    price: 6.99,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
    rating: 4.8,
    restaurant: "Sweet Treats",
    category: "Dessert",
  },
];

export default function FoodDeliveryApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const addToCart = (item: FoodItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing && existing.quantity > 1) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prev.filter((i) => i.id !== id);
    });
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredFoods = popularFoods.filter((food) => {
    const matchesSearch =
      food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.restaurant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory
      ? food.category === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  // Navigation Component
  const BottomNav = () => (
    <nav className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-2 rounded-b-3xl">
      <div className="flex items-center justify-around">
        {[
          { icon: Home, label: "Home", screen: "home" as Screen },
          { icon: Search, label: "Search", screen: "search" as Screen },
          { icon: Heart, label: "Favorites", screen: "favorites" as Screen },
          { icon: ShoppingCart, label: "Cart", screen: "cart" as Screen },
          { icon: User, label: "Profile", screen: "profile" as Screen },
        ].map(({ icon: Icon, label, screen }) => (
          <button
            key={screen}
            onClick={() => setCurrentScreen(screen)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
              currentScreen === screen
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <div className="relative">
              <Icon className="w-6 h-6" />
              {screen === "cart" && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );

  // Header Component
  const Header = ({ title, showBack = false }: { title?: string; showBack?: boolean }) => (
    <header className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm px-4 py-3 border-b border-border">
      <div className="flex items-center justify-between">
        {showBack ? (
          <button
            onClick={() => setCurrentScreen("home")}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Deliver to</p>
              <p className="text-sm font-semibold">Home, 123 Main St</p>
            </div>
          </div>
        )}
        {title && <h1 className="text-lg font-bold">{title}</h1>}
        <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
        </button>
      </div>
    </header>
  );

  // Home Screen
  const HomeScreen = () => (
    <div className="pb-24">
      <Header />

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div
          className="flex items-center gap-3 bg-secondary rounded-2xl px-4 py-3 cursor-pointer"
          onClick={() => setCurrentScreen("search")}
        >
          <Search className="w-5 h-5 text-muted-foreground" />
          <span className="text-muted-foreground">Search for food...</span>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="px-4 py-2">
        <div className="relative bg-gradient-to-r from-primary to-red-400 rounded-3xl p-5 overflow-hidden">
          <div className="relative z-10">
            <p className="text-primary-foreground/80 text-sm">Special Offer</p>
            <h2 className="text-primary-foreground text-2xl font-bold mt-1">
              30% OFF
            </h2>
            <p className="text-primary-foreground/90 text-sm mt-1">
              On your first order
            </p>
            <button className="mt-3 bg-card text-foreground px-4 py-2 rounded-full text-sm font-semibold">
              Order Now
            </button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20">
            <div className="w-40 h-40 bg-white/30 rounded-full -mr-10 -mt-10" />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold">Categories</h3>
          <button className="text-primary text-sm font-medium">See All</button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(
                  selectedCategory === cat.name ? null : cat.name
                );
                setCurrentScreen("search");
              }}
              className={`flex flex-col items-center gap-2 min-w-[72px] p-3 rounded-2xl transition-all ${
                selectedCategory === cat.name
                  ? "bg-primary text-primary-foreground"
                  : cat.color
              }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs font-medium">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Restaurants */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold">Popular Restaurants</h3>
          <button className="text-primary text-sm font-medium">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="min-w-[220px] bg-card rounded-2xl overflow-hidden shadow-sm border border-border"
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-28 object-cover"
              />
              <div className="p-3">
                <h4 className="font-semibold">{restaurant.name}</h4>
                <p className="text-xs text-muted-foreground">
                  {restaurant.cuisine}
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    {restaurant.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    {restaurant.deliveryTime}
                  </span>
                  <span className="text-primary font-medium">
                    {restaurant.deliveryFee}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Foods */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold">Popular Foods</h3>
          <button className="text-primary text-sm font-medium">See All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {popularFoods.slice(0, 4).map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </div>
  );

  // Food Card Component
  const FoodCard = ({ food }: { food: FoodItem }) => (
    <div
      className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border cursor-pointer"
      onClick={() => {
        setSelectedFood(food);
        setCurrentScreen("restaurant");
      }}
    >
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-28 object-cover"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(food.id);
          }}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center ${
            favorites.includes(food.id)
              ? "bg-primary text-primary-foreground"
              : "bg-card/80 text-foreground"
          }`}
        >
          <Heart
            className={`w-4 h-4 ${favorites.includes(food.id) ? "fill-current" : ""}`}
          />
        </button>
      </div>
      <div className="p-3">
        <h4 className="font-semibold text-sm truncate">{food.name}</h4>
        <p className="text-xs text-muted-foreground truncate">
          {food.restaurant}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-primary font-bold">${food.price}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(food);
            }}
            className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  // Search Screen
  const SearchScreen = () => (
    <div className="pb-24">
      <Header title="Search" showBack />

      {/* Search Input */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3 bg-secondary rounded-2xl px-4 py-3">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for food..."
              className="flex-1 bg-transparent outline-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
          <button className="w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Category Chips */}
      <div className="px-4 py-2">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              !selectedCategory
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-foreground"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === cat.name ? null : cat.name
                )
              }
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.name
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 py-4">
        <p className="text-sm text-muted-foreground mb-3">
          {filteredFoods.length} results found
        </p>
        <div className="grid grid-cols-2 gap-4">
          {filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </div>
  );

  // Restaurant/Food Detail Screen
  const RestaurantScreen = () => {
    if (!selectedFood) return null;

    return (
      <div className="pb-24">
        {/* Hero Image */}
        <div className="relative">
          <img
            src={selectedFood.image}
            alt={selectedFood.name}
            className="w-full h-64 object-cover"
          />
          <button
            onClick={() => setCurrentScreen("home")}
            className="absolute top-4 left-4 w-10 h-10 bg-card/90 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => toggleFavorite(selectedFood.id)}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center ${
              favorites.includes(selectedFood.id)
                ? "bg-primary text-primary-foreground"
                : "bg-card/90 text-foreground"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${favorites.includes(selectedFood.id) ? "fill-current" : ""}`}
            />
          </button>
        </div>

        {/* Details */}
        <div className="px-4 py-4 -mt-6 bg-card rounded-t-3xl relative">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{selectedFood.name}</h1>
              <p className="text-muted-foreground">{selectedFood.restaurant}</p>
            </div>
            <div className="flex items-center gap-1 bg-amber-100 px-3 py-1 rounded-full">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-sm font-semibold">{selectedFood.rating}</span>
            </div>
          </div>

          <p className="mt-4 text-muted-foreground">{selectedFood.description}</p>

          <div className="flex items-center gap-4 mt-4 py-4 border-t border-b border-border">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">20-30 min</span>
            </div>
            <div className="flex items-center gap-2">
              <Bike className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Free delivery</span>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mt-4">
            <h3 className="font-semibold mb-3">Ingredients</h3>
            <div className="flex gap-3">
              {["🍅", "🧀", "🌿", "🧄"].map((ingredient, i) => (
                <div
                  key={i}
                  className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center text-2xl"
                >
                  {ingredient}
                </div>
              ))}
            </div>
          </div>

          {/* Similar Items */}
          <div className="mt-6">
            <h3 className="font-semibold mb-3">You might also like</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar">
              {popularFoods
                .filter((f) => f.id !== selectedFood.id)
                .slice(0, 3)
                .map((food) => (
                  <div
                    key={food.id}
                    className="min-w-[140px] bg-secondary rounded-2xl p-3 cursor-pointer"
                    onClick={() => setSelectedFood(food)}
                  >
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-full h-20 object-cover rounded-xl"
                    />
                    <p className="text-sm font-medium mt-2 truncate">{food.name}</p>
                    <p className="text-primary font-bold text-sm">${food.price}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className="fixed bottom-20 left-0 right-0 px-4 max-w-md mx-auto">
          <div className="flex items-center gap-4 bg-card p-4 rounded-2xl shadow-lg border border-border">
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-2xl font-bold text-primary">${selectedFood.price}</p>
            </div>
            <button
              onClick={() => {
                addToCart(selectedFood);
                setCurrentScreen("cart");
              }}
              className="flex-1 bg-primary text-primary-foreground py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Cart Screen
  const CartScreen = () => (
    <div className="pb-24">
      <Header title="My Cart" showBack />

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">Your cart is empty</h3>
          <p className="text-muted-foreground text-center mt-2">
            Add some delicious items to your cart
          </p>
          <button
            onClick={() => setCurrentScreen("home")}
            className="mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-semibold"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <>
          <div className="px-4 py-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-card p-3 rounded-2xl mb-3 border border-border"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-xs text-muted-foreground">{item.restaurant}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-primary font-bold">${item.price}</span>
                    <div className="flex items-center gap-3 bg-secondary rounded-full px-2 py-1">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-6 h-6 rounded-full bg-card flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-medium w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => addToCart(item)}
                        className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="px-4 py-4 border-t border-border">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span>${(cartTotal * 0.1).toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border font-bold text-base">
                <span>Total</span>
                <span className="text-primary">${(cartTotal * 1.1).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Checkout Button */}
          <div className="px-4 py-4">
            <button
              onClick={() => setCurrentScreen("checkout")}
              className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
            >
              Proceed to Checkout
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  );

  // Checkout Screen
  const CheckoutScreen = () => (
    <div className="pb-24">
      <Header title="Checkout" showBack />

      <div className="px-4 py-4 space-y-4">
        {/* Delivery Address */}
        <div className="bg-card p-4 rounded-2xl border border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Delivery Address</h3>
            <button className="text-primary text-sm font-medium">Change</button>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Home</p>
              <p className="text-sm text-muted-foreground">
                123 Main Street, Apt 4B, New York
              </p>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-card p-4 rounded-2xl border border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Payment Method</h3>
            <button className="text-primary text-sm font-medium">Change</button>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium">Visa **** 4242</p>
              <p className="text-sm text-muted-foreground">Expires 12/25</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-card p-4 rounded-2xl border border-border">
          <h3 className="font-semibold mb-3">Order Items ({cartCount})</h3>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between py-2">
              <span className="text-muted-foreground">
                {item.quantity}x {item.name}
              </span>
              <span className="font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="bg-card p-4 rounded-2xl border border-border">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Total Payment</span>
            <span className="text-2xl font-bold text-primary">
              ${(cartTotal * 1.1).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Place Order Button */}
        <button
          onClick={() => setCurrentScreen("tracking")}
          className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
        >
          Place Order
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  // Order Tracking Screen
  const TrackingScreen = () => (
    <div className="pb-24">
      <Header title="Order Tracking" showBack />

      <div className="px-4 py-6">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold">Order Confirmed!</h2>
          <p className="text-muted-foreground mt-1">
            Your order #12345 has been placed
          </p>
        </div>

        {/* Delivery Progress */}
        <div className="bg-card p-4 rounded-2xl border border-border mb-4">
          <h3 className="font-semibold mb-4">Delivery Status</h3>
          <div className="space-y-4">
            {[
              { label: "Order Placed", time: "10:30 AM", done: true },
              { label: "Preparing", time: "10:35 AM", done: true },
              { label: "On the Way", time: "10:50 AM", done: false, active: true },
              { label: "Delivered", time: "~11:00 AM", done: false },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.done
                      ? "bg-green-100 text-green-600"
                      : step.active
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {step.done ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : step.active ? (
                    <Bike className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{i + 1}</span>
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{step.label}</p>
                  <p className="text-sm text-muted-foreground">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Info */}
        <div className="bg-card p-4 rounded-2xl border border-border">
          <h3 className="font-semibold mb-3">Your Driver</h3>
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
              alt="Driver"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="font-medium">John Smith</p>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-sm">4.9 (500+ deliveries)</span>
              </div>
            </div>
            <button className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Back to Home */}
        <button
          onClick={() => {
            setCart([]);
            setCurrentScreen("home");
          }}
          className="w-full mt-6 bg-secondary text-foreground py-4 rounded-2xl font-semibold"
        >
          Back to Home
        </button>
      </div>
    </div>
  );

  // Favorites Screen
  const FavoritesScreen = () => {
    const favoriteFoods = popularFoods.filter((f) => favorites.includes(f.id));

    return (
      <div className="pb-24">
        <Header title="Favorites" showBack />

        {favoriteFoods.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4">
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-4">
              <Heart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No favorites yet</h3>
            <p className="text-muted-foreground text-center mt-2">
              Save your favorite items for quick access
            </p>
            <button
              onClick={() => setCurrentScreen("home")}
              className="mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-semibold"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="px-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              {favoriteFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Profile Screen
  const ProfileScreen = () => (
    <div className="pb-24">
      <Header title="Profile" showBack />

      <div className="px-4 py-6">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover mb-3"
          />
          <h2 className="text-xl font-bold">John Doe</h2>
          <p className="text-muted-foreground">john.doe@email.com</p>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {[
            { icon: User, label: "Edit Profile" },
            { icon: MapPin, label: "My Addresses" },
            { icon: CreditCard, label: "Payment Methods" },
            { icon: Bell, label: "Notifications" },
            { icon: Heart, label: "Favorites", action: () => setCurrentScreen("favorites") },
            { icon: ShoppingCart, label: "Order History" },
          ].map(({ icon: Icon, label, action }) => (
            <button
              key={label}
              onClick={action}
              className="w-full flex items-center gap-4 p-4 bg-card rounded-2xl border border-border"
            >
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <span className="flex-1 text-left font-medium">{label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button className="w-full mt-6 bg-red-50 text-red-600 py-4 rounded-2xl font-semibold">
          Log Out
        </button>
      </div>
    </div>
  );

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen />;
      case "search":
        return <SearchScreen />;
      case "restaurant":
        return <RestaurantScreen />;
      case "cart":
        return <CartScreen />;
      case "checkout":
        return <CheckoutScreen />;
      case "tracking":
        return <TrackingScreen />;
      case "favorites":
        return <FavoritesScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-background min-h-[90vh] rounded-3xl shadow-2xl overflow-hidden relative">
        <div className="h-full overflow-y-auto">
          {renderScreen()}
        </div>
        <BottomNav />
      </div>
    </div>
  );
}
