import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Lấy giỏ hàng từ két sắt LocalStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Lưu lại mỗi khi giỏ hàng thay đổi
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // HÀM THÊM VÀO GIỎ THÔNG MINH
  const addToCart = (newItem) => {
    setCart((prevCart) => {
      // Tìm xem trong giỏ đã có bức tranh này VÀ CÙNG KÍCH THƯỚC chưa?
      const existingIndex = prevCart.findIndex(
        (item) => 
          item.id === newItem.id && 
          item.customWidth === newItem.customWidth && 
          item.customHeight === newItem.customHeight
      );

      if (existingIndex >= 0) {
        // Có rồi -> Tăng số lượng (VD: Khách dán 2 bức tường giống hệt nhau)
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      } else {
        // Tranh mới, hoặc tranh cũ nhưng kích thước khác -> Tách thành dòng mới
        return [...prevCart, { ...newItem, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prev) => {
      const newCart = [...prev];
      newCart[index].quantity = newQuantity;
      return newCart;
    });
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);