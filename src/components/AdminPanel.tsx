import React, { useState } from 'react';
import { Product, Order, CustomerReview, ContactQuery } from '../types';
import { ALL_CATEGORIES, PAKISTAN_CITIES } from '../data';
import { 
  BarChart3, Plus, Edit, Trash2, ShoppingBag, Users, Mail, AlertTriangle, 
  Sparkles, Check, DollarSign, Eye, Save, PlusCircle, CheckCircle2, Truck, 
  TrendingUp, Layers, RefreshCw, LogOut, ArrowRight, Activity, Smartphone
} from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  reviews: CustomerReview[];
  queries: ContactQuery[];
  onAddProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onApproveReview: (reviewId: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onReplyQuery: (queryId: string) => void;
  onLogOut: () => void;
}

export default function AdminPanel({
  products,
  orders,
  reviews,
  queries,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onApproveReview,
  onDeleteReview,
  onReplyQuery,
  onLogOut,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers' | 'reviews' | 'inventory' | 'queries'>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // New Product Form State
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState(ALL_CATEGORIES[1]);
  const [newProductPrice, setNewProductPrice] = useState<number>(2000);
  const [newProductStock, setNewProductStock] = useState<number>(10);
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductImage, setNewProductImage] = useState('');
  const [newProductDetails, setNewProductDetails] = useState('');

  // Calculations for KPI Cards
  const totalRevenue = orders
    .filter((o) => o.status === 'Delivered' || o.status === 'Shipped')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;
  const lowStockCount = products.filter((p) => p.stock <= 5).length;
  const customersCount = new Set(orders.map((o) => o.customerPhone)).size + 4; // realistic seed customers count

  // Cities Sales Analytics calculation
  const salesByCity: { [key: string]: number } = {};
  orders.forEach((o) => {
    if (o.status !== 'Cancelled') {
      salesByCity[o.customerCity] = (salesByCity[o.customerCity] || 0) + o.totalAmount;
    }
  });

  // Category Sales Analytics
  const salesByCategory: { [key: string]: number } = {};
  orders.forEach((o) => {
    if (o.status !== 'Cancelled') {
      o.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (prod) {
          salesByCategory[prod.category] = (salesByCategory[prod.category] || 0) + (item.price * item.quantity);
        }
      });
    }
  });

  // Reset Product Form
  const resetForm = () => {
    setNewProductName('');
    setNewProductCategory(ALL_CATEGORIES[1]);
    setNewProductPrice(2000);
    setNewProductStock(10);
    setNewProductDesc('');
    setNewProductImage('');
    setNewProductDetails('');
    setIsAddingNew(false);
    setEditingProduct(null);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct({
        ...editingProduct,
        name: newProductName,
        category: newProductCategory,
        price: Number(newProductPrice),
        stock: Number(newProductStock),
        description: newProductDesc,
        image: newProductImage || editingProduct.image,
        details: newProductDetails.split(',').map((d) => d.trim()).filter((d) => d.length > 0),
      });
    } else {
      onAddProduct({
        name: newProductName,
        category: newProductCategory,
        price: Number(newProductPrice),
        stock: Number(newProductStock),
        description: newProductDesc,
        image: newProductImage || '/src/assets/images/pink_crystal_bracelet_1784099802415.jpg', // fallback image
        details: newProductDetails.split(',').map((d) => d.trim()).filter((d) => d.length > 0),
        isNewArrival: true,
      });
    }
    resetForm();
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setNewProductName(product.name);
    setNewProductCategory(product.category);
    setNewProductPrice(product.price);
    setNewProductStock(product.stock);
    setNewProductDesc(product.description);
    setNewProductImage(product.image);
    setNewProductDetails(product.details ? product.details.join(', ') : '');
    setIsAddingNew(true);
  };

  const handleQuickStockChange = (product: Product, delta: number) => {
    const updatedStock = Math.max(0, product.stock + delta);
    onUpdateProduct({
      ...product,
      stock: updatedStock
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
      
      {/* Header and Log Out Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-brand-pink-soft/30 pb-6 mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-3xl font-extrabold text-brand-purple-dark">
              Luki Charms Dashboard
            </h1>
            <span className="bg-brand-pink-rose/15 text-brand-pink-rose text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-brand-pink-rose/20">
              Admin Portal
            </span>
          </div>
          <p className="text-xs text-brand-purple-dark/60 font-sans tracking-wide mt-1.5 font-medium">
            Manage your boutique products, sales statistics, inventory level, and deliveries all over Pakistan.
          </p>
        </div>
        
        <button
          onClick={onLogOut}
          className="inline-flex items-center gap-1.5 px-4.5 py-2.5 bg-brand-pink-light hover:bg-red-50 text-brand-purple-dark hover:text-red-600 font-sans font-bold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer border border-brand-pink-soft/40 hover:border-red-200"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Admin</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Modular Admin Navigation Tabs */}
        <div className="lg:col-span-3 bg-white/80 border border-brand-pink-soft/30 rounded-3xl p-5 shadow-sm space-y-1.5">
          <button
            onClick={() => { setActiveTab('overview'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'overview' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Sales Overview</span>
          </button>
          
          <button
            onClick={() => { setActiveTab('products'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'products' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Manage Products</span>
          </button>

          <button
            onClick={() => { setActiveTab('inventory'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer relative ${
              activeTab === 'inventory' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Stock & Inventory</span>
            {lowStockCount > 0 && (
              <span className="absolute right-3 bg-brand-pink-rose text-white text-[9px] font-sans font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                {lowStockCount} ALERT
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('orders'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer relative ${
              activeTab === 'orders' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Manage Orders</span>
            {pendingOrdersCount > 0 && (
              <span className="absolute right-3 bg-brand-pink-rose text-white text-[9px] font-sans font-bold px-1.5 py-0.5 rounded-full">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('customers'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'customers' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Customer List</span>
          </button>

          <button
            onClick={() => { setActiveTab('reviews'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer relative ${
              activeTab === 'reviews' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Moderate Reviews</span>
            {reviews.filter((r) => !r.approved).length > 0 && (
              <span className="absolute right-3 bg-amber-500 text-white text-[9px] font-sans font-bold px-1.5 py-0.5 rounded-full">
                {reviews.filter((r) => !r.approved).length} NEW
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('queries'); resetForm(); }}
            className={`w-full py-3 px-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer relative ${
              activeTab === 'queries' ? 'bg-brand-purple-dark text-white shadow-md' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/50'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Customer Enquiries</span>
            {queries.filter((q) => q.status === 'Unread').length > 0 && (
              <span className="absolute right-3 bg-brand-pink-rose text-white text-[9px] font-sans font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                {queries.filter((q) => q.status === 'Unread').length}
              </span>
            )}
          </button>
        </div>

        {/* Right Side: Tab Panel Contents */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* TAB 1: OVERVIEW & ANALYTICS */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Sales KPIs row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                
                <div className="bg-white border border-brand-pink-soft/30 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-sans font-bold text-brand-purple-dark/50 uppercase tracking-widest">
                      Delivered Revenue
                    </span>
                    <DollarSign className="w-4 h-4 text-brand-pink-rose shrink-0" />
                  </div>
                  <div>
                    <span className="font-sans text-xl md:text-2xl font-bold text-brand-purple-dark block">
                      Rs. {totalRevenue.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-sans text-green-600 font-bold block mt-1">
                      +12.4% this week
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-brand-pink-soft/30 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-sans font-bold text-brand-purple-dark/50 uppercase tracking-widest">
                      Total Orders
                    </span>
                    <ShoppingBag className="w-4 h-4 text-brand-pink-rose shrink-0" />
                  </div>
                  <div>
                    <span className="font-sans text-xl md:text-2xl font-bold text-brand-purple-dark block">
                      {orders.length}
                    </span>
                    <span className="text-[10px] font-sans text-green-600 font-bold block mt-1">
                      All Pakistan Delivery
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-brand-pink-soft/30 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-sans font-bold text-brand-purple-dark/50 uppercase tracking-widest">
                      Total Customers
                    </span>
                    <Users className="w-4 h-4 text-brand-pink-rose shrink-0" />
                  </div>
                  <div>
                    <span className="font-sans text-xl md:text-2xl font-bold text-brand-purple-dark block">
                      {customersCount}
                    </span>
                    <span className="text-[10px] font-sans text-brand-pink-rose font-bold block mt-1">
                      Lahore, Karachi, Isb
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-brand-pink-soft/30 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-sans font-bold text-brand-purple-dark/50 uppercase tracking-widest">
                      Low Stock Alert
                    </span>
                    <AlertTriangle className={`w-4 h-4 ${lowStockCount > 0 ? 'text-amber-500 animate-bounce' : 'text-gray-300'}`} />
                  </div>
                  <div>
                    <span className="font-sans text-xl md:text-2xl font-bold text-brand-purple-dark block">
                      {lowStockCount}
                    </span>
                    <span className={`text-[10px] font-sans font-bold block mt-1 ${lowStockCount > 0 ? 'text-amber-500' : 'text-brand-purple-dark/40'}`}>
                      {lowStockCount > 0 ? 'Action required soon' : 'All stocks healthy'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Graphical Analysis of Sales */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Cities Sales Bar Chart */}
                <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm">
                  <h3 className="font-serif text-base font-bold text-brand-purple-dark mb-4 flex items-center gap-1.5">
                    <TrendingUp className="w-4.5 h-4.5 text-brand-pink-rose" />
                    City Sales Volume
                  </h3>
                  
                  {/* Custom CSS/SVG bar chart for absolute consistency */}
                  <div className="space-y-4">
                    {Object.keys(salesByCity).length === 0 ? (
                      <p className="text-xs text-brand-purple-dark/40 text-center py-6 font-medium">No sales logged yet.</p>
                    ) : (
                      Object.entries(salesByCity).map(([city, revenue]) => {
                        const maxVal = Math.max(...Object.values(salesByCity));
                        const percentage = maxVal > 0 ? (revenue / maxVal) * 100 : 0;
                        return (
                          <div key={city} className="space-y-1">
                            <div className="flex justify-between text-xs font-sans font-bold text-brand-purple-dark">
                              <span>{city}</span>
                              <span>Rs. {revenue.toLocaleString()}</span>
                            </div>
                            <div className="w-full bg-brand-pink-light/80 h-3 rounded-full overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark h-full rounded-full transition-all duration-1000"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* 2. Category Sales Distribution */}
                <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm">
                  <h3 className="font-serif text-base font-bold text-brand-purple-dark mb-4 flex items-center gap-1.5">
                    <Layers className="w-4.5 h-4.5 text-brand-pink-rose" />
                    Collection Sales Distribution
                  </h3>
                  
                  <div className="space-y-4">
                    {Object.keys(salesByCategory).length === 0 ? (
                      <p className="text-xs text-brand-purple-dark/40 text-center py-6 font-medium">No sales logged yet.</p>
                    ) : (
                      Object.entries(salesByCategory).map(([category, revenue]) => {
                        const maxVal = Math.max(...Object.values(salesByCategory));
                        const percentage = maxVal > 0 ? (revenue / maxVal) * 100 : 0;
                        return (
                          <div key={category} className="space-y-1">
                            <div className="flex justify-between text-xs font-sans font-bold text-brand-purple-dark">
                              <span className="truncate max-w-[180px]">{category}</span>
                              <span>Rs. {revenue.toLocaleString()}</span>
                            </div>
                            <div className="w-full bg-brand-lavender h-3 rounded-full overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-brand-purple-soft to-brand-purple-dark h-full rounded-full"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

              </div>

              {/* Recent Orders Overview */}
              <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm overflow-x-auto">
                <h3 className="font-serif text-base font-bold text-brand-purple-dark mb-4">
                  Recent Orders Tracking
                </h3>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-pink-rose/15 font-sans uppercase font-bold text-brand-purple-dark/50 tracking-wider">
                      <th className="py-3 px-2">Order ID</th>
                      <th className="py-3 px-2">Customer</th>
                      <th className="py-3 px-2">City</th>
                      <th className="py-3 px-2">Date</th>
                      <th className="py-3 px-2">Amount</th>
                      <th className="py-3 px-2 text-right">Delivery Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(-5).reverse().map((order) => (
                      <tr key={order.id} className="border-b border-brand-pink-light hover:bg-brand-pink-light/10 font-sans font-semibold text-brand-purple-dark">
                        <td className="py-3 px-2 font-bold">{order.id}</td>
                        <td className="py-3 px-2">{order.customerName}</td>
                        <td className="py-3 px-2">{order.customerCity}</td>
                        <td className="py-3 px-2 text-brand-purple-dark/60">{order.date}</td>
                        <td className="py-3 px-2">Rs. {order.totalAmount.toLocaleString()}</td>
                        <td className="py-3 px-2 text-right">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                            order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* TAB 2: PRODUCTS MANAGER (Add / Edit / Delete) */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-xl font-bold text-brand-purple-dark">
                  Product Catalog ({products.length})
                </h3>
                {!isAddingNew && (
                  <button
                    onClick={() => { resetForm(); setIsAddingNew(true); }}
                    className="inline-flex items-center gap-1 bg-brand-purple-dark hover:bg-brand-pink-rose text-white text-xs font-sans font-bold uppercase tracking-widest px-4.5 py-2.5 rounded-xl transition-all shadow cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Bracelet</span>
                  </button>
                )}
              </div>

              {/* Add/Edit Product Form */}
              {isAddingNew && (
                <div className="bg-white border-2 border-brand-pink-soft rounded-3xl p-6 shadow-md animate-fade-in">
                  <h4 className="font-serif text-base font-bold text-brand-purple-dark pb-3 border-b border-brand-pink-rose/15 mb-4">
                    {editingProduct ? `Edit Bracelet: ${editingProduct.name}` : 'Upload New Handmade Bracelet Design'}
                  </h4>

                  <form onSubmit={handleSaveProduct} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                          Bracelet Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Starry Pastel Quartz Bracelet"
                          value={newProductName}
                          onChange={(e) => setNewProductName(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl focus:outline-none focus:border-brand-pink-rose"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                          Featured Collection *
                        </label>
                        <select
                          value={newProductCategory}
                          onChange={(e) => setNewProductCategory(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 bg-white rounded-xl focus:outline-none focus:border-brand-pink-rose cursor-pointer"
                        >
                          {ALL_CATEGORIES.slice(1).map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                          Price in PKR *
                        </label>
                        <input
                          type="number"
                          required
                          value={newProductPrice}
                          onChange={(e) => setNewProductPrice(Number(e.target.value))}
                          className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl focus:outline-none focus:border-brand-pink-rose"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                          Initial Stock Pieces *
                        </label>
                        <input
                          type="number"
                          required
                          value={newProductStock}
                          onChange={(e) => setNewProductStock(Number(e.target.value))}
                          className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl focus:outline-none focus:border-brand-pink-rose"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                          Product Image URL (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="/src/assets/images/pink_crystal_bracelet_..."
                          value={newProductImage}
                          onChange={(e) => setNewProductImage(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl focus:outline-none focus:border-brand-pink-rose"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                        Bracelet Description *
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Write a charming, elegant description of the materials, beads, and styling aesthetics..."
                        value={newProductDesc}
                        onChange={(e) => setNewProductDesc(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl focus:outline-none focus:border-brand-pink-rose"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                        Specific Qualities / Specs (comma-separated details)
                      </label>
                      <input
                        type="text"
                        placeholder="Handmade with premium rose quartz beads, genuine silver charm, tarnish resistant"
                        value={newProductDetails}
                        onChange={(e) => setNewProductDetails(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl focus:outline-none focus:border-brand-pink-rose"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 border border-brand-pink-soft rounded-xl text-brand-purple-dark text-xs uppercase font-sans font-bold tracking-widest hover:bg-brand-pink-light cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-brand-purple-dark hover:bg-brand-pink-rose text-white text-xs uppercase font-sans font-bold tracking-widest rounded-xl shadow transition-colors cursor-pointer"
                      >
                        {editingProduct ? 'Save Changes' : 'Publish Product'}
                      </button>
                    </div>

                  </form>
                </div>
              )}

              {/* Product Inventory Catalog Table */}
              <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-pink-rose/15 font-sans uppercase font-bold text-brand-purple-dark/50 tracking-wider">
                      <th className="py-3 px-2">Image</th>
                      <th className="py-3 px-2">Bracelet Design</th>
                      <th className="py-3 px-2">Collection</th>
                      <th className="py-3 px-2">Price</th>
                      <th className="py-3 px-2">Stock status</th>
                      <th className="py-3 px-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-brand-pink-light hover:bg-brand-pink-light/10 font-sans font-semibold text-brand-purple-dark">
                        <td className="py-2 px-2">
                          <img
                            src={p.image}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-lg border border-brand-pink-soft/30"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <div className="font-bold">{p.name}</div>
                          <div className="text-[10px] text-brand-purple-dark/50 italic">ID: {p.id}</div>
                        </td>
                        <td className="py-2 px-2 text-brand-pink-rose">{p.category}</td>
                        <td className="py-2 px-2">Rs. {p.price.toLocaleString()}</td>
                        <td className="py-2 px-2">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            p.stock === 0 ? 'bg-red-100 text-red-600' :
                            p.stock <= 5 ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                          }`}>
                            {p.stock} pieces
                          </span>
                        </td>
                        <td className="py-2 px-2 text-right">
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => handleEditClick(p)}
                              className="p-1.5 rounded-lg bg-brand-pink-light/50 hover:bg-brand-pink-soft text-brand-purple-dark transition-colors cursor-pointer"
                              title="Edit product"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${p.name}"?`)) {
                                  onDeleteProduct(p.id);
                                }
                              }}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* TAB 3: STOCK & INVENTORY CONTROL */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-brand-purple-dark">
                Live Inventory Adjustments
              </h3>

              <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-pink-rose/15 font-sans uppercase font-bold text-brand-purple-dark/50 tracking-wider">
                      <th className="py-3 px-2">Bracelet</th>
                      <th className="py-3 px-2">Current Stock</th>
                      <th className="py-3 px-2">Stock Level Indicator</th>
                      <th className="py-3 px-2 text-center">Adjust Stock Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => {
                      const percentage = Math.min(100, (p.stock / 30) * 100);
                      return (
                        <tr key={p.id} className="border-b border-brand-pink-light hover:bg-brand-pink-light/10 font-sans font-semibold text-brand-purple-dark">
                          <td className="py-3 px-2">
                            <span className="font-bold block">{p.name}</span>
                            <span className="text-[10px] text-brand-purple-dark/50 font-bold uppercase">{p.category}</span>
                          </td>
                          <td className="py-3 px-2">
                            <span className={`font-bold text-sm ${p.stock <= 5 ? 'text-red-500 font-extrabold animate-pulse' : 'text-brand-purple-dark'}`}>
                              {p.stock} pcs
                            </span>
                          </td>
                          <td className="py-3 px-2 w-[180px]">
                            <div className="w-full bg-brand-pink-light h-2.5 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${p.stock <= 5 ? 'bg-red-500' : 'bg-green-500'}`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </td>
                          <td className="py-3 px-2 text-center">
                            <div className="flex justify-center items-center gap-2">
                              <button
                                onClick={() => handleQuickStockChange(p, -5)}
                                className="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg cursor-pointer transition-colors"
                              >
                                -5
                              </button>
                              <button
                                onClick={() => handleQuickStockChange(p, -1)}
                                className="px-2.5 py-1 bg-brand-pink-light hover:bg-brand-pink-soft text-brand-purple-dark font-bold rounded-lg cursor-pointer transition-colors"
                              >
                                -1
                              </button>
                              <button
                                onClick={() => handleQuickStockChange(p, 1)}
                                className="px-2.5 py-1 bg-brand-pink-light hover:bg-brand-pink-soft text-brand-purple-dark font-bold rounded-lg cursor-pointer transition-colors"
                              >
                                +1
                              </button>
                              <button
                                onClick={() => handleQuickStockChange(p, 5)}
                                className="px-2 py-1 bg-green-50 hover:bg-green-100 text-green-600 font-bold rounded-lg cursor-pointer transition-colors"
                              >
                                +5
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: ORDERS MANAGER (Change delivery status, status tracking) */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-brand-purple-dark">
                Pakistan Delivery Order Dispatch Manager ({orders.length})
              </h3>

              <div className="space-y-4">
                {orders.slice().reverse().map((order) => (
                  <div key={order.id} className="bg-white border border-brand-pink-soft/30 rounded-2xl p-5 shadow-sm space-y-4">
                    
                    {/* Order header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-brand-pink-light pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-sans font-bold text-sm text-brand-purple-dark">
                            Order {order.id}
                          </span>
                          <span className="text-xs text-brand-purple-dark/50 font-sans font-bold uppercase">
                            - {order.date}
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-purple-dark/50 font-sans font-bold uppercase mt-1">
                          Tracking No: <span className="text-brand-purple-dark font-mono font-medium">{order.trackingNumber}</span>
                        </p>
                      </div>

                      {/* Status selectors */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-brand-purple-dark/60 font-sans uppercase tracking-wider">
                          Dispatch Status:
                        </span>
                        <select
                          value={order.status}
                          onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                          className={`text-xs font-sans font-bold rounded-lg px-2.5 py-1.5 border cursor-pointer ${
                            order.status === 'Delivered' ? 'bg-green-50 border-green-200 text-green-700' :
                            order.status === 'Shipped' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                            order.status === 'Cancelled' ? 'bg-red-50 border-red-200 text-red-700' :
                            'bg-amber-50 border-amber-200 text-amber-700'
                          }`}
                        >
                          <option value="Pending">Pending Confirmation</option>
                          <option value="Shipped">Dispatched / Shipped</option>
                          <option value="Delivered">Delivered (COD Received)</option>
                          <option value="Cancelled">Cancelled Order</option>
                        </select>
                      </div>
                    </div>

                    {/* Customer & Address Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans font-medium text-brand-purple-dark">
                      <div className="space-y-1 bg-brand-pink-light/20 rounded-xl p-3">
                        <span className="text-[10px] text-brand-pink-rose uppercase font-bold tracking-widest block">
                          Delivery Location
                        </span>
                        <div className="font-bold">{order.customerName}</div>
                        <div>Address: {order.customerAddress}, <span className="font-bold">{order.customerCity}</span></div>
                        <div className="pt-1.5 font-bold">Phone: {order.customerPhone}</div>
                        <div className="text-[10px] text-brand-purple-dark/50">{order.customerEmail}</div>
                      </div>

                      {/* Purchased items list */}
                      <div className="space-y-1.5 bg-brand-pink-light/20 rounded-xl p-3">
                        <span className="text-[10px] text-brand-pink-rose uppercase font-bold tracking-widest block">
                          Purchased Bracelets
                        </span>
                        <div className="space-y-1">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between font-sans">
                              <span className="font-bold max-w-[200px] truncate">{item.name} <span className="text-brand-pink-rose text-[10px]">×{item.quantity}</span></span>
                              <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-brand-pink-rose/10 pt-1.5 mt-2 flex justify-between font-bold text-brand-purple-dark text-xs">
                          <span>COD Collectable Amount:</span>
                          <span className="text-brand-pink-rose text-sm font-bold">Rs. {order.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CUSTOMER DATABASE LIST */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-brand-purple-dark">
                Customer Database
              </h3>

              <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-brand-pink-rose/15 font-sans uppercase font-bold text-brand-purple-dark/50 tracking-wider">
                      <th className="py-3 px-2">Customer Name</th>
                      <th className="py-3 px-2">Phone Number</th>
                      <th className="py-3 px-2">City</th>
                      <th className="py-3 px-2">Address Logged</th>
                      <th className="py-3 px-2 text-right">Orders Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Unique customers extract */}
                    {Array.from(new Set(orders.map(o => o.customerPhone))).map((phone, idx) => {
                      const customerOrders = orders.filter(o => o.customerPhone === phone);
                      const latestOrder = customerOrders[customerOrders.length - 1];
                      return (
                        <tr key={idx} className="border-b border-brand-pink-light hover:bg-brand-pink-light/10 font-sans font-semibold text-brand-purple-dark">
                          <td className="py-3 px-2 font-bold">{latestOrder?.customerName || 'Handmade Lover'}</td>
                          <td className="py-3 px-2 font-mono">{phone}</td>
                          <td className="py-3 px-2 text-brand-pink-rose">{latestOrder?.customerCity || 'Karachi'}</td>
                          <td className="py-3 px-2 text-brand-purple-dark/70 max-w-[200px] truncate">{latestOrder?.customerAddress || 'No address logged'}</td>
                          <td className="py-3 px-2 text-right font-bold">{customerOrders.length} order(s)</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: CUSTOMER REVIEW MODERATION */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-brand-purple-dark">
                Bracelet Review Moderation
              </h3>

              <div className="space-y-4">
                {reviews.map((rev) => {
                  const prod = products.find((p) => p.id === rev.productId);
                  return (
                    <div key={rev.id} className="bg-white border border-brand-pink-soft/30 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2">
                          <span className="font-sans font-bold text-xs text-brand-purple-dark">
                            {rev.reviewerName}
                          </span>
                          <span className="text-[10px] text-brand-purple-dark/40 font-semibold font-sans">
                            {rev.date}
                          </span>
                          {rev.approved ? (
                            <span className="bg-green-100 text-green-700 text-[8px] font-sans font-bold uppercase px-2 py-0.5 rounded-full">
                              Approved & Live
                            </span>
                          ) : (
                            <span className="bg-amber-100 text-amber-700 text-[8px] font-sans font-bold uppercase px-2 py-0.5 rounded-full animate-pulse">
                              Pending Review
                            </span>
                          )}
                        </div>
                        <div className="text-amber-400 font-sans text-xs">
                          ★ {rev.rating} / 5
                        </div>
                        <p className="text-xs text-brand-purple-dark/80 font-medium leading-relaxed italic">
                          "{rev.comment}"
                        </p>
                        {prod && (
                          <div className="text-[10px] text-brand-pink-rose font-sans font-bold uppercase">
                            Product: {prod.name}
                          </div>
                        )}
                      </div>

                      {/* Approval buttons */}
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        {!rev.approved && (
                          <button
                            onClick={() => onApproveReview(rev.id)}
                            className="inline-flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-[10px] font-bold font-sans uppercase tracking-wider px-3.5 py-1.5 rounded-lg shadow-sm cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this review?')) {
                              onDeleteReview(rev.id);
                            }
                          }}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors cursor-pointer"
                          title="Delete review"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 7: CUSTOMER ENQUIRIES & MESSAGES */}
          {activeTab === 'queries' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-brand-purple-dark">
                Customer Messages & Queries
              </h3>

              <div className="space-y-4">
                {queries.length === 0 ? (
                  <div className="bg-white border border-dashed border-brand-pink-soft/30 rounded-2xl p-10 text-center">
                    <span className="text-xs text-brand-purple-dark/50 font-sans font-medium">No customer inquiries logged yet.</span>
                  </div>
                ) : (
                  queries.slice().reverse().map((q) => (
                    <div key={q.id} className="bg-white border border-brand-pink-soft/30 rounded-2xl p-5 shadow-sm space-y-3">
                      <div className="flex justify-between items-start border-b border-brand-pink-light pb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-sans font-bold text-xs text-brand-purple-dark">
                              Subject: {q.subject}
                            </h4>
                            <span className={`px-2 py-0.5 rounded-full text-[8px] font-sans font-bold uppercase ${
                              q.status === 'Read' ? 'bg-gray-100 text-gray-500' : 'bg-brand-pink-rose text-white animate-pulse'
                            }`}>
                              {q.status === 'Unread' ? 'New Message' : 'Replied'}
                            </span>
                          </div>
                          <span className="text-[10px] text-brand-purple-dark/50 font-sans font-semibold">
                            From: {q.name} ({q.email}) | Phone: {q.phone}
                          </span>
                        </div>
                        <span className="text-[10px] text-brand-purple-dark/40 font-mono font-medium">{q.date}</span>
                      </div>

                      <p className="text-xs text-brand-purple-dark/80 font-medium leading-relaxed italic bg-brand-pink-light/20 p-3 rounded-xl">
                        "{q.message}"
                      </p>

                      {q.status === 'Unread' && (
                        <div className="flex justify-end">
                          <button
                            onClick={() => onReplyQuery(q.id)}
                            className="inline-flex items-center gap-1 bg-brand-purple-dark hover:bg-brand-pink-rose text-white text-[10px] font-bold font-sans uppercase tracking-wider px-3.5 py-1.5 rounded-lg shadow-sm cursor-pointer"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Mark as Replied</span>
                          </button>
                        </div>
                      )}

                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
