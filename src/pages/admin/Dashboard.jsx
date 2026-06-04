import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Menu,
  UserCircle,
  AlertTriangle,
  Activity,
  Tags,
} from "lucide-react";
import Swal from "sweetalert2";

const API_URL = "http://localhost:5000/api/products";

const defaultCategories = [
  { id: 1, name: "Men", image: "" },
  { id: 2, name: "Women", image: "" },
  { id: 3, name: "Kids", image: "" },
];

const defaultOrders = [
  {
    id: "#ORD101",
    customer: "Ashjal",
    total: 12999,
    status: "Delivered",
    date: "12/06/2025",
  },
  {
    id: "#ORD102",
    customer: "Rahul",
    total: 8999,
    status: "Pending",
    date: "19/08/2025",
  },
  {
    id: "#ORD103",
    customer: "Anu",
    total: 15999,
    status: "Processing",
    date: "23/08/2025",
  },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [mobileSidebar, setMobileSidebar] = useState(false);

  const [showProductModal, setShowProductModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [categoryEditId, setCategoryEditId] = useState(null);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(() => {
    return JSON.parse(localStorage.getItem("luxoraCategories")) || defaultCategories;
  });

  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("luxoraOrders")) || defaultOrders;
  });

  const [activities, setActivities] = useState(() => {
    return JSON.parse(localStorage.getItem("luxoraActivities")) || [
      "Dashboard opened",
      "Admin logged in",
    ];
  });

  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    brand: "",
    status: "Active",
    image: "",
  });

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    image: "",
  });

  const customers = [
    { name: "Ashjal", email: "ashjal@gmail.com" },
    { name: "Rahul", email: "rahul@gmail.com" },
    { name: "Anu", email: "anu@gmail.com" },
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("luxoraCategories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("luxoraOrders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("luxoraActivities", JSON.stringify(activities));
  }, [activities]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Failed to fetch products",
        background: "#09090b",
        color: "#fff",
      });
    }
  };

  const addActivity = (text) => {
    setActivities((prev) => [
      `${new Date().toLocaleString()} - ${text}`,
      ...prev,
    ]);
  };

  const filteredProducts = products.filter(
    (item) =>
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase()) ||
      item.brand?.toLowerCase().includes(search.toLowerCase()) ||
      item.status?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCategories = categories.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter(
    (item) =>
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.customer.toLowerCase().includes(search.toLowerCase()) ||
      item.status.toLowerCase().includes(search.toLowerCase()) ||
      item.date.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCustomers = customers.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockProducts = products.filter((item) => Number(item.stock) <= 5);
  const totalRevenue = orders.reduce((sum, item) => sum + item.total, 0);

  const openAddModal = () => {
    setEditId(null);
    setProductForm({
      name: "",
      price: "",
      stock: "",
      category: "",
      brand: "",
      status: "Active",
      image: "",
    });
    setShowProductModal(true);
  };

  const openEditModal = (product) => {
    setEditId(product._id);
    setProductForm({
      name: product.name || "",
      price: product.price || "",
      stock: product.stock || "",
      category: product.category || "",
      brand: product.brand || "",
      status: product.status || "Active",
      image: product.image || "",
    });
    setShowProductModal(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProductForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const saveProduct = async (e) => {
    e.preventDefault();

    try {
      const productData = {
        ...productForm,
        price: Number(productForm.price),
        stock: Number(productForm.stock),
      };

      if (editId) {
        await axios.put(`${API_URL}/${editId}`, productData);
        addActivity(`Product updated: ${productForm.name}`);
        showSuccess("Product Updated");
      } else {
        await axios.post(API_URL, productData);
        addActivity(`Product added: ${productForm.name}`);
        showSuccess("Product Added");
      }

      setShowProductModal(false);
      fetchProducts();
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Product save failed",
        text: error.response?.data?.message || "Check backend/API",
        background: "#09090b",
        color: "#fff",
      });
    }
  };

  const deleteProduct = (id) => {
    Swal.fire({
      title: "Delete Product?",
      text: "This product will be removed from MongoDB.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#eab308",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete",
      background: "#09090b",
      color: "#fff",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${API_URL}/${id}`);
          addActivity("Product deleted");
          fetchProducts();
          showSuccess("Product Deleted");
        } catch (error) {
          console.log(error);
          Swal.fire({
            icon: "error",
            title: "Delete failed",
            background: "#09090b",
            color: "#fff",
          });
        }
      }
    });
  };

  const openAddCategoryModal = () => {
    setCategoryEditId(null);
    setCategoryForm({
      name: "",
      image: "",
    });
    setShowCategoryModal(true);
  };

  const openEditCategoryModal = (category) => {
    setCategoryEditId(category.id);
    setCategoryForm(category);
    setShowCategoryModal(true);
  };

  const handleCategoryImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setCategoryForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const saveCategory = (e) => {
    e.preventDefault();

    if (categoryEditId) {
      setCategories((prev) =>
        prev.map((item) =>
          item.id === categoryEditId
            ? {
                ...categoryForm,
                id: categoryEditId,
              }
            : item
        )
      );

      addActivity(`Category updated: ${categoryForm.name}`);
      showSuccess("Category Updated");
    } else {
      const newCategory = {
        ...categoryForm,
        id: Date.now(),
      };

      setCategories((prev) => [...prev, newCategory]);
      addActivity(`Category added: ${categoryForm.name}`);
      showSuccess("Category Added");
    }

    setShowCategoryModal(false);
  };

  const deleteCategory = (id) => {
    Swal.fire({
      title: "Delete Category?",
      text: "This category will be removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#eab308",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete",
      background: "#09090b",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        const deletedCategory = categories.find((item) => item.id === id);
        setCategories((prev) => prev.filter((item) => item.id !== id));
        addActivity(`Category deleted: ${deletedCategory?.name}`);
      }
    });
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );

    addActivity(`Order ${id} changed to ${status}`);
  };

  const logout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");

    Swal.fire({
      icon: "success",
      title: "Logged Out",
      timer: 1000,
      showConfirmButton: false,
      background: "#09090b",
      color: "#fff",
    }).then(() => {
      navigate("/admin/login");
    });
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setMobileSidebar(false);
  };

  const showSuccess = (title) => {
    Swal.fire({
      icon: "success",
      title,
      timer: 1200,
      showConfirmButton: false,
      background: "#09090b",
      color: "#fff",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {mobileSidebar && (
        <div className="fixed inset-0 bg-black/80 z-40 md:hidden">
          <aside className="w-72 h-full bg-zinc-950 border-r border-zinc-800 p-6 relative">
            <button
              onClick={() => setMobileSidebar(false)}
              className="absolute top-5 right-5 text-white"
            >
              <X />
            </button>

            <SidebarContent
              activeTab={activeTab}
              switchTab={switchTab}
              logout={logout}
            />
          </aside>
        </div>
      )}

     <aside className="w-72 h-screen sticky top-0 bg-zinc-950 border-r border-zinc-800 p-6 hidden md:block relative">
        <SidebarContent
          activeTab={activeTab}
          switchTab={switchTab}
          logout={logout}
        />
      </aside>

      <main className="flex-1 p-5 md:p-10 overflow-y-auto">
        <div className="flex items-center gap-4 mb-8 md:hidden">
          <button
            onClick={() => setMobileSidebar(true)}
            className="bg-zinc-900 p-3 rounded-xl"
          >
            <Menu />
          </button>

          <h1 className="text-2xl font-bold text-yellow-500">Luxora Admin</h1>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-10">
          <div>
            <h2 className="text-3xl font-bold capitalize">{activeTab}</h2>
            <p className="text-zinc-400">Professional Luxora control panel</p>
          </div>

          <div className="flex gap-4 items-center">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-3.5 text-zinc-500"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${activeTab}...`}
                className="bg-zinc-900 border border-zinc-700 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-yellow-500 w-full"
              />
            </div>

            <div className="hidden md:flex items-center gap-3 bg-zinc-950 border border-zinc-800 px-4 py-3 rounded-xl">
              <UserCircle className="text-yellow-500" />
              <div>
                <p className="font-semibold text-sm">Admin</p>
                <p className="text-xs text-zinc-400">admin@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {activeTab === "dashboard" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
              <StatCard title="Total Products" value={products.length} />
              <StatCard title="Categories" value={categories.length} />
              <StatCard title="Total Orders" value={orders.length} />
              <StatCard title="Revenue" value={`₹${totalRevenue}`} />
            </div>

            {lowStockProducts.length > 0 && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-5 mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="text-yellow-500" />
                  <h3 className="font-bold text-yellow-500">Low Stock Alert</h3>
                </div>

                <p className="text-zinc-300">
                  {lowStockProducts.map((item) => item.name).join(", ")} need
                  stock update.
                </p>
              </div>
            )}

            <SectionTitle title="Revenue Chart" />
            <RevenueChart orders={orders} />

            <SectionTitle title="Recent Activity" />
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 mb-8">
              {activities.slice(0, 5).map((item, index) => (
                <p
                  key={index}
                  className="flex items-center gap-3 text-zinc-300 border-b border-zinc-800 py-3"
                >
                  <Activity size={16} className="text-yellow-500" />
                  {item}
                </p>
              ))}
            </div>

            <SectionTitle title="Recent Orders" />
            <OrderTable
              orders={filteredOrders}
              updateOrderStatus={updateOrderStatus}
            />
          </>
        )}

        {activeTab === "products" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <SectionTitle title="Products" />

              <button
                onClick={openAddModal}
                className="bg-yellow-500 text-black px-5 py-3 rounded-xl font-semibold flex items-center gap-2"
              >
                <Plus size={18} />
                Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item) => (
                  <ProductCard
                    key={item._id}
                    item={item}
                    openEditModal={openEditModal}
                    deleteProduct={deleteProduct}
                  />
                ))
              ) : (
                <p className="text-zinc-400">No products found</p>
              )}
            </div>
          </>
        )}

        {activeTab === "categories" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <SectionTitle title="Categories" />

              <button
                onClick={openAddCategoryModal}
                className="bg-yellow-500 text-black px-5 py-3 rounded-xl font-semibold flex items-center gap-2"
              >
                <Plus size={18} />
                Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((item) => (
                  <CategoryCard
                    key={item.id}
                    item={item}
                    openEditCategoryModal={openEditCategoryModal}
                    deleteCategory={deleteCategory}
                  />
                ))
              ) : (
                <p className="text-zinc-400">No categories found</p>
              )}
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <>
            <SectionTitle title="Orders" />
            <OrderTable
              orders={filteredOrders}
              updateOrderStatus={updateOrderStatus}
            />
          </>
        )}

        {activeTab === "customers" && (
          <>
            <SectionTitle title="Customers" />
            <Table
              headers={["Name", "Email"]}
              rows={filteredCustomers.map((c) => [c.name, c.email])}
            />
          </>
        )}
      </main>

      {showProductModal && (
        <ProductModal
          productForm={productForm}
          setProductForm={setProductForm}
          categories={categories}
          handleImageUpload={handleImageUpload}
          saveProduct={saveProduct}
          close={() => setShowProductModal(false)}
          editId={editId}
        />
      )}

      {showCategoryModal && (
        <CategoryModal
          categoryForm={categoryForm}
          setCategoryForm={setCategoryForm}
          handleCategoryImageUpload={handleCategoryImageUpload}
          saveCategory={saveCategory}
          close={() => setShowCategoryModal(false)}
          categoryEditId={categoryEditId}
        />
      )}
    </div>
  );
}

