// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: null,
    sellingGoods: [],
    soldGoods: [],
    bookedGoods: [],
    showLogin: false
  },

  onLoad() {},

  onShow() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) {
      this.setData({ showLogin: true, userInfo: null })
      return
    }

    const sellingGoods = app.globalData.goods.filter(
      g => g.seller.openid === 'current_user_openid' && g.status === 'on_sale'
    )
    const soldGoods = app.globalData.goods.filter(
      g => g.seller.openid === 'current_user_openid' && g.status === 'booked'
    )
    const bookedGoods = app.globalData.goods.filter(
      g => g.bookedBy && g.bookedBy.openid === 'current_user_openid'
    )

    this.setData({ userInfo, showLogin: false, sellingGoods, soldGoods, bookedGoods })
  },

  // 点击头像
  onTapAvatar() {
    wx.getPrivacySetting({
      success: (res) => {
        if (res.needAuthorization) {
          wx.openPrivacyContract({
            success: () => {
              this._chooseAvatar()
            },
            fail: () => {
              wx.showToast({ title: '请先同意隐私协议', icon: 'none' })
            }
          })
        } else {
          this._chooseAvatar()
        }
      }
    })
  },

  _chooseAvatar() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const avatarUrl = res.tempFiles[0].tempFilePath
        const userInfo = { ...this.data.userInfo, avatarUrl }
        app.globalData.userInfo = userInfo
        this.setData({ userInfo })
      },
      fail: (err) => {
        wx.showToast({ title: JSON.stringify(err), icon: 'none' })
      }
    })
  },

  // 昵称输入
  onNicknameInput(e) {
    const nickName = e.detail.value
    const userInfo = { ...this.data.userInfo, nickName }
    app.globalData.userInfo = userInfo
    this.setData({ userInfo })
  },

  // 昵称失焦保存
  onNicknameBlur(e) {
    const nickName = e.detail.value
    if (nickName) {
      wx.showToast({ title: '昵称已保存', icon: 'success' })
    }
  },

  onTapLogin() {
    wx.switchTab({ url: '/pages/index/index' })
  },

  onTapGoods(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
  }
})
