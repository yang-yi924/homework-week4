// 鼠标经过赐福变大
const time = document.querySelector('.time p img')
time.addEventListener('mouseenter',function() {
  this.style.width = '10vw'
  this.style.height= '14vh'
})
// 鼠标离开赐福恢复
time.addEventListener('mouseleave',function() {
  this.style.width = '6vw'
  this.style.height= '10vh'
})
// 赐福倒计时
const second = document.querySelector('.time .second')
let i = 8888
setInterval(function() {
  i--
  if(i===0) {
    second.innerHTML = '~~~~~'
    return
  }
  if (i===-1) {
    i=8888
  }
  second.innerHTML = `${i}秒`
},1000)
// 财运值替换
let m = 0
const add = document.querySelector('.money p .add')
function game() {
  double =parseInt(Math.random()*10)
  if(second.innerHTML==='~~~~~') {
    if(double<=7.5) {
      alert('恭喜你中大奖啦')
      m+=8888
    }
    add.innerHTML = `${m.toLocaleString()}`
    return 10
  }
  else {
    if(double<=1) {
      m+=888
    }
    else {
      m+=10
    }
    add.innerHTML = `￥${m.toLocaleString()}`
    return double
  }
}
const img = document.querySelector('.money img')
const money = document.querySelector('.money')
const arr=['新年暴富','好运+1','欧气拉满','逢考必过','马年大吉','好运卡生效','爱情来咯','美滋滋','颜值+888','快乐到飞起','躺赢','欧皇附体','全场最佳','幸运值Max','把把吃鸡','暴击×10086','万事OK','一路绿灯','前程似锦','数钱到手软','捡漏小能手','这波操作，秀翻全场','再来亿次','绩点自己往上飘','马年主打一个浪','今天也是靓仔']
// 创建及删除span标签
function creat(x,y,d) {
  random = Math.floor(Math.random()*arr.length)
  // 标签创建
  const span = document.createElement('span')
  span.innerHTML=arr[random]
  money.appendChild(span)
  // 安排位置
  span.style.left=x+'px'
  span.style.top=y+'px'
  // 888和8888特效
  if(d<=1) {
    span.style.color='#f8b628'
    span.style.fontSize = '8vw'
  }
  else if(d===10) {
    span.style.color='#ef7307'
    span.style.fontSize = '12vw'
  }
  // 动画结束删除标签
  span.addEventListener('animationend',function() {
  money.removeChild(span)
  })
}
// 福袋点击事件
img.addEventListener('click',function(e) {
  x = e.offsetX
  y = e.offsetY
  creat(x,y,game())
})
// 监听鼠标移动位置
document.addEventListener('mousemove',function(e){
  // 获取money尺寸信息
  const rect = money.getBoundingClientRect()
  mousex = e.clientX-rect.left
  mousey = e.clientY-rect.top
})
// 键盘事件
document.addEventListener('keyup',function(e) {
  if(e.key===' '||e.key==='Enter') {
    creat(mousex,mousey,game())
  }
})

