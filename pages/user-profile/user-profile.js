// pages/user-profile/user-profile.js
const app = getApp()

Page({
  data: {
    targetUser: null,
    sellingGoods: []
  },

  onLoad(options) {
    const openid = options.openid
    // 通过 openid 找到对应用户信息（从在售商品中获取）
    const goods = app.globalData.goods.filter(
      g => g.seller.openid === openid && g.status === 'on_sale'
    )

    let targetUser = null
    if (goods.length > 0) {
      targetUser = goods[0].seller
    } else {
      // 找已下架商品的卖家信息
      const anyGoods = app.globalData.goods.find(g => g.seller.openid === openid)
      if (anyGoods) targetUser = anyGoods.seller
    }

    if (!targetUser) {
      wx.showToast({ title: '用户不存在', icon: 'none' })
      wx.navigateBack()
      return
    }

    wx.setNavigationBarTitle({ title: targetUser.nickName })
    this.setData({ targetUser, sellingGoods: goods })
  },

  onTapGoods(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
  }
})
