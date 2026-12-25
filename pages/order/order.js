// pages/order/order.js
Page({
  data: {
    orderItems: [],
    address: null,
    remark: '',
    deliveryFee: 3,
    goodsAmount: 0,
    totalPrice: 0
  },

  onShow: function() {
    // tabBar 页面每次显示时从缓存读取购物车数据
    const orderItems = wx.getStorageSync('cartItems') || [];
    this.setData({ orderItems });
    this.calculateTotal();
  },

  // 计算金额
  calculateTotal: function() {
    const orderItems = this.data.orderItems;
    let goodsAmount = 0;
    orderItems.forEach(item => {
      goodsAmount += item.totalPrice || (item.price * item.quantity);
    });
    goodsAmount = Math.round(goodsAmount * 100) / 100;
    const totalPrice = Math.round((goodsAmount + this.data.deliveryFee) * 100) / 100;
    this.setData({ goodsAmount, totalPrice });
  },

  // 选择收货地址
  selectAddress: function() {
    wx.chooseAddress({
      success: (res) => {
        this.setData({ address: res });
      },
      fail: () => {
        // 用户取消或未授权，忽略
      }
    });
  },

  // 减少商品数量
  decreaseItem: function(e) {
    const cartId = e.currentTarget.dataset.id;
    const orderItems = this.data.orderItems
      .map(item => {
        if (item.cartId === cartId && item.quantity > 0) {
          const unitPrice = item.totalPrice / item.quantity;
          const quantity = item.quantity - 1;
          return {
            ...item,
            quantity,
            totalPrice: Math.round(unitPrice * quantity * 100) / 100
          };
        }
        return item;
      })
      .filter(item => item.quantity > 0);

    this.setData({ orderItems });
    wx.setStorageSync('cartItems', orderItems);
    this.calculateTotal();
  },

  // 增加商品数量
  increaseItem: function(e) {
    const cartId = e.currentTarget.dataset.id;
    const orderItems = this.data.orderItems.map(item => {
      if (item.cartId === cartId) {
        const unitPrice = item.totalPrice / item.quantity;
        const quantity = item.quantity + 1;
        return {
          ...item,
          quantity,
          totalPrice: Math.round(unitPrice * quantity * 100) / 100
        };
      }
      return item;
    });

    this.setData({ orderItems });
    wx.setStorageSync('cartItems', orderItems);
    this.calculateTotal();
  },

  // 编辑备注
  editRemark: function() {
    wx.showModal({
      title: '订单备注',
      editable: true,
      placeholderText: '请输入备注内容',
      content: this.data.remark,
      success: (res) => {
        if (res.confirm) {
          this.setData({ remark: res.content || '' });
        }
      }
    });
  },

  // 提交订单
  submitOrder: function() {
    if (!this.data.address) {
      wx.showToast({ title: '请先选择收货地址', icon: 'none' });
      return;
    }
    if (this.data.orderItems.length === 0) {
      wx.showToast({ title: '购物车为空', icon: 'none' });
      return;
    }

    // 模拟下单成功（实际应调用后端接口 + wx.requestPayment）
    wx.showToast({ title: '下单成功', icon: 'success' });

    // 清空购物车
    wx.setStorageSync('cartItems', []);
    this.setData({ orderItems: [], remark: '' });
    this.calculateTotal();
  }
});
