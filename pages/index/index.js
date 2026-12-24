// pages/menu/menu.js
Page({
  data: {
    // 商家信息
    storeName: "私房菜",
    deliveryFee: 3,
    minOrderAmount: 20,
    
    // 当前选中分类
    currentCategory: 0,
    toView: "category-0",
    
    // 搜索相关
    searchText: "",
    isSearching: false,
    
    // 购物车相关
    cartItems: [],
    totalQuantity: 0,
    totalPrice: 0,
    showCartPanel: false,
    
    // 原始数据（未搜索过滤）
    originalCategories: [],
    
    // 分类和菜品数据
    categories: [
      {
        id: 1,
        name: "推荐菜品",
        foods: [
          {
            id: 101,
            name: "麻辣香锅",
            description: "十种食材自由搭配，麻辣鲜香",
            price: 38.8,
            sales: 256,
            image: "/pages/images/001.jpg",
            quantity: 0
          },
          {
            id: 102,
            name: "水煮鱼",
            description: "选用新鲜草鱼，麻辣鲜嫩",
            price: 58,
            sales: 189,
            image: "/pages/images/002fish.jpeg",
            quantity: 0
          }
        ]
      },
      {
        id: 2,
        name: "川菜系列",
        foods: [
          {
            id: 201,
            name: "宫保鸡丁",
            description: "经典川菜，酸甜麻辣",
            price: 32,
            sales: 312,
            image: "/pages/images/003gongbaojidin.jpeg",
            quantity: 0
          },
          {
            id: 202,
            name: "麻婆豆腐",
            description: "豆腐嫩滑，麻辣过瘾",
            price: 26,
            sales: 428,
            image: "/pages/images/004mapodoufu.jpg",
            quantity: 0
          }
        ]
      },
      {
        id: 3,
        name: "湘菜系列",
        foods: [
          {
            id: 301,
            name: "剁椒鱼头",
            description: "湘菜代表，酸辣开胃",
            price: 68,
            sales: 156,
            image: "/pages/images/005duojiaoyutou.jpg",
            quantity: 0
          }
        ]
      },
      {
        id: 4,
        name: "凉菜系列",
        foods: [
          {
            id: 401,
            name: "拍黄瓜",
            description: "清爽开胃，蒜香浓郁",
            price: 12,
            sales: 523,
            image: "/pages/images/006paihuanggua.jpg",
            quantity: 0
          }
        ]
      },
      {
        id: 5,
        name: "主食小吃",
        foods: [
          {
            id: 501,
            name: "担担面",
            description: "四川传统小吃",
            price: 18,
            sales: 156,
            image: "/pages/images/007dandanmian.jpg",
            quantity: 0
          }
        ]
      }
    ]
  },

  onLoad: function(options) {
    // 保存本地数据作为兜底，用于搜索后重置
    this.setData({
      originalCategories: JSON.parse(JSON.stringify(this.data.categories))
    });
    
    // 计算初始购物车数据
    this.calculateCartTotal();
    
    // 从云数据库加载菜单（成功则覆盖本地数据）
    this.loadCategoriesFromCloud();
  },

  // 从云数据库加载菜单（失败时保留本地兜底数据）
  loadCategoriesFromCloud: function() {
    if (!wx.cloud) return;
    try {
      const db = wx.cloud.database();
      db.collection('categories').get({
        success: (res) => {
          const categories = (res.data || []).slice().sort((a, b) => (a.id || 0) - (b.id || 0));
          if (categories.length > 0) {
            // 归一化：确保每个菜品有 quantity 字段
            categories.forEach(cat => {
              cat.foods = cat.foods || [];
              cat.foods.forEach(food => {
                food.quantity = food.quantity || 0;
              });
            });
            this.setData({
              categories: JSON.parse(JSON.stringify(categories)),
              originalCategories: JSON.parse(JSON.stringify(categories))
            });
          }
        },
        fail: (err) => {
          console.log('云数据库加载菜单失败，使用本地菜单数据', err);
        }
      });
    } catch (e) {
      console.log('云开发未初始化，使用本地菜单数据', e);
    }
  },

  // 搜索输入处理
  onSearchInput: function(e) {
    const searchText = e.detail.value.trim();
    this.setData({ searchText });
    
    if (searchText === "") {
      // 重置为原始数据
      this.setData({
        categories: JSON.parse(JSON.stringify(this.data.originalCategories)),
        isSearching: false
      }, () => {
        // 重置后同步菜品数量
        this.syncFoodQuantities();
      });
      return;
    }
    
    this.setData({ isSearching: true });
    
    // 深拷贝原始数据
    const filteredCategories = JSON.parse(JSON.stringify(this.data.originalCategories));
    
    // 过滤菜品
    const resultCategories = filteredCategories.map(category => {
      const filteredFoods = category.foods.filter(food => 
        food.name.includes(searchText) || 
        food.description.includes(searchText)
      );
      
      return {
        ...category,
        foods: filteredFoods
      };
    }).filter(category => category.foods.length > 0); // 只保留有菜品的分类
    
    this.setData({ categories: resultCategories });
    
    // 如果有搜索结果，跳转到第一个分类
    if (resultCategories.length > 0) {
      this.setData({
        currentCategory: 0,
        toView: "category-0"
      });
    }
  },

  // 分类切换
  onCategoryChange: function(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentCategory: index,
      toView: `category-${index}`
    });
  },

  // 打开规格选择页
  onShowSpecs: function(e) {
    const food = e.currentTarget.dataset.food;
    // 保存当前菜品，供规格页读取
    wx.setStorageSync('currentFood', food);
    wx.navigateTo({
      url: '/pages/spec/spec'
    });
  },

  // 直接减少菜品数量
  onDecrease: function(e) {
    const food = e.currentTarget.dataset.food;
    const categories = [...this.data.categories];
    
    categories.forEach(category => {
      category.foods.forEach(item => {
        if (item.id === food.id && item.quantity > 0) {
          item.quantity -= 1;
          
          // 从购物车中移除对应数量的商品
          this.removeFromCart(food.id, 1);
        }
      });
    });
    
    this.setData({ categories }, () => {
      this.calculateCartTotal();
    });
  },

  // 直接增加菜品数量
  onIncrease: function(e) {
    const food = e.currentTarget.dataset.food;
    const categories = [...this.data.categories];
    
    categories.forEach(category => {
      category.foods.forEach(item => {
        if (item.id === food.id) {
          item.quantity = (item.quantity || 0) + 1;
          
          // 添加到购物车（使用默认规格）
          this.addToCart(item, 1);
        }
      });
    });
    
    this.setData({ categories }, () => {
      this.calculateCartTotal();
    });
  },

  // 去下单
  onCheckout: function() {
    const { totalPrice, minOrderAmount, cartItems } = this.data;
    console.log('点击去下单');
    if (totalPrice < minOrderAmount) {
      wx.showToast({
        title: `还需消费¥${minOrderAmount - totalPrice}`,
        icon: 'none'
      });
      return;
    }
    
    if (cartItems.length === 0) {
      wx.showToast({
        title: '购物车为空',
        icon: 'none'
      });
      return;
    }
    
    // 保存购物车数据，供订单页读取
    try {
      wx.setStorageSync('cartItems', cartItems);
    } catch (e) {
      console.error('保存购物车数据失败:', e);
    }

    // 跳转到下单页面（order 是 tabBar 页面，必须用 switchTab）
    wx.switchTab({
      url: '/pages/order/order'
    });
  },

  // 切换购物车展开面板
  onToggleCart: function() {
    this.setData({ showCartPanel: !this.data.showCartPanel });
  },

  // 关闭购物车展开面板
  onCloseCart: function() {
    this.setData({ showCartPanel: false });
  },

  // 清空购物车
  onClearCart: function() {
    this.setData({ cartItems: [] }, () => {
      this.syncFoodQuantities();
      this.calculateCartTotal();
      this.setData({ showCartPanel: false });
      try {
        wx.setStorageSync('cartItems', []);
      } catch (e) {
        console.error('清空购物车失败:', e);
      }
    });
  },

  // 购物车面板：增加数量
  onCartIncrease: function(e) {
    const cartId = e.currentTarget.dataset.id;
    const cartItems = this.data.cartItems.map(item => {
      if (item.cartId === cartId) {
        const unitPrice = item.totalPrice / item.quantity;
        const quantity = item.quantity + 1;
        return { ...item, quantity, totalPrice: Math.round(unitPrice * quantity * 100) / 100 };
      }
      return item;
    });
    this.applyCartItems(cartItems);
  },

  // 购物车面板：减少数量
  onCartDecrease: function(e) {
    const cartId = e.currentTarget.dataset.id;
    const cartItems = this.data.cartItems
      .map(item => {
        if (item.cartId === cartId && item.quantity > 0) {
          const unitPrice = item.totalPrice / item.quantity;
          const quantity = item.quantity - 1;
          return { ...item, quantity, totalPrice: Math.round(unitPrice * quantity * 100) / 100 };
        }
        return item;
      })
      .filter(item => item.quantity > 0);
    this.applyCartItems(cartItems);
  },

  // 更新购物车并同步各菜品数量、总价
  applyCartItems: function(cartItems) {
    this.setData({ cartItems }, () => {
      this.syncFoodQuantities();
      this.calculateCartTotal();
      try {
        wx.setStorageSync('cartItems', cartItems);
      } catch (e) {
        console.error('保存购物车失败:', e);
      }
    });
  },

  // ============== 辅助方法 ==============
  
  // 计算购物车总数和总价（以购物车为准，包含规格加价）
  calculateCartTotal: function() {
    const cartItems = this.data.cartItems;
    let totalQuantity = 0;
    let totalPrice = 0;
    
    cartItems.forEach(item => {
      totalQuantity += item.quantity;
      totalPrice += item.totalPrice || (item.price * item.quantity);
    });
    
    // 保留两位小数
    totalPrice = Math.round(totalPrice * 100) / 100;
    
    this.setData({
      totalQuantity,
      totalPrice
    });
  },

  // 添加到购物车
  addToCart: function(food, quantity) {
    const cartItem = {
      ...food,
      cartId: `${food.id}-${Date.now()}`,
      quantity: quantity,
      selectedSpecs: [],
      unitPrice: food.price,
      totalPrice: food.price * quantity
    };
    
    const cartItems = [...this.data.cartItems];
    cartItems.push(cartItem);
    
    this.setData({ cartItems });
  },

  // 从购物车移除
  removeFromCart: function(foodId, quantity) {
    let cartItems = [...this.data.cartItems];
    
    for (let i = cartItems.length - 1; i >= 0; i--) {
      if (cartItems[i].id === foodId) {
        if (cartItems[i].quantity <= quantity) {
          cartItems.splice(i, 1);
        } else {
          cartItems[i].quantity -= quantity;
          cartItems[i].totalPrice = cartItems[i].unitPrice * cartItems[i].quantity;
        }
        break;
      }
    }
    
    this.setData({ cartItems });
  },

  // 页面卸载时清理数据
  onUnload: function() {
    // 可以在这里保存购物车数据到本地存储
    try {
      wx.setStorageSync('cartItems', this.data.cartItems);
    } catch (e) {
      console.error('保存购物车数据失败:', e);
    }
  },

  // 页面显示时恢复数据
  onShow: function() {
    // 从本地存储恢复购物车数据
    try {
      const cartItems = wx.getStorageSync('cartItems') || [];
      this.setData({ cartItems });
      
      // 同步菜品数量，恢复购物车总数和总价
      this.syncFoodQuantities();
      this.calculateCartTotal();
    } catch (e) {
      console.error('恢复购物车数据失败:', e);
    }
  },

  // 根据购物车数据同步各菜品的数量
  syncFoodQuantities: function() {
    const categories = JSON.parse(JSON.stringify(this.data.categories));
    const cartItems = this.data.cartItems;

    // 先清空所有菜品数量
    categories.forEach(category => {
      category.foods.forEach(food => {
        food.quantity = 0;
      });
    });

    // 根据购物车累加数量
    cartItems.forEach(item => {
      categories.forEach(category => {
        category.foods.forEach(food => {
          if (food.id === item.id) {
            food.quantity += item.quantity;
          }
        });
      });
    });

    this.setData({ categories });
  }
});