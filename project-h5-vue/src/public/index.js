
let isMouseDown = true // 鼠标按下状态
// 鼠标移动值
const mouseMoveData = {
  x: 0,
  y: 0,
}

/**
* 鼠标按下事件处理函数
*
* @param e 事件对象
* @returns 无返回值
*/
export const mouseDown = (e) => {
  isMouseDown = true
  mouseMoveData.x = e.changedTouches[0].clientX
  mouseMoveData.y = e.changedTouches[0].clientY
  window.electronAPI.startDrag()
}



/**
* 鼠标点击释放事件处理函数
*
* @param e 事件对象
*/
export const mouseUp = (e) => {
  if (isMouseDown) {
    isMouseDown = false
    window.electronAPI.endDrag()
  }
}

// 鼠标移动事件处理函数
export const mouseMove = (e) => {
  if (isMouseDown) {
    if (!isMouseDown) return
    const offset = {
      x: e.changedTouches[0].clientX - mouseMoveData.x,
      y: e.changedTouches[0].clientY - mouseMoveData.y,
    }
    window.electronAPI.moveDrag(offset)
  }
}


// 鼠标移动事件处理函数
export const stringCovering = (data, coveringQuantity = 2, coveringStr = '0') => {
  return data.toString().padStart(coveringQuantity, coveringStr)
}