function SidebarContent({ activeTab, switchTab, logout }) {
  return (
    <>
      <h1 className="text-3xl font-bold text-yellow-500 mb-10">Luxora</h1>

      <div className="space-y-3">
        <SidebarBtn
          icon={<LayoutDashboard size={20} />}
          text="Dashboard"
          active={activeTab === "dashboard"}
          onClick={() => switchTab("dashboard")}
        />

        <SidebarBtn
          icon={<Package size={20} />}
          text="Products"
          active={activeTab === "products"}
          onClick={() => switchTab("products")}
        />

        <SidebarBtn
          icon={<Tags size={20} />}
          text="Categories"
          active={activeTab === "categories"}
          onClick={() => switchTab("categories")}
        />

        <SidebarBtn
          icon={<ShoppingCart size={20} />}
          text="Orders"
          active={activeTab === "orders"}
          onClick={() => switchTab("orders")}
        />

        <SidebarBtn
          icon={<Users size={20} />}
          text="Customers"
          active={activeTab === "customers"}
          onClick={() => switchTab("customers")}
        />
      </div>

      <button
        onClick={logout}
        className="absolute bottom-8 flex items-center gap-3 text-red-400 hover:text-red-300"
      >
        <LogOut size={20} />
        Logout
      </button>
    </>
  );
}

