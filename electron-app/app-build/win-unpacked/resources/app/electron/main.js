const { autoUpdater } = require('electron-updater') 
const log = require('electron-log')
const { app, BrowserWindow, Menu, screen, ipcMain, shell, protocol } = require('electron')

const path = require("path")
const fs = require('fs')
const fsPromises = require('fs').promises;
const https = require('https')


autoUpdater.autoDownload = false // 禁止自动下载
autoUpdater.autoInstallOnAppQuit = false // 不自动安装
// 配置日志
autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = 'info';
log.info('应用程序启动...');


// 主要窗口变量声明
let mainWindow = null
// 是否是生产环境
const isPackaged = app.isPackaged


// 设置全局默认保存目录
let defaultSavePath = ''

if (!isPackaged) {
  defaultSavePath = path.join(__dirname, '/MyAppFiles')
  autoUpdater.forceDevUpdateConfig = true // 强制开发模式更新配置
  autoUpdater.updateConfigPath = path.join(__dirname, 'dev-app-update.yml') // 开发模式更新配置文件路径
  // 开发环境下模拟生产环境行为
  Object.defineProperty(app, 'isPackaged', {
    get: () => true
  });
} else {
  defaultSavePath = path.join(path.dirname(app.getPath('exe')), '/MyAppFiles')
}

protocol.registerSchemesAsPrivileged([{
  scheme: 'file',
  privileges: {
    standard: true,
    secure: true,
    supportFetchAPI: true,
    corsEnabled: true
  }
}])




let isDragging = false // 拖拽状态标记


// 禁止显示默认菜单
Menu.setApplicationMenu(null);

