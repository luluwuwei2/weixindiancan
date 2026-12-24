// pages/cart/cart.js
Page({
  data: {
    cartItems: [],
    totalPrice: 0,
    selectedAll: true
  },
  
  onLoad: function() {
    this.loadCartItems();
  },
  
  // 计算总价
  calculateTotal: function() {
    let total = 0;
    this.data.cartItems.forEach(item => {
      if (item.selected) {
        total += item.price * item.count;
      }
    });
    this.setData({ totalPrice: total });
  },
  
  // 下单
  createOrder: function() {
    const selectedItems = this.data.cartItems.filter(item => item.selected);
    if (selectedItems.length === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'none'
      });
      return;
    }
    
    wx.navigateTo({
      url: `/pages/order/create?items=${JSON.stringify(selectedItems)}`
    });
  }
});