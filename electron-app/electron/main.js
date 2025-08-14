const { app, BrowserWindow, Menu, screen, ipcMain, shell  } = require('electron')
// const { onWindowDrag } = require('electron-drag/electron')
const path = require("path")

// 是否是生产环境
const isPackaged = app.isPackaged

let isDragging = false // 拖拽状态标记


// 禁止显示默认菜单
Menu.setApplicationMenu(null);

const createWindow = () => {
  // 启动窗口函数
  const splashWindow = new BrowserWindow({
    width: 800,
    height: 500,
    frame: false,
    transparent: true, // 透明窗口，防止闪烁
    alwaysOnTop: true, // 始终在最顶层，防止闪烁
    show: true,
    icon: path.resolve(__dirname, "./static/image/icon.ico"),
  })
  splashWindow.loadFile("./electron/splash.html")
  splashWindow.show();


  // 主要窗口函数
  const mainWindow = new BrowserWindow({
    title: "收银管理系统", // 否则会显示在标题栏上
    frame: false, // 隐藏窗口边框和标题栏
    webPreferences: {
      contextIsolation: true, // 启用上下文隔离，防止渲染进程泄漏敏感数据到主进程
      preload: path.join(__dirname, './static/js/preload.js')
      // nodeIntegration: true, 
    },
    width: 1600,
    height: 800,
    // 设置窗口尺寸为屏幕工作区尺寸
    // width: screen.getPrimaryDisplay().workAreaSize.width,
    // height: screen.getPrimaryDisplay().workAreaSize.height,
    // 设置最小尺寸
    minWidth: 1600,
    minHeight: 800,
    show: false,
    // 在根目录中新建 build 文件夹存放图标等文件
    icon: path.resolve(__dirname, "./static/image/icon.ico"),
  })

  // 以便在开发者工具中查看触摸事件等
  mainWindow.webContents.debugger.attach('1.3');
  mainWindow.webContents.debugger.sendCommand('Emulation.setTouchEmulationEnabled', {
    enabled: true,
    configuration: 'mobile'
  });
  mainWindow.webContents.debugger.sendCommand('Emulation.setEmitTouchEventsForMouse', {
    enabled: true
  });

  // 开发环境下，打开开发者工具。
  if (!isPackaged) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.loadURL("http://localhost:5173/");


  // 页面加载完成事件
  ipcMain.on('page-mounted-complete', () => {
    // 使用 loadFile 加载 electron/index.html 文件
    // mainWindow.loadFile("./electron/index.html");
    // 3004 改为你 Vue 项目的端口号
    splashWindow.destroy() // 销毁启动窗口
    mainWindow.show()
  })

  ipcMain.on('window-min', () => {
    mainWindow.minimize()
  })

  ipcMain.on('window-max', () => {
    if (mainWindow.isMaximized()) {
      mainWindow.restore() // 还原窗口
    } else {
      mainWindow.maximize() // 最大化窗口
    }
  })

  ipcMain.on('window-close', () => {
    mainWindow.close()
  })

  ipcMain.on('print-content', ($event, content) => {
    const printWindow = new BrowserWindow({
      show: false,
      webPreferences: { nodeIntegration: true }
    })

    printWindow.loadURL(`data:text/html;charset=utf-8, ${encodeURIComponent(content)}`)
  
    printWindow.webContents.on('did-finish-load', () => {
      printWindow.webContents.print({
        silent: true,
        printBackground: true
      }, (success) => {
        printWindow.close()
      })
    })
  })

  // 拖拽开始事件
  ipcMain.on('drag-start', (event) => {
    isDragging = true
    startPosition = {
      window: mainWindow.getPosition(),
      cursor: screen.getCursorScreenPoint()
    }
  })

  // 拖拽移动事件
  ipcMain.on('drag-move', (event, offset) => {
    if (!isDragging) return
    const { window, cursor } = startPosition
    const currentCursor = screen.getCursorScreenPoint()
    mainWindow.setPosition(
      window[0] + (currentCursor.x - cursor.x),
      window[1] + (currentCursor.y - cursor.y)
    )
  })

  // 拖拽结束事件
  ipcMain.on('drag-end', () => {
    isDragging = false
    startPosition = null
  })

  ipcMain.on('open-browser', ($event, url) => {
    shell.openExternal(url)
  })

}


// 在应用准备就绪时调用函数
app.whenReady().then(() => {
  createWindow()  // 创建窗口函数

  

  // 窗口长度为0 说明创建窗口失败 重新创建
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })


  // app.on('window-all-closed', () => {
  //   if (process.platform !== 'darwin') app.quit()
  // })

})