const createWindow = async () => {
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
  mainWindow = new BrowserWindow({
    title: "收银管理系统", // 否则会显示在标题栏上
    frame: false, // 隐藏窗口边框和标题栏
    webPreferences: {
      contextIsolation: true, // 启用上下文隔离，防止渲染进程泄漏敏感数据到主进程
      preload: path.join(__dirname, './static/js/preload.js'),
    },
    width: 1600,
    height: 900,
    // 设置窗口尺寸为屏幕工作区尺寸
    // width: screen.getPrimaryDisplay().workAreaSize.width,
    // height: screen.getPrimaryDisplay().workAreaSize.height,
    // 设置最小尺寸
    minWidth: 1600,
    minHeight: 900,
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


  // 使用 loadFile 加载 electron/index.html 文件
  // mainWindow.loadFile("./electron/index.html");
  // 3004 改为你 Vue 项目的端口号
  if (isPackaged) {
    mainWindow.loadFile("./electron/www/index.html");
  } else {
    mainWindow.webContents.openDevTools(); // 开发环境下，打开开发者工具。
    mainWindow.loadURL("http://192.168.0.158:5173/");
  }
   


  // 页面加载完成事件
  ipcMain.on('page-mounted-complete', () => {
    splashWindow.destroy() // 销毁启动窗口
    mainWindow.show()
    getPrinterList()  // 获取打印机列表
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

  // 打印
  const printWindow = new BrowserWindow({
    show: false,
    webPreferences: { nodeIntegration: true }
  })
  // 获取打印机列表
  const getPrinterList = async () => {
    const printerList = await printWindow.webContents.getPrintersAsync()
    mainWindow.webContents.send('get-printer-list', printerList)
    // console.log('打印机列表:', printerList);
  }


  // 打印内容事件处理函数
  ipcMain.on('print-content', ($event, content) => {
    printWindow.loadURL(`data:text/html;charset=utf-8, ${encodeURIComponent(content)}`)
    printWindow.webContents.on('did-finish-load', () => {
      printWindow.webContents.print({
        silent: true,
        printBackground: true,
        deviceName: 'Microsoft Print to PDF' // 打印机名称，根据实际情况修改
      }, (success) => {
        printWindow.hide()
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

  // 打开浏览器事件处理函数
  ipcMain.on('open-browser', ($event, url) => {
    shell.openExternal(url)
  })

  // 文件下载事件处理函数
  ipcMain.handle('download-file', async (_, { url, defaultFilename }) => {
    try {
      await ensureDirExists(defaultSavePath)
      const filePath = defaultSavePath + '\\' + defaultFilename // 保存路径和文件名


      // 下载文件并保存
      const fileStream = fs.createWriteStream(filePath)
      await new Promise((resolve, reject) => {
        https.get(url, (response) => {
          response.pipe(fileStream)
          fileStream.on('finish', () => {
            fileStream.close()
            resolve(filePath)
          })
        }).on('error', reject)
      })

      return { status: 'success', savedPath: `atom:///${filePath}` }
    } catch (error) {
      return { status: 'error', message: error.message }
    }
  })

  // 软件更新-->检查软件更新
  ipcMain.on('update-app-check-for-updates', (event) => {
    autoUpdater.checkForUpdates();
  })

  // 软件更新-->重新启动应用程序安装app
  ipcMain.on('update-app-restart-install-app', (event) => {
    autoUpdater.quitAndInstall();
  })


  // 软件更新-->下载安装包
  ipcMain.on('update-app-download-installation-package', (event) => {
    autoUpdater.downloadUpdate();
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

  // 监听窗口关闭事件，并退出应用
  // app.on('window-all-closed', () => {
  //   if (process.platform !== 'darwin') app.quit()
  // })

  // 注册自定义协议处理函数
  protocol.handle('atom', async (request) => {
    const filePath = request.url.substring('atom:///'.length)
    const absolutePath = path.join(filePath)
    return new Response(fs.createReadStream(absolutePath))
  });


  // 初始化自动更新
  initAutoUpdater();

})

// 监听窗口关闭事件，并退出应用
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 确保目录存在，如果不存在则创建它
async function ensureDirExists(fullPath) {
  let normalizedPath = ''
  try {
    // 标准化路径处理跨平台斜杠问题
    normalizedPath = path.normalize(fullPath);

    // 检查目录是否存在
    try {
      await fsPromises.access(normalizedPath);
      console.log(`[成功] 目录已存在: ${normalizedPath}`);
      return true;
    } catch (accessErr) {
      if (accessErr.code === 'ENOENT') {
        // 递归创建目录（包含所有父级目录）
        await fsPromises.mkdir(normalizedPath, { recursive: true });
        console.log(`[成功] 目录创建完成: ${normalizedPath}`);
        return true;
      }
      throw accessErr;
    }
  } catch (error) {
    console.error(`[失败] 目录操作异常: ${error.message}`);
    throw new Error(`目录处理失败: ${error.message}--${normalizedPath}--${fullPath}`);
  }
}


// 发送状态到渲染进程
function sendStatusToWindow(text) {
  if (mainWindow && mainWindow.webContents) {
    mainWindow.webContents.send('update-app-message', text);
  }
}


// 初始化自动更新
function initAutoUpdater() {
  // 更新事件监听
  autoUpdater.on('checking-for-update', () => {
    log.info('正在检查更新...');
    sendStatusToWindow({
      type: 'checking-for-update',
      data: '正在检查更新...'
    });
  });

  autoUpdater.on('update-available', (info) => {
    log.info('可用更新:', info);
    sendStatusToWindow({
      type: 'update-available',
      data: info
    });
  });

  autoUpdater.on('update-not-available', (info) => {
    log.info('更新不可用:', info);
    sendStatusToWindow({
      type: 'update-not-available',
      data: info
    });
  });

  autoUpdater.on('error', (err) => {
    log.error('自动更新程序出错:', err);
    sendStatusToWindow({
      type: 'error',
      data: err.message
    });
  });

  autoUpdater.on('download-progress', (progressObj) => {
    let logMessage = `下载速度: ${progressObj.bytesPerSecond}`;
    logMessage = `${logMessage} - 已下载 ${progressObj.percent}%`;
    logMessage = `${logMessage} (${progressObj.transferred}/${progressObj.total})`;

    sendStatusToWindow({
      type: 'download-progress',
      data: {
        percent: progressObj.percent,
        bytesPerSecond: progressObj.bytesPerSecond,
        transferred: progressObj.transferred,
        total: progressObj.total
      }
    });
  });

  autoUpdater.on('update-downloaded', (info) => {
    log.info('已下载完成');
    sendStatusToWindow({
      type: 'update-downloaded',
      data: '已下载完成'
    });
    
    // // 延迟5秒后自动安装
    // setTimeout(() => {
    //   autoUpdater.quitAndInstall();  
    // }, 5000);
  });

  // 首次检查更新
  // autoUpdater.checkForUpdatesAndNotify();
}
