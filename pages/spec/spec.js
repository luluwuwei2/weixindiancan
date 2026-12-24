// pages/spec/spec.js
Page({
  data: {
    food: null,
    specs: [],
    selectedSpecs: [],
    quantity: 1,
    totalPrice: 0
  },

  onLoad: function() {
    const food = wx.getStorageSync('currentFood');
    if (!food) {
      wx.showToast({ title: '菜品信息缺失', icon: 'none' });
      return;
    }
    const specs = this.generateSpecs(food);
    this.setData({
      food,
      specs,
      selectedSpecs: this.initializeSelectedSpecs(specs)
    });
    this.calculateTotalPrice();
  },

  // 生成规格数据（默认所有菜品都有辣度）
  generateSpecs: function(food) {
    const spiceGroup = {
      id: 1,
      title: '辣度',
      type: 'single',
      options: [
        { name: '微辣', addPrice: 0, selected: true },
        { name: '中辣', addPrice: 0 },
        { name: '特辣', addPrice: 0 }
      ]
    };

    const extraSpecsMap = {
      101: [{
        id: 2,
        title: '加料',
        type: 'multiple',
        options: [
          { name: '加牛肉', addPrice: 8 },
          { name: '加午餐肉', addPrice: 5 },
          { name: '加豆皮', addPrice: 3 }
        ]
      }],
      102: [{
        id: 2,
        title: '鱼片大小',
        type: 'single',
        options: [
          { name: '常规', addPrice: 0, selected: true },
          { name: '大份', addPrice: 15 }
        ]
      }]
    };

    return [spiceGroup].concat(extraSpecsMap[food.id] || []);
  },

  // 初始化选中规格
  initializeSelectedSpecs: function(specs) {
    const selectedSpecs = [];
    specs.forEach(group => {
      group.options.forEach(option => {
        if (option.selected) {
          selectedSpecs.push({
            group: group.title,
            name: option.name,
            addPrice: option.addPrice
          });
        }
      });
    });
    return selectedSpecs;
  },

  // 更新选中规格
  updateSelectedSpecs: function(specs) {
    const selectedSpecs = [];
    specs.forEach(group => {
      group.options.forEach(option => {
        if (option.selected) {
          selectedSpecs.push({
            group: group.title,
            name: option.name,
            addPrice: option.addPrice
          });
        }
      });
    });
    return selectedSpecs;
  },

  // 计算总价
  calculateTotalPrice: function() {
    const { food, quantity, selectedSpecs } = this.data;
    if (!food) return;
    let total = food.price;
    selectedSpecs.forEach(spec => {
      total += spec.addPrice || 0;
    });
    total = Math.round(total * quantity * 100) / 100;
    this.setData({ totalPrice: total });
  },

  // 选择规格
  onSelectSpec: function(e) {
    const group = e.currentTarget.dataset.group;
    const spec = e.currentTarget.dataset.spec;
    const specs = this.data.specs.map(g => ({
      ...g,
      options: g.options.map(o => ({ ...o }))
    }));

    if (specs[group].type === 'single') {
      specs[group].options.forEach(option => {
        option.selected = false;
      });
    }
    specs[group].options[spec].selected = !specs[group].options[spec].selected;

    const selectedSpecs = this.updateSelectedSpecs(specs);
    this.setData({ specs, selectedSpecs });
    this.calculateTotalPrice();
  },

  // 减少数量
  onDecrease: function() {
    if (this.data.quantity > 1) {
      this.setData({ quantity: this.data.quantity - 1 });
      this.calculateTotalPrice();
    }
  },

  // 增加数量
  onIncrease: function() {
    this.setData({ quantity: this.data.quantity + 1 });
    this.calculateTotalPrice();
  },

  // 关闭页面
  onClose: function() {
    wx.navigateBack();
  },

  // 加入购物车
  onConfirm: function() {
    const { food, quantity, selectedSpecs, totalPrice } = this.data;
    if (!food) return;

    const cartItem = {
      ...food,
      cartId: `${food.id}-${Date.now()}`,
      quantity,
      selectedSpecs: [...selectedSpecs],
      unitPrice: food.price,
      totalPrice
    };

    let cartItems = wx.getStorageSync('cartItems') || [];
    cartItems.push(cartItem);
    wx.setStorageSync('cartItems', cartItems);

    wx.showToast({ title: '添加成功', icon: 'success', duration: 1500 });
    setTimeout(() => {
      wx.navigateBack();
    }, 600);
  }
});
