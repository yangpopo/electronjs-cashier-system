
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
  if (e.button !== 0) return // 仅左键触发
  isMouseDown = true
  mouseMoveData.x = e.clientX
  mouseMoveData.y = e.clientY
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

export const mouseMove = (e) => {
  if (isMouseDown) {
    if (!isMouseDown) return
    const offset = {
      x: e.clientX - mouseMoveData.x,
      y: e.clientY - mouseMoveData.y,
    }
    window.electronAPI.moveDrag(offset)
  }
}