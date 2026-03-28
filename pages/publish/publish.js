// pages/publish/publish.js
const app = getApp()

Page({
  data: {
    images: [null, null, null, null, null, null, null, null, null],
    desc: '',
    price: '',
    submitting: false,
    pendingIndex: null  // 等待隐私授权时，记录点击的格子
  },

  onTapImageCell(e) {
    const index = e.currentTarget.dataset.index
    const images = this.data.images

    if (images[index]) {
      // 已有图片：预览或删除
      wx.showActionSheet({
        itemList: ['预览', '删除'],
        success: (res) => {
          if (res.tapIndex === 0) {
            const urls = images.filter(i => i)
            wx.previewImage({ current: images[index], urls })
          } else {
            const newImages = [...images]
            newImages[index] = null
            const filled = newImages.filter(i => i)
            const result = [...filled, ...Array(9 - filled.length).fill(null)]
            this.setData({ images: result })
          }
        }
      })
    } else {
      // 空格子：先授权再选图
      const filledCount = images.filter(i => i).length
      const remaining = 9 - filledCount
      this.setData({ pendingIndex: remaining })

      wx.requirePrivacyAuthorize({
        success: () => {
          // 用户已同意，直接选图
          this._pickImage(remaining)
        },
        fail: () => {
          // 用户未同意，什么都不做（隐私弹窗会由框架触发）
        }
      })
    }
  },

  // 隐私授权按钮回调（wxml 里的 open-type="agreePrivacyAuthorization"）
  onAgreePrivacy() {
    const remaining = this.data.pendingIndex
    if (remaining !== null) {
      this._pickImage(remaining)
      this.setData({ pendingIndex: null })
    }
  },

  _pickImage(remaining) {
    wx.chooseMedia({
      count: remaining,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      sizeType: ['compressed'],
      success: (res) => {
        const images = this.data.images
        const newPaths = res.tempFiles.map(f => f.tempFilePath)
        const filled = images.filter(i => i)
        const merged = [...filled, ...newPaths].slice(0, 9)
        const result = [...merged, ...Array(9 - merged.length).fill(null)]
        this.setData({ images: result })
      },
      fail: (err) => {
        wx.showToast({ title: JSON.stringify(err), icon: 'none' })
      }
    })
  },

  onDescInput(e) {
    this.setData({ desc: e.detail.value })
  },

  onPriceInput(e) {
    this.setData({ price: e.detail.value })
  },

  onSubmit() {
    const { images, desc, price } = this.data
    const filledImages = images.filter(i => i)

    if (filledImages.length === 0) {
      wx.showToast({ title: '请至少上传一张图片', icon: 'none' })
      return
    }
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      wx.showToast({ title: '请输入正确的价格', icon: 'none' })
      return
    }
    if (!desc.trim()) {
      wx.showToast({ title: '请填写商品描述', icon: 'none' })
      return
    }

    const user = app.globalData.userInfo
    if (!user) {
      wx.showToast({ title: '请先登录', icon: 'none' })
      return
    }

    this.setData({ submitting: true })

    const newGoods = {
      id: String(Date.now()),
      images: filledImages,
      price: Number(price),
      desc: desc.trim(),
      seller: {
        openid: 'current_user_openid',
        nickName: user.nickName,
        avatarUrl: user.avatarUrl
      },
      views: 0,
      status: 'on_sale',
      bookedBy: null
    }

    app.globalData.goods.unshift(newGoods)
    this.setData({ submitting: false })
    wx.showToast({ title: '发布成功！', icon: 'success' })

    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' })
      this.setData({
        images: [null, null, null, null, null, null, null, null, null],
        desc: '',
        price: '',
        pendingIndex: null
      })
    }, 1200)
  }
})