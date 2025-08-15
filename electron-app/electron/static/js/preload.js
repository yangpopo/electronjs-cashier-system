const { contextBridge, ipcRenderer } = require('electron')
 
// 这样 electronAPI 就会被挂载到window上，页面直接通过window.方法名就可以调用
contextBridge.exposeInMainWorld('electronAPI', {
  windowMin: () => ipcRenderer.send('window-min'), // 最小化
  windowMax: () => ipcRenderer.send('window-max'), // 最大化
  windowClose: () => ipcRenderer.send('window-close'), // 退出
  startDrag: () => ipcRenderer.send('drag-start'), // 拖拽开始事件
  moveDrag: (offset) => ipcRenderer.send('drag-move', offset), // 拖拽移动事件
  endDrag: () => ipcRenderer.send('drag-end'), // 拖拽结束事件
  pageMountedComplete: () => ipcRenderer.send('page-mounted-complete'), // 页面加载完成事件
  getPrinterList: (callback) => {
    ipcRenderer.on('get-printer-list', (event, ...args) => callback(...args))
  }, // 监听打印机列表事件
  removeGetPrinterList: () => {
    ipcRenderer.removeAllListeners('get-printer-list')
  }, // 移除监听打印机列表事件
  print: (content) => ipcRenderer.send('print-content', content), // 打印内容事件
  openBrowser: (url) => ipcRenderer.send('open-browser', url), // 打开浏览器事件
  downloadFile: (url, filename) => 
    ipcRenderer.invoke('download-file', { url, defaultFilename: filename }), // 下载文件事件
})