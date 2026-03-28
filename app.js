// app.js
App({
  globalData: {
    userInfo: null,
    openid: null,
    // 模拟商品数据（实际项目中应从服务器获取）
    goods: [
      {
        id: '1',
        images: [
          'https://picsum.photos/seed/goods1/400/400',
          'https://picsum.photos/seed/goods1b/400/400',
          'https://picsum.photos/seed/goods1c/400/400'
        ],
        price: 88,
        desc: '九成新 AirPods Pro，用了半年，音质完好，充电盒有轻微划痕，附原装配件。',
        seller: {
          openid: 'seller_001',
          nickName: '张小明',
          avatarUrl: 'https://picsum.photos/seed/user1/100/100'
        },
        views: 23,
        status: 'on_sale', // on_sale / booked / sold
        bookedBy: null
      },
      {
        id: '2',
        images: [
          'https://picsum.photos/seed/goods2/400/400',
          'https://picsum.photos/seed/goods2b/400/400'
        ],
        price: 199,
        desc: '全新未拆封 Switch 游戏卡带《塞尔达传说：王国之泪》，收礼收重复了，低价出售。',
        seller: {
          openid: 'seller_002',
          nickName: '李小红',
          avatarUrl: 'https://picsum.photos/seed/user2/100/100'
        },
        views: 41,
        status: 'on_sale',
        bookedBy: null
      },
      {
        id: '3',
        images: [
          'https://picsum.photos/seed/goods3/400/400'
        ],
        price: 350,
        desc: '宜家书桌，尺寸120×60cm，白色，搬家出售，需自提。',
        seller: {
          openid: 'seller_001',
          nickName: '张小明',
          avatarUrl: 'https://picsum.photos/seed/user1/100/100'
        },
        views: 12,
        status: 'on_sale',
        bookedBy: null
      },
      {
        id: '4',
        images: [
          'https://picsum.photos/seed/goods4/400/400',
          'https://picsum.photos/seed/goods4b/400/400',
          'https://picsum.photos/seed/goods4c/400/400',
          'https://picsum.photos/seed/goods4d/400/400'
        ],
        price: 520,
        desc: '索尼 WH-1000XM4 降噪耳机，黑色，95成新，附收纳包和原装线材。',
        seller: {
          openid: 'seller_003',
          nickName: '王大力',
          avatarUrl: 'https://picsum.photos/seed/user3/100/100'
        },
        views: 67,
        status: 'on_sale',
        bookedBy: null
      },
      {
        id: '5',
        images: [
          'https://picsum.photos/seed/goods5/400/400',
          'https://picsum.photos/seed/goods5b/400/400'
        ],
        price: 45,
        desc: '二手英语原版小说5本，适合CET-6水平阅读，书页有少量笔记。',
        seller: {
          openid: 'seller_002',
          nickName: '李小红',
          avatarUrl: 'https://picsum.photos/seed/user2/100/100'
        },
        views: 9,
        status: 'on_sale',
        bookedBy: null
      },
      {
        id: '6',
        images: [
          'https://picsum.photos/seed/goods6/400/400',
          'https://picsum.photos/seed/goods6b/400/400',
          'https://picsum.photos/seed/goods6c/400/400'
        ],
        price: 1280,
        desc: 'iPad mini 6，64G，星光色，配原装键盘和笔，整体9成新。',
        seller: {
          openid: 'seller_004',
          nickName: '陈晓燕',
          avatarUrl: 'https://picsum.photos/seed/user4/100/100'
        },
        views: 103,
        status: 'on_sale',
        bookedBy: null
      }
    ]
  },

  onLaunch() {
    // 检查隐私授权
    if (wx.onNeedPrivacyAuthorization) {
      wx.onNeedPrivacyAuthorization((resolve) => {
        // 触发隐私弹窗，通过全局事件通知页面显示
        this.globalData.privacyResolve = resolve
        this.globalData.needPrivacy = true
        // 通知当前页面显示隐私弹窗
        if (this.globalData.privacyCallback) {
          this.globalData.privacyCallback()
        }
      })
    }
  },

  // 获取商品列表（在售）
  getOnSaleGoods() {
    return this.globalData.goods.filter(g => g.status === 'on_sale')
  },

  // 根据seller openid获取其在售商品
  getGoodsBySeller(openid) {
    return this.globalData.goods.filter(g => g.seller.openid === openid && g.status === 'on_sale')
  },

  // 根据buyer获取已预订商品
  getBookedGoods(openid) {
    return this.globalData.goods.filter(g => g.bookedBy && g.bookedBy.openid === openid)
  },

  // 预订商品
  bookGoods(goodsId) {
    const user = this.globalData.userInfo
    if (!user) return false
    const goods = this.globalData.goods.find(g => g.id === goodsId)
    if (goods && goods.status === 'on_sale') {
      goods.status = 'booked'
      goods.bookedBy = {
        openid: this.globalData.openid || 'current_user',
        nickName: user.nickName,
        avatarUrl: user.avatarUrl
      }
      return true
    }
    return false
  }
})