function ProductCard({ item, openEditModal, deleteProduct }) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex gap-5">
      <div className="w-24 h-24 bg-zinc-900 rounded-xl overflow-hidden flex items-center justify-center">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Package className="text-zinc-600" />
        )}
      </div>

      <div className="flex-1">
        <h3 className="font-bold">{item.name}</h3>
        <p className="text-zinc-400 text-sm">
          {item.brand} · {item.category}
        </p>

        <p className="text-yellow-500 font-semibold mt-1">₹{item.price}</p>

        <p className="text-sm mt-1">
          Stock:{" "}
          <span className={item.stock <= 5 ? "text-red-400" : "text-green-400"}>
            {item.stock}
          </span>
        </p>

        <p className="text-sm text-zinc-400">Status: {item.status}</p>
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={() => openEditModal(item)} className="text-yellow-500">
          <Edit />
        </button>

        <button onClick={() => deleteProduct(item._id)} className="text-red-500">
          <Trash2 />
        </button>
      </div>
    </div>
  );
}

function CategoryCard({ item, openEditCategoryModal, deleteCategory }) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
      <div className="h-40 bg-zinc-900 flex items-center justify-center">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Tags className="text-zinc-600" size={45} />
        )}
      </div>

      <div className="p-5 flex justify-between items-center">
        <h3 className="font-bold text-lg">{item.name}</h3>

        <div className="flex gap-3">
          <button
            onClick={() => openEditCategoryModal(item)}
            className="text-yellow-500"
          >
            <Edit size={19} />
          </button>

          <button
            onClick={() => deleteCategory(item.id)}
            className="text-red-500"
          >
            <Trash2 size={19} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductModal({
  productForm,
  setProductForm,
  categories,
  handleImageUpload,
  saveProduct,
  close,
  editId,
}) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
      <form
        onSubmit={saveProduct}
        className="bg-zinc-950 border border-yellow-500/20 rounded-2xl p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-5 top-5 text-zinc-400 hover:text-white"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl font-bold text-yellow-500 mb-6">
          {editId ? "Edit Product" : "Add Product"}
        </h2>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full mb-4 text-zinc-300"
        />

        {productForm.image && (
          <img
            src={productForm.image}
            alt="preview"
            className="w-24 h-24 object-cover rounded-xl mb-4"
          />
        )}

        <input
          type="text"
          placeholder="Product Name"
          value={productForm.name}
          onChange={(e) =>
            setProductForm({ ...productForm, name: e.target.value })
          }
          required
          className="input"
        />

        <input
          type="number"
          placeholder="Price"
          value={productForm.price}
          onChange={(e) =>
            setProductForm({ ...productForm, price: e.target.value })
          }
          required
          className="input"
        />

        <input
          type="number"
          placeholder="Stock"
          value={productForm.stock}
          onChange={(e) =>
            setProductForm({ ...productForm, stock: e.target.value })
          }
          required
          className="input"
        />

        <select
          value={productForm.category}
          onChange={(e) =>
            setProductForm({ ...productForm, category: e.target.value })
          }
          required
          className="input"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Brand"
          value={productForm.brand}
          onChange={(e) =>
            setProductForm({ ...productForm, brand: e.target.value })
          }
          required
          className="input"
        />

        <select
          value={productForm.status}
          onChange={(e) =>
            setProductForm({ ...productForm, status: e.target.value })
          }
          className="input"
        >
          <option>Active</option>
          <option>Draft</option>
          <option>Out of Stock</option>
        </select>

        <button
          type="submit"
          className="w-full bg-yellow-500 text-black font-bold py-3 rounded-xl hover:bg-yellow-400"
        >
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
}

