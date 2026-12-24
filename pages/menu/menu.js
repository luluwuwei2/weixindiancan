Page({
  data: {
    categories: [
      { id: 1, name: '全部菜品' },
      { id: 2, name: '热销推荐' },
      { id: 3, name: '新品上市' },
      { id: 4, name: '套餐优惠' },
      { id: 5, name: '酒水饮料' }
    ],
    currentCategory: 1,
    foods: [],
    loading: false,
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadFoods()
  },

  onShow() {
    // 页面显示时更新购物车角标
    const cart = wx.getStorageSync('cart') || []
    const totalCount = cart.reduce((total, item) => total + item.count, 0)
    
    if (wx.getTabBar) {
      wx.getTabBar().setData({
        'list[2].badge': totalCount > 0 ? totalCount.toString() : ''
      })
    }
  },

  // 切换分类
  switchCategory(e) {
    const categoryId = e.currentTarget.dataset.id
    this.setData({
      currentCategory: categoryId,
      foods: [],
      page: 1,
      hasMore: true
    })
    this.loadFoods()
  },

  // 加载菜品数据
  loadFoods() {
    if (this.data.loading || !this.data.hasMore) return
    
    this.setData({ loading: true })
    
    // 模拟网络请求
    setTimeout(() => {
      const mockFoods = this.generateMockFoods(this.data.currentCategory)
      
      this.setData({
        foods: [...this.data.foods, ...mockFoods],
        page: this.data.page + 1,
        loading: false,
        hasMore: this.data.page < 3 // 模拟分页，最多3页
      })
    }, 500)
  },

  // 生成模拟菜品数据
  generateMockFoods(categoryId) {
    const baseFoods = [
      { id: 101, name: '经典牛肉汉堡', price: 38, description: '澳洲牛肉+秘制酱料', image: '/images/food1.jpg', sales: 125, category: 2 },
      { id: 102, name: '芝士培根汉堡', price: 42, description: '双重芝士+烟熏培根', image: '/images/food2.jpg', sales: 89, category: 2 },
      { id: 103, name: '黑松露披萨', price: 88, description: '意大利进口黑松露', image: '/images/food3.jpg', sales: 45, category: 3 },
      { id: 104, name: '海鲜意面', price: 58, description: '新鲜大虾+青口贝', image: '/images/food4.jpg', sales: 67, category: 1 },
      { id: 105, name: '凯撒沙拉', price: 32, description: '罗马生菜+帕玛森芝士', image: '/images/food5.jpg', sales: 78, category: 1 },
      { id: 106, name: '芒果奶昔', price: 25, description: '新鲜芒果+鲜牛奶', image: '/images/food6.jpg', sales: 156, category: 5 },
      { id: 107, name: '双人套餐A', price: 128, description: '汉堡+小食+饮品', image: '/images/combo1.jpg', sales: 203, category: 4 },
      { id: 108, name: '下午茶套餐', price: 68, description: '甜点+咖啡', image: '/images/combo2.jpg', sales: 92, category: 4 }
    ]
    
    if (categoryId === 1) {
      return baseFoods.slice((this.data.page - 1) * 4, this.data.page * 4)
    } else {
      return baseFoods
        .filter(food => food.category === categoryId)
        .slice((this.data.page - 1) * 4, this.data.page * 4)
    }
  },

  // 滚动加载更多
  onReachBottom() {
    this.loadFoods()
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      foods: [],
      page: 1,
      hasMore: true
    })
    this.loadFoods()
    wx.stopPullDownRefresh()
  },

  // 添加到购物车
  addToCart(e) {
    const food = e.currentTarget.dataset.food
    const cart = wx.getStorageSync('cart') || []
    
    const index = cart.findIndex(item => item.id === food.id)
    
    if (index > -1) {
      cart[index].count += 1
    } else {
      cart.push({
        ...food,
        count: 1,
        selected: true
      })
    }
    
    wx.setStorageSync('cart', cart)
    
    // 显示添加成功提示
    wx.showToast({
      title: '已添加到购物车',
      icon: 'success',
      duration: 1500
    })
    
    // 更新购物车角标
    this.updateCartBadge()
  },

  // 更新购物车角标
  updateCartBadge() {
    const cart = wx.getStorageSync('cart') || []
    const totalCount = cart.reduce((total, item) => total + item.count, 0)
    
    if (wx.getTabBar) {
      wx.getTabBar().setData({
        'list[2].badge': totalCount > 0 ? totalCount.toString() : ''
      })
    }
  },

  // 跳转到菜品详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `./detail?id=${id}`
    })
  }
})