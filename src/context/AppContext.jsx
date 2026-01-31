import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import toast from "react-hot-toast";
import { getCategories, createOrder } from "../api/client.js";
import { sendWhatsApp } from "../lib/whatsapp.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");

  const [selectedCategoryId, setSelectedCategoryId] = useState("flex");
  const [length, setLength] = useState(10);
  const [width, setWidth] = useState(10);
  const [quantity, setQuantity] = useState(1);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [designLink, setDesignLink] = useState("");
  const [notes, setNotes] = useState("");

  const [cartItems, setCartItems] = useState([]);
  const [whatsAppMessage, setWhatsAppMessage] = useState("");
  const [showWhatsAppPreview, setShowWhatsAppPreview] = useState(false);

  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [orderError, setOrderError] = useState("");

  const [lastClickedCategory, setLastClickedCategory] = useState("flex");
  const [lastAddedItemId, setLastAddedItemId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setCategoriesLoading(true);
    setCategoriesError("");
    getCategories()
      .then((data) => {
        if (!cancelled) {
          const list = Array.isArray(data) ? data : [];
          setCategories(list);
          if (list.length && !list.some((c) => c.id === selectedCategoryId)) {
            setSelectedCategoryId(list[0].id);
          }
        }
      })
      .catch((err) => {
        if (!cancelled) setCategoriesError(err.message || "Failed to load categories.");
      })
      .finally(() => {
        if (!cancelled) setCategoriesLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) ?? categories[0],
    [categories, selectedCategoryId]
  );

  const unitPrice = useMemo(() => {
    const l = Number(length) || 0;
    const w = Number(width) || 0;
    const rate = selectedCategory?.baseRate ?? 0;
    return l * w * rate;
  }, [length, width, selectedCategory]);

  const lineTotal = useMemo(() => {
    const q = Number(quantity) || 0;
    return unitPrice * q;
  }, [unitPrice, quantity]);

  const grandTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.total, 0),
    [cartItems]
  );

  const addToCart = () => {
    const l = Number(length);
    const w = Number(width);
    const q = Number(quantity);
    if (!l || !w || !q || l <= 0 || w <= 0 || q <= 0) return;
    const newItem = {
      id: Date.now(),
      categoryId: selectedCategory.id,
      categoryName: selectedCategory.name,
      length: l,
      width: w,
      quantity: q,
      unitPrice,
      total: lineTotal,
    };
    setCartItems((prev) => [...prev, newItem]);
    setLastAddedItemId(newItem.id);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const generateWhatsAppPreview = () => {
    if (!customerName?.trim() || !customerPhone?.trim()) return;
    if (cartItems.length === 0) return;
    const lines = [
      "📦 *PrintFlow Order Confirmation*",
      "",
      `👤 Customer: ${customerName}`,
      `📱 WhatsApp: ${customerPhone}`,
      ...(designLink ? [`🎨 Design Link/File: ${designLink}`] : []),
      ...(notes ? [`📝 Notes: ${notes}`] : []),
      "",
      "🧾 *Order Summary*",
      ...cartItems.flatMap((item, i) => [
        `${i + 1}. ${item.categoryName} — ${item.length} x ${item.width}  | Qty: ${item.quantity}`,
        `   Unit: ₹${item.unitPrice.toFixed(2)}  | Line Total: ₹${item.total.toFixed(2)}`,
      ]),
      "",
      `💰 *Grand Total:* ₹${grandTotal.toFixed(2)}`,
      "",
      "✅ We have received your order. Our team will review the design and confirm the final delivery timeline shortly.",
      "",
      "– Team PrintFlow",
    ];
    setWhatsAppMessage(lines.join("\n"));
    setShowWhatsAppPreview(true);
  };

  const placeOrder = async () => {
    if (!customerName?.trim() || !customerPhone?.trim()) {
      setOrderError("Please fill Customer Name and WhatsApp Number.");
      return;
    }
    if (cartItems.length === 0) {
      setOrderError("Cart is empty. Add at least one item.");
      return;
    }
    setOrderError("");
    setOrderPlaced(null);
    setPlacingOrder(true);
    try {
      const order = await createOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        designLink: designLink.trim(),
        notes: notes.trim(),
        items: cartItems.map(({ id, ...rest }) => rest),
        grandTotal,
      });
      setOrderPlaced(order);
      setCartItems([]);
      setCustomerName("");
      setCustomerPhone("");
      setDesignLink("");
      setNotes("");
      setShowWhatsAppPreview(false);
      toast.success(`Order placed: ${order.id}`);

      // Open WhatsApp "click-to-chat" with prefilled confirmation message (client-side)
      try {
        const sent = sendWhatsApp(customerPhone.trim(), order.id);
        if (sent) {
          toast.success("Opened WhatsApp chat for confirmation");
        } else {
          // If number looks invalid or popup blocked, don't treat as fatal
          toast((t) => (
            <span>
              Unable to open WhatsApp automatically. Please ensure the number is valid and try <a href={`https://wa.me/${customerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(`Your order ${order.id} has been placed ✅`)}`} target="_blank" rel="noreferrer">manually</a>.
            </span>
          ));
        }
      } catch (err) {
        // ignore
      }
    } catch (err) {
      const msg = err.message || "Failed to place order.";
      setOrderError(msg);
      toast.error(msg);
    } finally {
      setPlacingOrder(false);
    }
  };

  const resetOrderSuccess = () => {
    setOrderPlaced(null);
    setOrderError("");
  };

  const value = useMemo(
    () => ({
      categories,
      categoriesLoading,
      categoriesError,
      selectedCategoryId,
      setSelectedCategoryId,
      selectedCategory,
      length,
      setLength,
      width,
      setWidth,
      quantity,
      setQuantity,
      unitPrice,
      lineTotal,
      grandTotal,
      cartItems,
      addToCart,
      removeFromCart,
      customerName,
      setCustomerName,
      customerPhone,
      setCustomerPhone,
      designLink,
      setDesignLink,
      notes,
      setNotes,
      whatsAppMessage,
      showWhatsAppPreview,
      setShowWhatsAppPreview,
      generateWhatsAppPreview,
      placingOrder,
      orderPlaced,
      orderError,
      placeOrder,
      resetOrderSuccess,
      lastClickedCategory,
      setLastClickedCategory,
      lastAddedItemId,
    }),
    [
      categories,
      categoriesLoading,
      categoriesError,
      selectedCategoryId,
      selectedCategory,
      length,
      width,
      quantity,
      unitPrice,
      lineTotal,
      grandTotal,
      cartItems,
      customerName,
      customerPhone,
      designLink,
      notes,
      whatsAppMessage,
      showWhatsAppPreview,
      placingOrder,
      orderPlaced,
      orderError,
      lastClickedCategory,
      lastAddedItemId,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
