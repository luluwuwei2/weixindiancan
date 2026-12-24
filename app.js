// app.js
App({
  onLaunch() {
    // 初始化微信云开发
    if (wx.cloud) {
      wx.cloud.init({
        // TODO: 请替换成你自己的云环境 ID
        // 在微信开发者工具中点击顶部「云开发」按钮 → 创建环境 → 复制环境 ID 填到这里
        env: 'your-cloud-env-id',
        traceUser: true
      });
    }
  }
});
