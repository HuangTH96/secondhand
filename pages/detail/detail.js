// pages/detail/detail.js
const app = getApp()

Page({
  data: {
    goods: null,
    // 9格图片占位（不足9张补空位）
    images: [],
    canBook: false
  },

  onLoad(options) {
    const id = options.id
    const goods = app.globalData.goods.find(g => g.id === id)
    if (!goods) {
      wx.showToast({ title: '商品不存在', icon: 'none' })
      wx.navigateBack()
      return
    }

    // 构建9格图片数组（不足9张补null占位）
    const images = []
    for (let i = 0; i < 9; i++) {
      images.push(goods.images[i] || null)
    }

    // 增加浏览量
    goods.views = (goods.views || 0) + 1

    const canBook = goods.status === 'on_sale' && !!app.globalData.userInfo

    this.setData({ goods, images, canBook })
    wx.setNavigationBarTitle({ title: `¥${goods.price}` })
  },

  // 点击图片预览（非空位才预览）
  onPreviewImage(e) {
    const index = e.currentTarget.dataset.index
    const goods = this.data.goods
    if (!goods.images[index]) return
    wx.previewImage({
      current: goods.images[index],
      urls: goods.images
    })
  },

  // 跳转至卖家个人页
  onTapSeller() {
    const openid = this.data.goods.seller.openid
    wx.navigateTo({ url: `/pages/user-profile/user-profile?openid=${openid}` })
  },

  // 预订
  onTapBook() {
    if (!app.globalData.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' })
      return
    }
    wx.showModal({
      title: '确认预订',
      content: '确定要预订这件商品吗？',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          const ok = app.bookGoods(this.data.goods.id)
          if (ok) {
            wx.showToast({ title: '预订成功！', icon: 'success' })
            this.setData({ canBook: false, 'goods.status': 'booked' })
          }
        }
      }
    })
  }
})