function CategoryModal({
  categoryForm,
  setCategoryForm,
  handleCategoryImageUpload,
  saveCategory,
  close,
  categoryEditId,
}) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
      <form
        onSubmit={saveCategory}
        className="bg-zinc-950 border border-yellow-500/20 rounded-2xl p-6 w-full max-w-md relative"
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-5 top-5 text-zinc-400 hover:text-white"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl font-bold text-yellow-500 mb-6">
          {categoryEditId ? "Edit Category" : "Add Category"}
        </h2>

        <label className="block mb-5 cursor-pointer">
          <div className="w-full h-44 rounded-2xl border-2 border-dashed border-yellow-500/40 bg-black flex items-center justify-center overflow-hidden">
            {categoryForm.image ? (
              <img
                src={categoryForm.image}
                alt="Category Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center">
                <Tags size={42} className="text-yellow-500 mx-auto mb-2" />
                <p className="text-zinc-300 font-semibold">
                  Upload Category Image
                </p>
                <p className="text-zinc-500 text-sm">
                  Click here to choose image
                </p>
              </div>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleCategoryImageUpload}
            className="hidden"
          />
        </label>

        <input
          type="text"
          placeholder="Category Name"
          value={categoryForm.name}
          onChange={(e) =>
            setCategoryForm({
              ...categoryForm,
              name: e.target.value,
            })
          }
          required
          className="input"
        />

        <button
          type="submit"
          className="w-full bg-yellow-500 text-black font-bold py-3 rounded-xl hover:bg-yellow-400"
        >
          {categoryEditId ? "Update Category" : "Add Category"}
        </button>
      </form>
    </div>
  );
}

