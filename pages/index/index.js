// pages/menu/menu.js

// 辣度默认规格
const SPICE_GROUP = {
  title: '辣度',
  type: 'single',
  options: [
    { name: '不辣', addPrice: 0 },
    { name: '微辣', addPrice: 0 },
    { name: '中辣', addPrice: 0 },
    { name: '特辣', addPrice: 0 }
  ]
};

// 各菜品的口味/规格配置（key 为菜品 id）
const FOOD_SPECS = {
  101: [SPICE_GROUP, { title: '加料', type: 'multiple', options: [
    { name: '加牛肉', addPrice: 8 },
    { name: '加午餐肉', addPrice: 5 },
    { name: '加豆皮', addPrice: 3 }
  ]}],
  102: [SPICE_GROUP, { title: '鱼片份量', type: 'single', options: [
    { name: '常规', addPrice: 0 },
    { name: '大份', addPrice: 15 }
  ]}],
  103: [SPICE_GROUP, { title: '加料', type: 'multiple', options: [
    { name: '加鸭血', addPrice: 5 },
    { name: '加毛肚', addPrice: 8 }
  ]}],
  104: [SPICE_GROUP, { title: '酸度', type: 'single', options: [
    { name: '微酸', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '加酸', addPrice: 0 }
  ]}],
  202: [SPICE_GROUP, { title: '麻度', type: 'single', options: [
    { name: '微麻', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '重麻', addPrice: 0 }
  ]}],
  301: [SPICE_GROUP, { title: '鱼头份量', type: 'single', options: [
    { name: '常规', addPrice: 0 },
    { name: '大份', addPrice: 20 }
  ]}],
  401: [{ title: '蒜量', type: 'single', options: [
    { name: '少蒜', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '多蒜', addPrice: 0 }
  ]}],
  404: [{ title: '蒜量', type: 'single', options: [
    { name: '少蒜', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '多蒜', addPrice: 0 }
  ]}],
  501: [SPICE_GROUP, { title: '面量', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加面', addPrice: 3 }
  ]}],
  502: [SPICE_GROUP, { title: '份量', type: 'single', options: [
    { name: '8个', addPrice: 0 },
    { name: '12个', addPrice: 6 }
  ]}],
  503: [
    { title: '口味', type: 'single', options: [
      { name: '正常', addPrice: 0 },
      { name: '少油', addPrice: 0 },
      { name: '加辣', addPrice: 0 }
    ]},
    { title: '加料', type: 'multiple', options: [
      { name: '加蛋', addPrice: 2 },
      { name: '加火腿', addPrice: 3 },
      { name: '加虾仁', addPrice: 5 },
      { name: '加腊肠', addPrice: 4 }
    ]}
  ],
  504: [SPICE_GROUP, { title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加醋', addPrice: 0 },
    { name: '少辣', addPrice: 0 }
  ]}],
  601: [{ title: '口味', type: 'single', options: [
    { name: '偏甜', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '偏咸', addPrice: 0 }
  ]}],
  603: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏甜', addPrice: 0 },
    { name: '偏酸', addPrice: 0 }
  ]}],
  604: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '微辣', addPrice: 0 },
    { name: '加辣', addPrice: 0 }
  ]}],
  605: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '微辣', addPrice: 0 }
  ]}],
  606: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '微辣', addPrice: 0 }
  ]}],
  607: [SPICE_GROUP],
  701: [{ title: '蒜量', type: 'single', options: [
    { name: '少蒜', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '多蒜', addPrice: 0 }
  ]}],
  702: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏酸', addPrice: 0 },
    { name: '微辣', addPrice: 0 }
  ]}],
  704: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '微辣', addPrice: 0 }
  ]}],
  705: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '清淡', addPrice: 0 }
  ]}],
  801: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  802: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  803: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  804: [SPICE_GROUP, { title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏酸', addPrice: 0 },
    { name: '偏辣', addPrice: 0 }
  ]}],
  901: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏甜', addPrice: 0 },
    { name: '偏咸', addPrice: 0 }
  ]}],
  902: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加辣', addPrice: 0 }
  ]}],
  903: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  904: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加辣', addPrice: 0 }
  ]}],
  505: [{ title: '甜度', type: 'single', options: [
    { name: '无糖', addPrice: 0 },
    { name: '微甜', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  506: [{ title: '甜度', type: 'single', options: [
    { name: '无糖', addPrice: 0 },
    { name: '微甜', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  608: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  609: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '少盐', addPrice: 0 }
  ]}],
  610: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  706: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  805: [{ title: '加料', type: 'single', options: [
    { name: '原味', addPrice: 0 },
    { name: '加虾仁', addPrice: 3 },
    { name: '加肉末', addPrice: 2 }
  ]}],
  806: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '少盐', addPrice: 0 }
  ]}],
  905: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏甜', addPrice: 0 }
  ]}],
  906: [{ title: '口味', type: 'single', options: [
    { name: '清淡', addPrice: 0 },
    { name: '正常', addPrice: 0 }
  ]}],
  507: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加卤蛋', addPrice: 2 },
    { name: '加青菜', addPrice: 1 }
  ]}],
  509: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '微辣', addPrice: 0 },
    { name: '加辣', addPrice: 0 }
  ]}],
  510: [
    { title: '口味', type: 'single', options: [
      { name: '正常', addPrice: 0 },
      { name: '微辣', addPrice: 0 },
      { name: '加辣', addPrice: 0 }
    ]},
    { title: '加料', type: 'multiple', options: [
      { name: '加牛肉', addPrice: 6 },
      { name: '加虾仁', addPrice: 8 },
      { name: '加青菜', addPrice: 2 },
      { name: '加蛋', addPrice: 2 }
    ]}
  ],
  511: [
    { title: '口味', type: 'single', options: [
      { name: '正常', addPrice: 0 },
      { name: '少油', addPrice: 0 },
      { name: '加辣', addPrice: 0 }
    ]},
    { title: '加料', type: 'multiple', options: [
      { name: '加虾仁', addPrice: 6 },
      { name: '加火腿', addPrice: 3 },
      { name: '加叉烧', addPrice: 5 },
      { name: '加蛋', addPrice: 2 },
      { name: '加青菜', addPrice: 2 }
    ]}
  ],
  512: [
    { title: '口味', type: 'single', options: [
      { name: '正常', addPrice: 0 },
      { name: '少油', addPrice: 0 },
      { name: '加辣', addPrice: 0 }
    ]},
    { title: '加料', type: 'multiple', options: [
      { name: '加牛肉', addPrice: 6 },
      { name: '加蛋', addPrice: 2 },
      { name: '加虾仁', addPrice: 6 },
      { name: '加青菜', addPrice: 2 }
    ]}
  ],
  513: [{ title: '甜度', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '少甜', addPrice: 0 }
  ]}],
  514: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加醋', addPrice: 0 }
  ]}],
  515: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加紫菜', addPrice: 0 }
  ]}],
  516: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 }
  ]}],
  517: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '加辣', addPrice: 0 }
  ]}],
  611: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏甜', addPrice: 0 }
  ]}],
  612: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏甜', addPrice: 0 }
  ]}],
  613: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '偏甜', addPrice: 0 }
  ]}],
  614: [{ title: '蒜量', type: 'single', options: [
    { name: '少蒜', addPrice: 0 },
    { name: '正常', addPrice: 0 },
    { name: '多蒜', addPrice: 0 }
  ]}],
  615: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '少盐', addPrice: 0 }
  ]}],
  616: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '少盐', addPrice: 0 }
  ]}],
  617: [{ title: '熟度', type: 'single', options: [
    { name: '全熟', addPrice: 0 },
    { name: '半熟', addPrice: 0 },
    { name: '流心', addPrice: 0 }
  ]}],
  618: [{ title: '熟度', type: 'single', options: [
    { name: '全熟', addPrice: 0 },
    { name: '溏心', addPrice: 0 }
  ]}],
  707: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '少油', addPrice: 0 }
  ]}],
  708: [{ title: '口味', type: 'single', options: [
    { name: '正常', addPrice: 0 },
    { name: '微甜', addPrice: 0 }
  ]}]
};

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
    
    // 规格弹窗相关
    showSpecPanel: false,
    currentFood: null,
    currentSpecs: [],
    specSelectedSpecs: [],
    specQuantity: 1,
    specTotalPrice: 0,
    
    // 原始数据（未搜索过滤）
    originalCategories: [],
    
    // 分类和菜品数据
    categories: [
      {
        id: 1,
        name: "推荐菜品",
        foods: []
      },
      {
        id: 2,
        name: "川菜系列",
        foods: [
          {
            id: 101,
            name: "麻辣香锅",
            description: "十种食材自由搭配，麻辣鲜香",
            price: 9,
            sales: 256,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/001.jpg",
            recommend: true,
            quantity: 0
          },
          {
            id: 201,
            name: "宫保鸡丁",
            description: "经典川菜，酸甜麻辣",
            price: 8,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/003gongbaojidin.jpeg",
            recommend: true,
            quantity: 0
          },
          {
            id: 202,
            name: "麻婆豆腐",
            description: "豆腐嫩滑，麻辣过瘾",
            price: 8,
            sales: 428,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/004mapodoufu.jpg",
            recommend: true,
            quantity: 0
          },
          {
            id: 203,
            name: "回锅肉",
            description: "肥而不腻，蒜苗浓香",
            price: 10,
            sales: 287,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/010huiguorou.jpeg",
            quantity: 0
          },
          {
            id: 204,
            name: "鱼香肉丝",
            description: "咸甜酸辣，鱼香浓郁",
            price: 9,
            sales: 265,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/011yuxiangrousi.jpeg",
            quantity: 0
          },
          {
            id: 205,
            name: "水煮牛肉",
            description: "牛肉嫩滑，麻辣鲜香",
            price: 8,
            sales: 198,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/012shuizhuniurou.jpg",
            quantity: 0
          }
        ]
      },
      {
        id: 3,
        name: "湘菜系列",
        foods: [
         
          {
            id: 302,
            name: "农家小炒肉",
            description: "螺丝椒配五花，香辣下饭",
            price: 9,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/013nongjiaxiaochaorou.jpg",
            quantity: 0
          },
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
            price: 5,
            sales: 523,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/006paihuanggua.jpg",
            recommend: true,
            quantity: 0
          },
          {
            id: 402,
            name: "口水鸡",
            description: "红油麻辣，鸡肉鲜嫩",
            price: 9,
            sales: 234,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/016koushuiji.jpg",
            recommend: true,
            quantity: 0
          }
        ]
      },
      {
        id: 6,
        name: "家常热菜",
        foods: [
          {
            id: 601,
            name: "西红柿炒鸡蛋",
            description: "酸甜可口，家的味道",
            price: 7,
            sales: 456,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/021xihongshichaojidan.jpeg",
            recommend: true,
            quantity: 0
          },
          {
            id: 602,
            name: "青椒肉丝",
            description: "肉丝嫩滑，青椒脆爽",
            price: 9,
            sales: 398,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/022qingjiaorousi.jpeg",
            recommend: true,
            quantity: 0
          },
          {
            id: 603,
            name: "糖醋里脊",
            description: "外酥里嫩，酸甜开胃",
            price: 12,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/023tangculiji.jpg",
            quantity: 0
          },
          {
            id: 604,
            name: "红烧茄子",
            description: "软糯入味，酱香浓郁",
            price: 8,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/024hongshaoqiezi.jpeg",
            quantity: 0
          },
          {
            id: 605,
            name: "胡萝卜肉丝",
            description: "胡萝卜爽脆，肉丝嫩滑，家常下饭",
            price: 7,
            sales: 286,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/025huluoborousi.jpg",
            quantity: 0
          },
          {
            id: 606,
            name: "胡萝卜肉片",
            description: "肉片嫩滑，胡萝卜清甜，营养丰富",
            price: 8,
            sales: 198,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/026huluobochaoroupian.jpg",
            quantity: 0
          },
          {
            id: 607,
            name: "干煸花菜",
            description: "五花肉干香微辣，越嚼越香",
            price: 12,
            sales: 234,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/027ganbianhuacai.jpg",
            quantity: 0
          },
          {
            id: 611,
            name: "菠萝咕咾肉",
            description: "菠萝酸甜，肉块外酥里嫩",
            price: 12,
            sales: 268,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/040boluogulaorou.jpg",
            quantity: 0
          },
          {
            id: 612,
            name: "锅包肉",
            description: "外酥里嫩，酸甜可口",
            price: 12,
            sales: 245,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/041guobaorou.jpg",
            quantity: 0
          },
          {
            id: 613,
            name: "可乐鸡翅",
            description: "可乐入味的鸡翅，甜香软嫩",
            price: 12,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/042kelejichi.jpg",
            quantity: 0
          },
          {
            id: 614,
            name: "蒜香鸡翅",
            description: "蒜香浓郁，外焦里嫩",
            price: 12,
            sales: 276,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/043suanxaingjichi.jpg",
            quantity: 0
          },
          {
            id: 615,
            name: "炒鸡蛋",
            description: "金黄嫩滑，简单家常",
            price: 7,
            sales: 356,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/044chaojidan.jpeg",
            quantity: 0
          },
          {
            id: 616,
            name: "榨菜炒鸡蛋",
            description: "榨菜咸香，鸡蛋嫩滑",
            price: 3,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/045zhacaichaojidan.jpg",
            quantity: 0
          },
          {
            id: 617,
            name: "煎蛋",
            description: "单面煎，金黄流心",
            price: 1,
            sales: 412,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/046jiandan.jpg",
            quantity: 0
          },
          {
            id: 618,
            name: "煮鸡蛋",
            description: "原味水煮蛋，营养早餐",
            price: 1,
            sales: 389,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/047zhujidan.jpg",
            quantity: 0
          }
        ]
      },
      {
        id: 7,
        name: "家常素菜",
        foods: [
          {
            id: 702,
            name: "醋溜白菜",
            description: "酸香脆嫩，开胃下饭",
            price: 6,
            sales: 345,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/028culiubaicai.jpeg",
            quantity: 0
          },
          {
            id: 703,
            name: "干煸四季豆",
            description: "干香麻辣，越嚼越香",
            price: 7,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/029ganbiansijidou.jpeg",
            quantity: 0
          },
          {
            id: 704,
            name: "地三鲜",
            description: "茄子土豆青椒，酱香浓郁",
            price: 6,
            sales: 321,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/030disanxian.jpg",
            quantity: 0
          },
          {
            id: 705,
            name: "炒玉米",
            description: "玉米清甜，青豆火腿点缀，清爽解腻",
            price: 6,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/031chaoyumi.jpg",
            quantity: 0
          },
          {
            id: 706,
            name: "香菇青菜",
            description: "香菇鲜香，青菜爽脆，清淡营养",
            price: 4,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/048xiangguqingcai.png",
            quantity: 0
          },
          {
            id: 707,
            name: "炒生菜",
            description: "清脆爽口，蒜香十足",
            price: 4,
            sales: 298,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/049chaoshengcai.jpeg",
            quantity: 0
          },
          {
            id: 708,
            name: "炒南瓜",
            description: "南瓜软糯香甜，清淡养生",
            price: 3,
            sales: 267,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/050chaonangua.jpg",
            quantity: 0
          }
        ]
      },
      {
        id: 9,
        name: "家常炖菜",
        foods: [
          {
            id: 901,
            name: "红烧肉",
            description: "肥而不腻，入口即化",
            price: 10,
            sales: 356,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/036hongshaorou.jpeg",
            recommend: true,
            quantity: 0
          },
          {
            id: 902,
            name: "土豆炖牛腩",
            description: "牛腩软烂，土豆绵密",
            price: 9,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/037tudoudunniunan.jpeg",
            quantity: 0
          },
          {
            id: 903,
            name: "萝卜炖排骨",
            description: "汤鲜味浓，滋补暖胃",
            price: 7,
            sales: 201,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/038luobodunpaigu.jpg",
            quantity: 0
          },
          {
            id: 904,
            name: "小鸡炖蘑菇",
            description: "鸡肉鲜嫩，蘑菇浓香",
            price: 8,
            sales: 234,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/039xiaojidunmogu.jpg",
            quantity: 0
          },
          {
            id: 905,
            name: "番茄牛腩",
            description: "牛腩软烂，番茄酸甜开胃",
            price: 12,
            sales: 246,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/051fanqieniunan.jpg",
            quantity: 0
          },
        ]
      },
      {
        id: 8,
        name: "家常汤羹",
        foods: [
          {
            id: 801,
            name: "西红柿蛋汤",
            description: "酸甜清爽，解腻神器",
            price: 5,
            sales: 412,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/032xihongshijidantang.jpeg",
            quantity: 0
          },
          {
            id: 802,
            name: "冬瓜排骨汤",
            description: "清淡鲜美，滋补暖胃",
            price: 6,
            sales: 234,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/033dongguapaigutang.jpg",
            quantity: 0
          },
          {
            id: 803,
            name: "紫菜蛋花汤",
            description: "鲜香嫩滑，简单暖心",
            price: 5,
            sales: 389,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/034zicaidanhuatang.jpg",
            quantity: 0
          },
          {
            id: 805,
            name: "蒸蛋羹",
            description: "嫩滑如布丁，入口即化，宝宝最爱",
            price: 4,
            sales: 356,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/052zhengdangeng.jpeg",
            quantity: 0
          },
          {
            id: 806,
            name: "肉末蒸蛋",
            description: "肉末鲜香，蒸蛋嫩滑",
            price: 5,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/053roumozhengdan.jpeg",
            quantity: 0
          }
        ]
      },
      {
        id: 5,
        name: "主食小吃",
        foods: [
          {
            id: 503,
            name: "蛋炒饭",
            description: "粒粒分明，香气十足",
            price: 8,
            sales: 345,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/020danchaofan.jpeg",
            quantity: 0
          },
          {
            id: 505,
            name: "南瓜粥",
            description: "南瓜香甜，软糯易消化",
            price: 4,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/054nanguazhou.jpg",
            quantity: 0
          },
          {
            id: 507,
            name: "卤肉饭",
            description: "卤肉软糯，酱汁拌饭一绝",
            price: 6,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/055luroufan.jpg",
            quantity: 0
          },
          {
            id: 508,
            name: "重庆小面",
            description: "麻辣鲜香，劲道爽滑",
            price: 8,
            sales: 345,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/056chongqingxiaomian.jpg",
            quantity: 0
          },
          {
            id: 509,
            name: "炒粉",
            description: "粉条爽滑，锅气十足",
            price: 8,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/057chaofen.jpg",
            quantity: 0
          },
          {
            id: 510,
            name: "干炒牛河",
            description: "牛肉嫩滑，河粉干香",
            price: 8,
            sales: 267,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/058ganchaoniuhe.jpg",
            quantity: 0
          },
          {
            id: 511,
            name: "扬州炒饭",
            description: "配料丰富，粒粒分明",
            price: 8,
            sales: 334,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/059yangzhouchaofan.jpg",
            quantity: 0
          },
          {
            id: 512,
            name: "牛肉炒饭",
            description: "牛肉粒香，米饭入味",
            price: 8,
            sales: 278,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/060niurouchaofan.jpg",
            quantity: 0
          },
          {
            id: 513,
            name: "汤圆",
            description: "软糯香甜，暖心暖胃",
            price: 5,
            sales: 289,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/061tangyuan.jpg",
            quantity: 0
          },
          {
            id: 514,
            name: "饺子",
            description: "皮薄馅大，蘸醋更香",
            price: 8,
            sales: 356,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/062jiaozi.jpg",
            quantity: 0
          },
          {
            id: 515,
            name: "云吞",
            description: "皮薄馅嫩，汤鲜味美",
            price: 8,
            sales: 312,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/063yuntun.jpg",
            quantity: 0
          },
          {
            id: 516,
            name: "糯米鸡",
            description: "荷叶清香，糯米软糯",
            price: 3,
            sales: 234,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/064nuomiji.jpg",
            quantity: 0
          },
          {
            id: 517,
            name: "包子",
            description: "皮软馅香，热气腾腾",
            price: 1,
            sales: 398,
            image: "https://luluwuwei.oss-cn-shenzhen.aliyuncs.com/images/065baozi.jpg",
            quantity: 0
          }
        ]
      }
    ]
  },

  onLoad: function(options) {
    // 从各菜系中收集推荐菜品，动态生成“推荐菜品”分类
    this.buildRecommendCategory();
    
    // 保存原始数据，用于搜索后重置
    this.setData({
      originalCategories: JSON.parse(JSON.stringify(this.data.categories))
    });
    
    // 计算初始购物车数据
    this.calculateCartTotal();
  },

  // 根据各菜系中 recommend: true 的菜品，动态生成“推荐菜品”分类
  buildRecommendCategory: function() {
    const categories = JSON.parse(JSON.stringify(this.data.categories));
    const recommendFoods = [];
    categories.forEach(category => {
      if (category.id === 1) return; // 跳过“推荐菜品”自身
      (category.foods || []).forEach(food => {
        if (food.recommend) {
          // 深拷贝，避免与所属菜系共用同一对象导致数量重复累加
          recommendFoods.push(JSON.parse(JSON.stringify(food)));
        }
      });
    });
    const recommendCategory = categories.find(c => c.id === 1);
    if (recommendCategory) {
      recommendCategory.foods = recommendFoods;
    }
    this.setData({ categories });
  },

  onReady: function() {
    // 初次渲染完成后，测量每个分类区块在滚动容器内的位置，用于滚动联动
    this.measureSections();
  },

  // 测量右侧每个分类区块在滚动容器内的偏移位置
  measureSections: function() {
    const query = this.createSelectorQuery();
    query.selectAll('.category-section').boundingClientRect();
    query.select('.food-scroll').boundingClientRect();
    query.select('.food-scroll').scrollOffset();
    query.exec((res) => {
      const sections = res && res[0];
      const scrollView = res && res[1];
      const scroll = res && res[2];
      if (!sections || !sections.length || !scrollView || !scroll) return;
      // 内容偏移 = 视口内 top - 滚动容器 top + 当前 scrollTop
      this.sectionTops = sections.map(rect => rect.top - scrollView.top + scroll.scrollTop);
    });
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
        this.measureSections();
      });
      return;
    }
    
    this.setData({ isSearching: true });
    
    // 深拷贝原始数据
    const filteredCategories = JSON.parse(JSON.stringify(this.data.originalCategories));
    
    // 过滤菜品（排除“推荐菜品”，避免搜索结果与所属菜系重复）
    const resultCategories = filteredCategories
      .filter(category => category.id !== 1)
      .map(category => {
        const filteredFoods = category.foods.filter(food => 
          food.name.includes(searchText) || 
          food.description.includes(searchText)
        );
        
        return {
          ...category,
          foods: filteredFoods
        };
      }).filter(category => category.foods.length > 0); // 只保留有菜品的分类
    
    this.setData({ categories: resultCategories }, () => {
      this.measureSections();
    });
    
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
    const index = Number(e.currentTarget.dataset.index);
    // 标记为点击触发滚动，避免滚动动画过程中高亮被中间分类覆盖
    this.isClickScroll = true;
    this.setData({
      currentCategory: index,
      toView: `category-${index}`
    });
    setTimeout(() => {
      this.isClickScroll = false;
    }, 500);
  },

  // 右侧菜品列表滚动时，同步左侧导航高亮
  onFoodScroll: function(e) {
    // 点击导航触发的滚动动画期间不处理，避免高亮跳变
    if (this.isClickScroll) return;
    const scrollTop = e.detail.scrollTop;
    const tops = this.sectionTops || [];
    let current = 0;
    for (let i = 0; i < tops.length; i++) {
      if (scrollTop >= tops[i]) {
        current = i;
      }
    }
    if (current !== this.data.currentCategory) {
      this.setData({ currentCategory: current });
    }
  },

  // 打开规格选择弹窗
  onShowSpecs: function(e) {
    const food = e.currentTarget.dataset.food;
    this.setData({
      showSpecPanel: true,
      currentFood: food,
      currentSpecs: this.generateSpecs(food),
      specSelectedSpecs: [],
      specQuantity: 1
    }, () => {
      this.updateSpecTotalPrice();
    });
  },

  // 生成菜品的口味/规格（带初始选中状态）
  generateSpecs: function(food) {
    const config = FOOD_SPECS[food.id] || [SPICE_GROUP];
    return config.map(group => ({
      title: group.title,
      type: group.type,
      options: group.options.map((opt, idx) => ({
        name: opt.name,
        addPrice: opt.addPrice,
        selected: group.type === 'single' ? idx === 0 : false
      }))
    }));
  },

  // 选择规格选项
  onSelectSpec: function(e) {
    const groupIndex = e.currentTarget.dataset.group;
    const optionIndex = e.currentTarget.dataset.option;
    const currentSpecs = this.data.currentSpecs.map(group => ({
      title: group.title,
      type: group.type,
      options: group.options.map(opt => ({ ...opt }))
    }));
    const group = currentSpecs[groupIndex];
    if (group.type === 'single') {
      group.options.forEach(opt => { opt.selected = false; });
    }
    group.options[optionIndex].selected = !group.options[optionIndex].selected;
    this.setData({ currentSpecs }, () => {
      this.updateSpecTotalPrice();
    });
  },

  // 规格弹窗：减少数量
  onSpecDecrease: function() {
    if (this.data.specQuantity > 1) {
      this.setData({ specQuantity: this.data.specQuantity - 1 }, () => {
        this.updateSpecTotalPrice();
      });
    }
  },

  // 规格弹窗：增加数量
  onSpecIncrease: function() {
    this.setData({ specQuantity: this.data.specQuantity + 1 }, () => {
      this.updateSpecTotalPrice();
    });
  },

  // 根据当前选中规格与数量，计算总价
  updateSpecTotalPrice: function() {
    const { currentFood, currentSpecs, specQuantity } = this.data;
    if (!currentFood) return;
    let addPrice = 0;
    const selectedSpecs = [];
    currentSpecs.forEach(group => {
      group.options.forEach(opt => {
        if (opt.selected) {
          addPrice += opt.addPrice || 0;
          selectedSpecs.push({ group: group.title, name: opt.name, addPrice: opt.addPrice || 0 });
        }
      });
    });
    const totalPrice = Math.round((currentFood.price + addPrice) * specQuantity * 100) / 100;
    this.setData({ specSelectedSpecs: selectedSpecs, specTotalPrice: totalPrice });
  },

  // 规格弹窗：加入购物车
  onSpecConfirm: function() {
    const { currentFood, specSelectedSpecs, specQuantity, specTotalPrice } = this.data;
    if (!currentFood) return;
    const cartItem = {
      ...currentFood,
      cartId: `${currentFood.id}-${Date.now()}`,
      quantity: specQuantity,
      selectedSpecs: specSelectedSpecs,
      unitPrice: currentFood.price,
      totalPrice: specTotalPrice
    };
    const cartItems = [...this.data.cartItems];
    cartItems.push(cartItem);
    this.setData({ cartItems, showSpecPanel: false }, () => {
      this.syncFoodQuantities();
      this.calculateCartTotal();
      try {
        wx.setStorageSync('cartItems', cartItems);
      } catch (err) {
        console.error('保存购物车失败:', err);
      }
    });
    wx.showToast({ title: '添加成功', icon: 'success', duration: 1000 });
  },

  // 关闭规格弹窗
  onCloseSpec: function() {
    this.setData({ showSpecPanel: false });
  },

  // 阻止弹窗内容点击冒泡到遮罩
  onNoop: function() {},

  // 直接减少菜品数量
  onDecrease: function(e) {
    const food = e.currentTarget.dataset.food;
    const categories = [...this.data.categories];
    let cartRemoved = false;
    
    categories.forEach(category => {
      category.foods.forEach(item => {
        if (item.id === food.id && item.quantity > 0) {
          item.quantity -= 1;
          
          // 同一菜品可能在“推荐菜品”和所属菜系中各出现一次，购物车只需移除一次
          if (!cartRemoved) {
            this.removeFromCart(food.id, 1);
            cartRemoved = true;
          }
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
    let cartAdded = false;
    
    categories.forEach(category => {
      category.foods.forEach(item => {
        if (item.id === food.id) {
          item.quantity = (item.quantity || 0) + 1;
          
          // 同一菜品可能在“推荐菜品”和所属菜系中各出现一次，购物车只需添加一次
          if (!cartAdded) {
            this.addToCart(item, 1);
            cartAdded = true;
          }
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