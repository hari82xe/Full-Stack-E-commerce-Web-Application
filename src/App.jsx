import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  createOrder,
  getMyOrders,
  cancelOrder,
  getUserProfile,
  updateUserProfile
} from "./services/api";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    rating: 4.8,
    description: "Enjoy immersive sound and comfortable listening with these premium wireless headphones."
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 1999,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    rating: 4.6,
    description: "A stylish smartwatch for tracking your daily activities and notifications."
  },
  {
    id: 3,
    name: "Running Sneakers",
    category: "Fashion",
    price: 1799,
    oldPrice: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    rating: 4.7,
    description: "Lightweight sneakers designed for everyday comfort and active lifestyles."
  },
  {
    id: 4,
    name: "Premium Backpack",
    category: "Fashion",
    price: 1299,
    oldPrice: 1899,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    rating: 4.5,
    description: "A spacious and practical backpack for college, work and travel."
  },
  {
    id: 5,
    name: "Modern Sunglasses",
    category: "Accessories",
    price: 899,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
    rating: 4.4,
    description: "Modern sunglasses with a versatile everyday design."
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1599,
    oldPrice: 2299,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
    rating: 4.8,
    description: "Enjoy your favourite music with this compact Bluetooth speaker."
  },
  {
    id: 7,
    name: "Classic Handbag",
    category: "Accessories",
    price: 2199,
    oldPrice: 3199,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
    rating: 4.6,
    description: "A versatile handbag with a timeless design."
  },
  {
    id: 8,
    name: "Cotton T-Shirt",
    category: "Fashion",
    price: 699,
    oldPrice: 999,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    rating: 4.3,
    description: "A comfortable cotton T-shirt suitable for everyday wear."
  },
  {
    id: 9,
    name: "Modern Laptop",
    category: "Electronics",
    price: 45999,
    oldPrice: 52999,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    rating: 4.7,
    description: "A modern laptop designed for productivity, study and entertainment."
  },
  {
    id: 10,
    name: "Digital Camera",
    category: "Electronics",
    price: 18999,
    oldPrice: 22999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    rating: 4.8,
    description: "Capture memorable moments with this versatile digital camera."
  },
  {
    id: 11,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
    rating: 4.5,
    description: "A comfortable and responsive mouse for everyday computing and gaming."
  },
  {
    id: 12,
    name: "Denim Jacket",
    category: "Fashion",
    price: 2499,
    oldPrice: 3299,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    rating: 4.6,
    description: "A timeless denim jacket that adds style to everyday outfits."
  },
  {
    id: 13,
    name: "Casual Hoodie",
    category: "Fashion",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
    rating: 4.5,
    description: "A soft casual hoodie made for comfort and relaxed everyday wear."
  },
  {
    id: 14,
    name: "Classic Wallet",
    category: "Accessories",
    price: 799,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
    rating: 4.4,
    description: "A practical wallet with a clean and compact design."
  },
  {
    id: 15,
    name: "Coffee Maker",
    category: "Home & Living",
    price: 3499,
    oldPrice: 4299,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    rating: 4.7,
    description: "Make your favourite coffee at home with this convenient coffee maker."
  },
  {
    id: 16,
    name: "Modern Table Lamp",
    category: "Home & Living",
    price: 1599,
    oldPrice: 2199,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
    rating: 4.5,
    description: "A modern table lamp that adds warmth and style to your space."
  }
];

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shopsphere-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const [authPage, setAuthPage] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [paymentMessage, setPaymentMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [deliveryInfo, setDeliveryInfo] = useState(null);

  const [showOrders, setShowOrders] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  // Cancellation states
  const [cancellingOrderId, setCancellingOrderId] = useState("");
  const [cancelOrderMessage, setCancelOrderMessage] = useState("");

  // Profile states
 const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [userName, setUserName] = useState(() => {
    try {
      const user = JSON.parse(localStorage.getItem("shopsphere-user"));
      return user?.name || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    localStorage.setItem("shopsphere-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
  const path = location.pathname;

  setShowCart(path === "/cart");
  setShowCheckout(path === "/checkout");
  setShowPayment(path === "/payment");
  setShowOrders(path === "/orders");
  setShowConfirmation(path === "/order-confirmation");
  setShowProfile(path === "/profile");

 if (
  path === "/login" ||
  path === "/register" ||
  path === "/forgot-password"
) {
  setAuthPage(path.substring(1));
  setResetToken("");
} else {
  const resetMatch = path.match(/^\/reset-password\/([^/]+)$/);

  if (resetMatch) {
    setAuthPage("reset-password");
    setResetToken(resetMatch[1]);
  } else {
    setAuthPage("");
    setResetToken("");
  }
}

  const match = path.match(/^\/products\/(\d+)$/);
  const product = match
    ? products.find(item => item.id === Number(match[1]))
    : null;

  setSelectedProduct(product || null);
}, [location.pathname]);

  const addToCart = (product, amount = 1) => {
    setCart(currentCart => {
      const existing = currentCart.find(item => item.id === product.id);

      if (existing) {
        return currentCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: amount }];
    });

    setSelectedProduct(null);
    setAuthPage("");
    setShowCheckout(false);
    setShowPayment(false);
    setShowOrders(false);
    setShowConfirmation(false);
    setShowProfile(false);
    setShowCart(true);
    navigate("/cart");
  };

  const updateQuantity = (id, amount) => {
    setCart(currentCart =>
      currentCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = id => {
    setCart(currentCart => currentCart.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const openProduct = product => {
    navigate(`/products/${product.id}`);
    setSelectedProduct(product);
    setQuantity(1);
    setShowCart(false);
    setShowCheckout(false);
    setShowPayment(false);
    setShowOrders(false);
    setShowConfirmation(false);
    setShowProfile(false);
    setAuthPage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    navigate("/");
    setShowCart(false);
    setShowCheckout(false);
    setShowPayment(false);
    setShowOrders(false);
    setShowConfirmation(false);
    setShowProfile(false);
    setSelectedProduct(null);
    setAuthPage("");
    setAuthMessage("");
    setCheckoutMessage("");
    setPaymentMessage("");
    setPendingCheckout(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // LOGOUT
  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to log out?"
    );

    if (!confirmed) {
      return;
    }

    localStorage.removeItem("shopsphere-token");
    localStorage.removeItem("shopsphere-user");

    setUserName("");
    setProfile(null);
    setOrders([]);
    setPlacedOrder(null);
    setDeliveryInfo(null);

    setShowCart(false);
    setShowCheckout(false);
    setShowPayment(false);
    setShowOrders(false);
    setShowConfirmation(false);
    setShowProfile(false);
    setSelectedProduct(null);

    setAuthPage("");
    setAuthMessage("");
    setPendingCheckout(false);

    goHome();
  };

  const openAuth = page => {
    setAuthPage(page);
    navigate(`/${page}`);
    setShowCart(false);
    setShowCheckout(false);
    setShowPayment(false);
    setShowOrders(false);
    setShowConfirmation(false);
    setShowProfile(false);
    setSelectedProduct(null);
    setAuthMessage("");
    setShowPassword(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // OPEN MY PROFILE
  const handleOpenProfile = async () => {
    const token = localStorage.getItem("shopsphere-token");

    if (!token) {
      openAuth("login");
      setAuthMessage("Please sign in to view your profile.");
      return;
    }

    setAuthPage("");
    setShowCart(false);
    setShowCheckout(false);
    setShowPayment(false);
    setShowOrders(false);
    setShowConfirmation(false);
    setSelectedProduct(null);
    setShowProfile(true);
    navigate("/profile");
    setProfileLoading(true);
    setProfileError("");
    setProfileMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const response = await getUserProfile();

      setProfile(response.user);
      setUserName(response.user.name);
    } catch (error) {
      setProfileError(error.message || "Unable to load your profile.");
    } finally {
      setProfileLoading(false);
    }
  };

  // SAVE MY PROFILE
  const handleSaveProfile = async event => {
    event.preventDefault();

    const form = event.currentTarget;

    const name = form.elements.profileName.value.trim();
    const phone = form.elements.profilePhone.value.trim();

    if (!name) {
      setProfileError("Name is required.");
      return;
    }

    try {
      setProfileSaving(true);
      setProfileMessage("");
      setProfileError("");

      const response = await updateUserProfile({
        name,
        phone
      });

      setProfile(response.user);
      setUserName(response.user.name);

      const savedUser = JSON.parse(
        localStorage.getItem("shopsphere-user") || "{}"
      );

      localStorage.setItem(
        "shopsphere-user",
        JSON.stringify({
          ...savedUser,
          ...response.user
        })
      );

      setProfileMessage(
        response.message || "Profile updated successfully!"
      );

    } catch (error) {
      setProfileError(
        error.message || "Unable to update your profile."
      );
    } finally {
      setProfileSaving(false);
    }
  };

  // Open checkout only after login
  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      return;
    }

    const token = localStorage.getItem("shopsphere-token");

    if (!token) {
      setPendingCheckout(true);
      openAuth("login");
      return;
    }

    setShowCart(false);
    setShowCheckout(true);
    navigate("/checkout");
    setShowPayment(false);
    setShowProfile(false);
    setSelectedProduct(null);
    setAuthPage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Complete login or registration
  const finishAuthentication = name => {
    setUserName(name);
    setAuthMessage("");

    if (pendingCheckout) {
      setPendingCheckout(false);
      setAuthPage("");
      setShowCart(false);
      setSelectedProduct(null);
      setShowCheckout(true);
    }
  };

  // PLACE ORDER
  const handlePlaceOrder = async () => {
    if (!deliveryInfo || cart.length === 0) {
      setPaymentMessage(
        "Your delivery details or cart are missing. Please go back and try again."
      );
      return;
    }

    if (paymentMethod !== "cod") {
      setPaymentMessage("Currently, only Cash on Delivery is available.");
      return;
    }

    try {
      setPlacingOrder(true);
      setPaymentMessage("");

      const response = await createOrder({
        products: cart.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        deliveryAddress: deliveryInfo,
        paymentMethod: "COD"
      });

      setPlacedOrder(response.order);
      setCart([]);
      setShowPayment(false);
      setShowCheckout(false);
      setShowCart(false);
      setShowOrders(false);
      setShowProfile(false);
      setShowConfirmation(true);
      navigate("/order-confirmation");

      window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (error) {
      setPaymentMessage(
        error.message || "Unable to place your order. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  // OPEN MY ORDERS
  const handleOpenOrders = async () => {
    const token = localStorage.getItem("shopsphere-token");

    if (!token) {
      openAuth("login");
      setAuthMessage("Please sign in to view your orders.");
      return;
    }

    setAuthPage("");
    setShowCart(false);
    setShowCheckout(false);
    setShowPayment(false);
    setShowConfirmation(false);
    setShowProfile(false);
    setShowOrders(true);
    navigate("/orders");
    setSelectedProduct(null);
    setOrdersLoading(true);
    setOrderError("");
    setCancelOrderMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const response = await getMyOrders();
      setOrders(response.orders || []);
    } catch (error) {
      setOrderError(error.message || "Unable to load your orders.");
    } finally {
      setOrdersLoading(false);
    }
  };

  // CANCEL ORDER
  const handleCancelOrder = async orderId => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingOrderId(orderId);
      setCancelOrderMessage("");

      const response = await cancelOrder(orderId);

      setOrders(currentOrders =>
        currentOrders.map(order =>
          order._id === orderId ? response.order : order
        )
      );

      setCancelOrderMessage(response.message);

    } catch (error) {
      setCancelOrderMessage(
        error.message || "Unable to cancel your order. Please try again."
      );
    } finally {
      setCancellingOrderId("");
    }
  };

  // REGISTER
  
const handleRegister = async event => {
  event.preventDefault();

  const form = event.currentTarget;
  const name = form.elements.fullName.value.trim();
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const confirmPassword = form.elements.confirmPassword.value;

  if (password !== confirmPassword) {
    setAuthMessage("Passwords do not match. Please try again.");
    return;
  }

  try {
    setAuthMessage("Creating your account...");

    const data = await registerUser({
      name,
      email,
      password,
      confirmPassword
    });

    setAuthMessage(
      "Registration successful! Please check your Gmail and click the verification link before signing in."
    );

  } catch (error) {
    setAuthMessage(error.message);
  }
};

  // LOGIN
  const handleLogin = async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;

    try {
      setAuthMessage("Signing in...");

      const data = await loginUser({ email, password });

      localStorage.setItem("shopsphere-token", data.token);
      localStorage.setItem("shopsphere-user", JSON.stringify(data.user));

      finishAuthentication(data.user.name);

      if (!pendingCheckout) {
        setAuthMessage(data.message);
      }
    } catch (error) {
      setAuthMessage(error.message);
    }
  };
    const handleForgotPassword = async event => {
    event.preventDefault();

    const email = event.currentTarget.elements.email.value.trim();

    try {
      setResetLoading(true);
      const data = await forgotPassword(email);
      setAuthMessage(data.message);
    } catch (error) {
      setAuthMessage(error.message);
    } finally {
      setResetLoading(false);
    }
  };

  const handleResetPassword = async event => {
    event.preventDefault();

    const form = event.currentTarget;

    try {
      setResetLoading(true);

      const data = await resetPassword(
        resetToken,
        form.elements.password.value,
        form.elements.confirmPassword.value
      );

      setAuthMessage(data.message);
      navigate("/login");
    } catch (error) {
      setAuthMessage(error.message);
    } finally {
      setResetLoading(false);
    }
  };

  // LOGIN AND REGISTER PAGE
  const renderAuthPage = () => (
    <section className="auth-section">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="auth-brand-icon">S</span>
          <span>Shop<span>Sphere.</span></span>
        </div>

        <p className="eyebrow">
  {authPage === "login"
    ? "WELCOME BACK"
    : authPage === "register"
    ? "JOIN OUR COMMUNITY"
    : authPage === "forgot-password"
    ? "PASSWORD RECOVERY"
    : "CREATE NEW PASSWORD"}
</p>
        <h1>
  {authPage === "login"
    ? "Welcome back!"
    : authPage === "register"
    ? "Create an account"
    : authPage === "forgot-password"
    ? "Forgot Password?"
    : "Reset Your Password"}
</h1>

       <p className="auth-subtitle">
  {authPage === "login"
    ? "Sign in to continue your shopping journey."
    : authPage === "register"
    ? "Create your account and discover a better way to shop."
    : authPage === "forgot-password"
    ? "We'll send you a link to reset your password."
    : "Choose a new password for your account."}
</p>

        {pendingCheckout && authPage === "login" && (
          <div className="auth-message">
            Please sign in to continue to checkout.
          </div>
        )}

        {authMessage && (
          <div className="auth-message" role="status">
            {authMessage}
          </div>
        )}

        <form
          className="auth-form"
          onSubmit={
  authPage === "login"
    ? handleLogin
    : authPage === "register"
    ? handleRegister
    : authPage === "forgot-password"
    ? handleForgotPassword
    : handleResetPassword
}
        >
          {authPage === "register" && (
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                required
                minLength={2}
              />
            </div>
          )}
          {authPage === "forgot-password" && (
  <>
    <p>Enter your registered email address to receive a password reset link.</p>
  </>
)}
       {authPage !== "reset-password" && (
  <div className="form-group">
    <label htmlFor="email">Email Address</label>
    <input
      id="email"
      name="email"
      type="email"
      placeholder="Enter your email"
      autoComplete="email"
      required
    />
  </div>
)}

         {authPage !== "forgot-password" && (
  <div className="form-group">
    <label htmlFor="password">
      {authPage === "reset-password" ? "New Password" : "Password"}
    </label>

    <div className="password-input">
      <input
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        required
        minLength={6}
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  </div>
)}
          {(authPage === "register" || authPage === "reset-password") && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                minLength={6}
              />
            </div>
          )}

          {authPage === "login" && (
            <div className="auth-extra">
              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>
              <button
  type="button"
  className="forgot-text"
  onClick={() => openAuth("forgot-password")}
>
  Forgot password?
</button>
            </div>
          )}

          <button type="submit" className="auth-submit">
              {authPage === "login"
               ? "Sign In →"
               : authPage === "register"
               ? "Create Account →"
                : authPage === "forgot-password"
               ? "Send Reset Link →"
               : "Update Password →"}
          </button>
 </form>
        <div className="auth-switch">
          {authPage === "login" ? (
            <>
              Don't have an account?{" "}
             <button type="button" onClick={() => openAuth("register")}>
  Register
</button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button type="button" onClick={() => openAuth("login")}>
  Sign In
</button>
            </>
          )}
        </div>

        <button className="auth-back" onClick={goHome}>
          ← Back to ShopSphere
        </button>
      </div>
    </section>
  );

  // ORDER SUMMARY
  const renderOrderSummary = () => (
    <aside className="cart-summary">
      <h2>Order Summary</h2>

      {cart.map(item => (
        <div key={item.id}>
          <span>{item.name} × {item.quantity}</span>
          <strong>
            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
          </strong>
        </div>
      ))}

      <hr />

      <div className="cart-grand-total">
        <span>Total</span>
        <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
      </div>
    </aside>
  );

  return (
    <div className="app">
      <header className="navbar">
        <button className="logo logo-button" onClick={goHome}>
          Shop<span>Sphere.</span>
        </button>

        <nav>
          <a href="#" onClick={goHome}>Home</a>
          <a href="#products" onClick={goHome}>Shop</a>
          <a href="#about" onClick={goHome}>About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setSelectedProduct(null);
              setShowCart(false);
              setShowCheckout(false);
              setShowPayment(false);
              setShowOrders(false);
              setShowConfirmation(false);
              setShowProfile(false);
              setAuthPage("");
            }}
          />

          <button
            className="account-button"
            onClick={() => openAuth("login")}
          >
            {userName ? `Hi, ${userName}` : "Sign In"}
          </button>

          <button
            className="account-button"
            onClick={handleOpenProfile}
          >
            My Profile
          </button>

          <button
            className="account-button"
            onClick={handleOpenOrders}
          >
            My Orders
          </button>

          {userName && (
            <button
              className="account-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}

          <button
            className="cart-button"
            onClick={() => {
              setShowCart(true);
              setShowCheckout(false);
              setShowPayment(false);
              setShowOrders(false);
              setShowConfirmation(false);
              setShowProfile(false);
              setSelectedProduct(null);
              setAuthPage("");
            }}
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
      </header>

      {authPage ? (
        renderAuthPage()

      ) : showProfile ? (
        <section className="cart-section">
          <button className="back-button" onClick={goHome}>
            ← Back to Shop
          </button>

          <h1>My Profile</h1>

          <p className="cart-subtitle">
            View and update your personal information.
          </p>

          {profileLoading ? (
            <div className="empty-cart">
              <h2>Loading your profile...</h2>
            </div>
          ) : profileError && !profile ? (
            <div className="auth-message" role="alert">
              {profileError}
            </div>
          ) : profile ? (
            <div className="cart-layout">
              <div className="cart-items">
                <div className="profile-card">
                  <div className="profile-avatar">
                    {profile.name?.charAt(0).toUpperCase() || "U"}
                  </div>

                  <h2>{profile.name}</h2>
                  <p>{profile.email}</p>

                  <small>
                    Account Type: {profile.role || "Customer"}
                  </small>

                  {profile.createdAt && (
                    <p>
                      <small>
                        Member since:{" "}
                        {new Date(profile.createdAt).toLocaleDateString("en-IN")}
                      </small>
                    </p>
                  )}
                </div>

                <h2>Edit Profile</h2>

                {profileMessage && (
                  <div className="auth-message" role="status">
                    {profileMessage}
                  </div>
                )}

                {profileError && (
                  <div className="auth-message" role="alert">
                    {profileError}
                  </div>
                )}

                <form className="auth-form" onSubmit={handleSaveProfile}>
                  <div className="form-group">
                    <label htmlFor="profileName">Full Name</label>
                    <input
                      id="profileName"
                      name="profileName"
                      type="text"
                      defaultValue={profile.name || ""}
                      placeholder="Enter your full name"
                      required
                      minLength={2}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profileEmail">Email Address</label>
                    <input
                      id="profileEmail"
                      name="profileEmail"
                      type="email"
                      value={profile.email || ""}
                      readOnly
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profilePhone">Phone Number</label>
                    <input
                      id="profilePhone"
                      name="profilePhone"
                      type="tel"
                      defaultValue={profile.phone || ""}
                      placeholder="Enter your phone number"
                      maxLength={10}
                      pattern="[0-9]{10}"
                    />
                  </div>

                  <button
                    type="submit"
                    className="checkout-button"
                    disabled={profileSaving}
                  >
                    {profileSaving ? "Saving..." : "Save Changes"}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="empty-cart">
              <h2>Profile information not available.</h2>
              <button className="shop-button" onClick={handleOpenProfile}>
                Try Again
              </button>
            </div>
          )}
        </section>

      ) : showConfirmation ? (
        <section className="cart-section">
          <div className="empty-cart">
            <div>✅</div>
            <p className="eyebrow">ORDER SUCCESSFUL</p>
            <h1>Thank you for your order!</h1>
            <p>Your order has been saved successfully.</p>

            {placedOrder && (
              <div
                className="cart-summary"
                style={{
                  maxWidth: "560px",
                  margin: "25px auto",
                  textAlign: "left"
                }}
              >
                <div>
                  <span>Order ID</span>
                  <strong>{placedOrder.orderId}</strong>
                </div>

                <div>
                  <span>Order Date</span>
                  <strong>
                    {new Date(placedOrder.createdAt).toLocaleDateString("en-IN")}
                  </strong>
                </div>

                <div>
                  <span>Payment</span>
                  <strong>Cash on Delivery</strong>
                </div>

                <div className="cart-grand-total">
                  <span>Total Amount</span>
                  <strong>
                    ₹{Number(placedOrder.totalAmount).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            )}

            <button className="checkout-button" onClick={handleOpenOrders}>
              View My Orders
            </button>

            <button className="shop-button" onClick={goHome}>
              Continue Shopping
            </button>
          </div>
        </section>

      ) : showOrders ? (
        <section className="cart-section">
          <button className="back-button" onClick={goHome}>
            ← Back to Shop
          </button>

          <h1>My Orders</h1>

          <p className="cart-subtitle">
            View your order history and delivery status.
          </p>

          {cancelOrderMessage && (
            <div className="auth-message" role="status">
              {cancelOrderMessage}
            </div>
          )}

          {ordersLoading ? (
            <div className="empty-cart">
              <h2>Loading your orders...</h2>
            </div>
          ) : orderError ? (
            <div className="auth-message" role="alert">
              {orderError}
            </div>
          ) : orders.length === 0 ? (
            <div className="empty-cart">
              <div>📦</div>
              <h2>No orders yet</h2>
              <p>Your placed orders will appear here.</p>

              <button className="shop-button" onClick={goHome}>
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map(order => {
                const stages = [
                  "Confirmed",
                  "Processing",
                  "Shipped",
                  "Out for Delivery",
                  "Delivered"
                ];

                const currentStage = stages.indexOf(order.orderStatus);

                return (
                  <article
                    className="cart-summary order-card"
                    key={order._id}
                  >
                    <div className="order-card-heading">
                      <div>
                        <small>ORDER ID</small>
                        <h3>{order.orderId}</h3>
                        <p>
                          {new Date(order.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </div>

                      <strong className="order-status">
                        {order.orderStatus}
                      </strong>
                    </div>

                    <div className="order-products">
                      {order.products.map((item, index) => (
                        <div
                          className="order-product"
                          key={`${item.productId}-${index}`}
                        >
                          {item.image && (
                            <img src={item.image} alt={item.name} />
                          )}

                          <div>
                            <strong>{item.name}</strong>
                            <p>Qty: {item.quantity}</p>
                          </div>

                          <strong>
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </strong>
                        </div>
                      ))}
                    </div>

                    {order.orderStatus === "Cancelled" ? (
                      <p className="order-tracking-message">
                        This order has been cancelled.
                      </p>
                    ) : (
                      <div className="order-tracking">
                        {stages.map((stage, index) => (
                          <div
                            className={`tracking-step ${
                              currentStage >= index ? "active" : ""
                            }`}
                            key={stage}
                          >
                            <span>
                              {currentStage >= index ? "✓" : index + 1}
                            </span>
                            <small>{stage}</small>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="cart-grand-total">
                      <span>Payment: Cash on Delivery</span>
                      <strong>
                        ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <p className="order-tracking-message">
                      Payment status: {order.paymentStatus}
                    </p>

                    {["Confirmed", "Processing"].includes(order.orderStatus) && (
                      <button
                        className="cancel-order-button"
                        onClick={() => handleCancelOrder(order._id)}
                        disabled={cancellingOrderId === order._id}
                      >
                        {cancellingOrderId === order._id
                          ? "Cancelling..."
                          : "Cancel Order"}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

      ) : showPayment ? (
        <section className="cart-section">
          <button
            className="back-button"
            onClick={() => {
              setShowPayment(false);
              setPaymentMessage("");
            }}
          >
            ← Back to Delivery Details
          </button>

          <h1>Payment</h1>

          <p className="cart-subtitle">
            Choose your preferred payment method.
          </p>

          <div className="cart-layout">
            <div className="cart-items">
              <h2>Select Payment Method</h2>

              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => {
                      setPaymentMethod("cod");
                      setPaymentMessage("");
                    }}
                  />

                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>
                      Pay when your order arrives at your doorstep.
                    </p>
                  </div>

                  <span>💵</span>
                </label>

                <label className="payment-option payment-disabled">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    disabled
                  />

                  <div>
                    <strong>UPI Payment</strong>
                    <p>
                      Google Pay, PhonePe, Paytm and other UPI apps.
                    </p>
                    <small>Coming Soon</small>
                  </div>

                  <span>📱</span>
                </label>
              </div>

              {paymentMessage && (
                <div className="auth-message" role="status">
                  {paymentMessage}
                </div>
              )}

              <button
                className="checkout-button"
                onClick={handlePlaceOrder}
                disabled={placingOrder}
              >
                {placingOrder ? "Placing Order..." : "Place Order →"}
              </button>
            </div>

            {renderOrderSummary()}
          </div>
        </section>

      ) : showCheckout ? (
        <section className="cart-section">
          <button
            className="back-button"
            onClick={() => {
              setShowCheckout(false);
              setShowCart(true);
              setCheckoutMessage("");
            }}
          >
            ← Back to Cart
          </button>

          <h1>Checkout</h1>

          <p className="cart-subtitle">
            Welcome, {userName}! Please enter your delivery details.
          </p>

          <div className="cart-layout">
            <div className="cart-items">
              <h2>Delivery Information</h2>

              <form
                className="auth-form"
                onSubmit={event => {
                  event.preventDefault();

                  const form = event.currentTarget;

                  setDeliveryInfo({
                    fullName: form.elements.deliveryName.value.trim(),
                    phone: form.elements.deliveryPhone.value.trim(),
                    address: form.elements.deliveryAddress.value.trim(),
                    city: form.elements.deliveryCity.value.trim(),
                    pincode: form.elements.deliveryPincode.value.trim()
                  });

                  setCheckoutMessage("");
                  setPaymentMessage("");
                  setShowPayment(true);
                }}
              >
                <div className="form-group">
                  <label htmlFor="deliveryName">Full Name</label>
                  <input
                    id="deliveryName"
                    name="deliveryName"
                    type="text"
                    defaultValue={userName}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryPhone">Phone Number</label>
                  <input
                    id="deliveryPhone"
                    name="deliveryPhone"
                    type="tel"
                    placeholder="Enter your 10-digit phone number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryAddress">Delivery Address</label>
                  <textarea
                    id="deliveryAddress"
                    name="deliveryAddress"
                    placeholder="House number, street, area..."
                    rows="4"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryCity">City</label>
                  <input
                    id="deliveryCity"
                    name="deliveryCity"
                    type="text"
                    placeholder="Enter your city"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryPincode">PIN Code</label>
                  <input
                    id="deliveryPincode"
                    name="deliveryPincode"
                    type="text"
                    placeholder="Enter your 6-digit PIN code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                  />
                </div>

                <button type="submit" className="checkout-button">
                  Continue to Payment →
                </button>
              </form>
            </div>

            {renderOrderSummary()}
          </div>
        </section>

      ) : showCart ? (
        <section className="cart-section">
          <button className="back-button" onClick={goHome}>
            ← Continue Shopping
          </button>

          <h1>Shopping Cart</h1>

          <p className="cart-subtitle">
            You have {cartCount} item(s) in your cart.
          </p>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <div>🛒</div>
              <h2>Your cart is empty</h2>
              <p>Discover something you love!</p>

              <button className="shop-button" onClick={goHome}>
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img
                      className="cart-item-image"
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="cart-item-info">
                      <small>{item.category}</small>
                      <h3>{item.name}</h3>

                      <strong>
                        ₹{item.price.toLocaleString("en-IN")}
                      </strong>

                      <div className="quantity-control">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <strong>
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </strong>

                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="cart-summary">
                <h2>Order Summary</h2>

                <div>
                  <span>Subtotal</span>
                  <strong>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div>
                  <span>Shipping</span>
                  <strong>Calculated later</strong>
                </div>

                <hr />

                <div className="cart-grand-total">
                  <span>Total</span>
                  <strong>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </strong>
                </div>

                <button
                  className="checkout-button"
                  onClick={handleProceedToCheckout}
                >
                  Proceed to Checkout →
                </button>
              </aside>
            </div>
          )}
        </section>

      ) : selectedProduct ? (
        <section className="detail-section">
          <button className="back-button" onClick={goHome}>
            ← Back to products
          </button>

          <div className="detail-layout">
            <img
              className="detail-image"
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="detail-info">
              <p className="eyebrow">{selectedProduct.category}</p>
              <h1>{selectedProduct.name}</h1>
              <p>⭐ {selectedProduct.rating} / 5</p>

              <div className="detail-price">
                <strong>
                  ₹{selectedProduct.price.toLocaleString("en-IN")}
                </strong>

                <del>
                  ₹{selectedProduct.oldPrice.toLocaleString("en-IN")}
                </del>
              </div>

              <p className="detail-description">
                {selectedProduct.description}
              </p>

              <div className="quantity-control">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity(quantity + 1)}>
                  +
                </button>
              </div>

              <button
                className="add-button detail-add"
                onClick={() => addToCart(selectedProduct, quantity)}
              >
                Add to Cart
              </button>

              <p className="delivery-note">
                🚚 Delivery information available at checkout.
              </p>
            </div>
          </div>
        </section>

      ) : (
        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <p className="eyebrow">
                YOUR EVERYDAY SHOPPING DESTINATION
              </p>

              <h1>
                Discover Your<br />Next Favourite Thing.
              </h1>

              <p>
                Explore quality products, great prices and a shopping
                experience made simple.
              </p>

              <a href="#products" className="shop-button">
                Explore Collection →
              </a>
            </div>

            <div className="hero-image">
              <div className="hero-circle">🛍️</div>
              <span className="floating-item item-one">🎧</span>
              <span className="floating-item item-two">⌚</span>
              <span className="floating-item item-three">👟</span>
            </div>
          </section>

          <section className="features">
            <div>
              🚚
              <span>
                <strong>Free Delivery</strong>
                <small>On selected orders</small>
              </span>
            </div>

            <div>
              🔒
              <span>
                <strong>Secure Payment</strong>
                <small>Safe checkout</small>
              </span>
            </div>

            <div>
              ↩️
              <span>
                <strong>Easy Returns</strong>
                <small>Hassle-free returns</small>
              </span>
            </div>

            <div>
              💬
              <span>
                <strong>Customer Support</strong>
                <small>We're here to help</small>
              </span>
            </div>
          </section>

          <section className="products-section" id="products">
            <div className="section-heading">
              <div>
                <p className="eyebrow">OUR COLLECTION</p>
                <h2>Featured Products</h2>
              </div>

              <p>Explore our collection of 16 products.</p>
            </div>

            <div className="categories">
              {[
                "All",
                "Electronics",
                "Fashion",
                "Accessories",
                "Home & Living"
              ].map(item => (
                <button
                  key={item}
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map(product => (
                <article className="product-card" key={product.id}>
                  <div
                    className="product-image clickable-image"
                    onClick={() => openProduct(product)}
                  >
                    <span className="discount">
                      {Math.round(
                        (1 - product.price / product.oldPrice) * 100
                      )}% OFF
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="product-info">
                    <small>{product.category}</small>
                    <h3>{product.name}</h3>
                    <p className="rating">⭐ {product.rating} / 5</p>

                    <div className="price">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </del>
                    </div>

                    <button
                      className="add-button"
                      onClick={() => openProduct(product)}
                    >
                      View Product →
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="empty-message">
                No products found. Try another search.
              </p>
            )}
          </section>

          <section className="newsletter" id="about">
            <h2>Shopping made better.</h2>
            <p>Discover your favourites with ShopSphere.</p>
            <a href="#products">Start Shopping →</a>
          </section>
        </main>
      )}

      <footer id="contact">
        <button className="logo logo-button" onClick={goHome}>
          Shop<span>Sphere.</span>
        </button>

        <p>© 2026 ShopSphere. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
