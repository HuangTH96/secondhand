// pages/index/index.js
const app = getApp()

Page({
  data: {
    goods: [],
    userInfo: null,
    showLogin: false,
    showPrivacy: false,
    privacyContractName: ''
  },

  onLoad() {
    this._initPrivacyListener()
    this._checkLogin()
  },

  onShow() {
    this.setData({ goods: app.getOnSaleGoods() })
  },

  _initPrivacyListener() {
    app.globalData.privacyCallback = () => {
      wx.getPrivacySetting({
        success: (res) => {
          if (res.needAuthorization) {
            this.setData({
              showPrivacy: true,
              privacyContractName: res.privacyContractName || '《用户隐私保护指引》'
            })
          }
        }
      })
    }
    if (app.globalData.needPrivacy) {
      app.globalData.privacyCallback()
      app.globalData.needPrivacy = false
    }
  },

  _checkLogin() {
    if (app.globalData.userInfo) {
      this.setData({ userInfo: app.globalData.userInfo, showLogin: false })
    } else {
      this.setData({ showLogin: true })
    }
  },

  onAgreePrivacy() {
    if (app.globalData.privacyResolve) {
      app.globalData.privacyResolve({ buttonId: 'agree-btn', event: 'agree' })
      app.globalData.privacyResolve = null
    }
    this.setData({ showPrivacy: false })
  },

  onRefusePrivacy() {
    if (app.globalData.privacyResolve) {
      app.globalData.privacyResolve({ event: 'disagree' })
      app.globalData.privacyResolve = null
    }
    this.setData({ showPrivacy: false })
    wx.showToast({ title: '需同意隐私协议才能使用', icon: 'none' })
  },

  // 微信授权登录回调
  onGetUserInfo(e) {
    if (e.detail.userInfo) {
      const userInfo = e.detail.userInfo
      app.globalData.userInfo = userInfo
      wx.login({
        success: () => {
          app.globalData.openid = 'current_user_openid'
        }
      })
      this.setData({ userInfo, showLogin: false })
      wx.showToast({ title: '登录成功', icon: 'success' })
    } else {
      wx.showToast({ title: '需要授权才能登录', icon: 'none' })
    }
  },

  onTapGoods(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
  },

  onTapBook(e) {
    if (!app.globalData.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' })
      return
    }
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认预订',
      content: '确定要预订这件商品吗？',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          const ok = app.bookGoods(id)
          if (ok) {
            wx.showToast({ title: '预订成功！', icon: 'success' })
            this.setData({ goods: app.getOnSaleGoods() })
          }
        }
      }
    })
  }
})