function OrderTable({ orders, updateOrderStatus }) {
  return (
    <div className="overflow-x-auto bg-zinc-950 border border-zinc-800 rounded-2xl">
      <table className="w-full text-left">
        <thead className="bg-zinc-900 text-zinc-300">
          <tr>
            <th className="p-4">Order ID</th>
            <th className="p-4">Customer</th>
            <th className="p-4">Total</th>
            <th className="p-4">Status</th>
            <th className="p-4">Date</th>
          </tr>
        </thead>

        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr key={order.id} className="border-t border-zinc-800">
                <td className="p-4">{order.id}</td>
                <td className="p-4">{order.customer}</td>
                <td className="p-4">₹{order.total}</td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value)
                    }
                    className="bg-black border border-zinc-700 rounded-lg p-2"
                  >
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>
                <td className="p-4">{order.date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-5 text-center text-zinc-400">
                No orders found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function RevenueChart({ orders }) {
  const max = Math.max(...orders.map((item) => item.total), 1);

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 mb-8">
      <div className="flex items-end gap-6 h-56">
        {orders.map((item) => (
          <div key={item.id} className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-yellow-500 rounded-t-xl"
              style={{ height: `${(item.total / max) * 180}px` }}
            ></div>

            <p className="text-xs text-zinc-400 mt-3">{item.id}</p>
            <p className="text-xs text-yellow-500">₹{item.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SidebarBtn({ icon, text, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
        active
          ? "bg-yellow-500 text-black font-semibold"
          : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
      }`}
    >
      {icon}
      {text}
    </button>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-lg">
      <p className="text-zinc-400 text-sm">{title}</p>
      <h3 className="text-3xl font-bold text-yellow-500 mt-3">{value}</h3>
    </div>
  );
}

function SectionTitle({ title }) {
  return <h3 className="text-xl font-bold mb-5 text-yellow-500">{title}</h3>;
}

function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto bg-zinc-950 border border-zinc-800 rounded-2xl">
      <table className="w-full text-left">
        <thead className="bg-zinc-900 text-zinc-300">
          <tr>
            {headers.map((head) => (
              <th key={head} className="p-4">
                {head}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length > 0 ? (
            rows.map((row, index) => (
              <tr key={index} className="border-t border-zinc-800">
                {row.map((cell, i) => (
                  <td key={i} className="p-4 text-zinc-300">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={headers.length}
                className="p-5 text-center text-zinc-400"
              >
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}