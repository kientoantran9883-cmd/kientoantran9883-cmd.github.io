import{A as r,B as oe,C as x,D as e,E as i,G as a,H as o,K as s,N as c,P,R,S,T,W,_,b,g as ee,p as te,q,s as m,v as ne,x as re,y,z}from"./vendor-vue-DLod5tHW.js";import{d as ie,t as h,u}from"./index-CM4n1Ahz.js";import{i as ae}from"./storage-xHuN0yzY.js";import{t}from"./_plugin-vue_export-helper-BDNMzG2s.js";var d={class:`gp`},C=[`srcdoc`,`title`],se=t(e({__name:`GamePreview`,props:{html:{},title:{},reloadKey:{}},emits:[`ready`],setup(e,{expose:t,emit:n}){let r=e,i=n,a=o(null);function s(){i(`ready`)}return t({getFrameWindow:function(){return a.value?.contentWindow??null},reload:()=>{a.value&&(a.value.srcdoc=r.html)}}),R(()=>[r.html,r.reloadKey],()=>{}),(t,n)=>(c(),x(`div`,d,[b(`iframe`,{ref_key:`frameRef`,ref:a,class:`gp__frame`,srcdoc:e.html,title:e.title||`游戏预览`,sandbox:`allow-scripts allow-same-origin`,onLoad:s},null,40,C)]))}}),[[`__scopeId`,`data-v-66fbcbf9`]]),ce=`/* MyLab 游戏工坊 · 游戏运行时（纯 JS，会被内联进生成的 HTML，不依赖任何外部资源）
 * 输入：window.__GAME_DATA__ = { id, name, tagline, hint, playerLabel, template, difficulty, params, asset, ui }
 * 输出：window.__GAME__ = { ready, version, start, restart, pause, resume, getState, test: {...} }
 */
(function () {
  'use strict'

  var D = window.__GAME_DATA__
  if (!D) return
  var root = document.getElementById('game-root')
  if (!root) return

  var W = 480
  var H = 680
  var ui = D.ui || {}
  var asset = D.asset || {}
  var P = D.params || {}
  var T = D.template || 'catch'
  var COLORS = {
    bg: asset.bg || '#0a1024',
    bgAccent: asset.bgAccent || '#1b2a6b',
    player: asset.player || '#7cf3ff',
    target: asset.target || '#ffd54a',
    enemy: asset.enemy || '#fb7185',
    accent: asset.accent || '#a78bfa',
    symbols: Array.isArray(asset.symbols) && asset.symbols.length ? asset.symbols : ['⭐', '💎', '🎯']
  }

  /* ───────────────────────── 样式 ───────────────────────── */
  var CSS = [
    ':root{color-scheme:dark}',
    '*{box-sizing:border-box}',
    'html,body{margin:0;padding:0;height:100%}',
    'body{background:radial-gradient(900px 520px at 15% -10%,' + hexA(COLORS.bgAccent, 0.55) + ',transparent 62%),radial-gradient(700px 460px at 100% 0%,' + hexA(COLORS.accent, 0.18) + ',transparent 60%),' + COLORS.bg + ';color:' + (ui.text || '#f2f5ff') + ';font-family:' + (ui.font || 'system-ui,sans-serif') + ';display:flex;align-items:center;justify-content:center;min-height:100%;padding:12px}',
    '#game-root{width:100%;max-width:560px}',
    '.g-shell{display:flex;flex-direction:column;gap:10px}',
    '.g-top{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:' + (ui.radius || 18) + 'px;background:' + (ui.surface || 'rgba(14,20,44,.86)') + ';border:1px solid ' + (ui.border || 'rgba(148,163,214,.28)') + '}',
    '.g-brand{display:flex;align-items:center;gap:8px;min-width:0;flex:1}',
    '.g-logo{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:' + (ui.primarySoft || 'rgba(124,140,255,.18)') + ';font-size:18px;flex:none}',
    '.g-name-box{min-width:0}',
    '.g-name{font-size:15px;font-weight:800;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.g-tag{font-size:11.5px;color:' + (ui.muted || '#a9b6d9') + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.g-hud{display:flex;gap:6px;flex:none}',
    '.g-stat{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:4px 8px;border-radius:10px;background:' + (ui.surface2 || 'rgba(28,38,78,.7)') + '}',
    '.g-stat span{font-size:10px;color:' + (ui.muted || '#a9b6d9') + ';line-height:1.2}',
    '.g-stat b{font-size:15px;font-weight:800;line-height:1.25;font-variant-numeric:tabular-nums}',
    '.g-icon-btn{width:36px;height:36px;border-radius:50%;border:1px solid ' + (ui.border || 'rgba(148,163,214,.28)') + ';background:' + (ui.surface2 || 'rgba(28,38,78,.7)') + ';color:' + (ui.text || '#f2f5ff') + ';font-size:16px;cursor:pointer;flex:none;display:grid;place-items:center;padding:0}',
    '.g-icon-btn:disabled{opacity:.35;cursor:default}',
    '.g-stage{position:relative;width:100%;aspect-ratio:480/680;border-radius:' + (ui.radius || 18) + 'px;overflow:hidden;border:1px solid ' + (ui.border || 'rgba(148,163,214,.28)') + ';box-shadow:0 24px 60px -28px rgba(0,0,0,.8)}',
    '.g-canvas{display:block;width:100%;height:100%;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}',
    '.g-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 35%,' + hexA(ui.primary || '#7c8cff', 0.22) + ',rgba(4,8,20,.78));-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);text-align:center}',
    '.g-overlay.is-hidden{display:none}',
    '.g-card{width:100%;max-width:360px;display:flex;flex-direction:column;align-items:center;gap:8px}',
    '.g-badge{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 12px;border-radius:999px;font-size:12px;font-weight:700;color:' + (ui.primary || '#7c8cff') + ';background:' + (ui.primarySoft || 'rgba(124,140,255,.18)') + '}',
    '.g-title{font-size:26px;font-weight:900;letter-spacing:-.02em;line-height:1.2;margin:0}',
    '.g-desc{font-size:13px;line-height:1.65;color:' + (ui.muted || '#a9b6d9') + ';margin:0}',
    '.g-best{display:flex;align-items:center;gap:8px;padding:8px 16px;border-radius:12px;background:' + (ui.surface2 || 'rgba(28,38,78,.7)') + ';font-size:12.5px;color:' + (ui.muted || '#a9b6d9') + '}',
    '.g-best b{font-size:22px;font-weight:800;color:' + COLORS.target + ';line-height:1}',
    '.g-cta{margin-top:6px;height:46px;padding:0 30px;border:none;border-radius:999px;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,' + (ui.primary || '#7c8cff') + ',' + COLORS.accent + ');cursor:pointer;box-shadow:0 12px 26px -12px ' + hexA(ui.primary || '#7c8cff', 0.9) + '}',
    '.g-cta:active{transform:scale(.97)}',
    '.g-cta--ghost{background:transparent;border:1px solid ' + (ui.border || 'rgba(148,163,214,.28)') + ';color:' + (ui.text || '#f2f5ff') + ';box-shadow:none}',
    '.g-cta-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px}',
    '.g-new{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 10px;border-radius:999px;font-size:11.5px;font-weight:700;color:#fbbf24;background:rgba(251,191,36,.16)}',
    '.g-foot{text-align:center;font-size:12px;color:' + (ui.muted || '#a9b6d9') + ';min-height:18px;line-height:1.5}',
    '.g-hint b{color:' + (ui.text || '#f2f5ff') + '}',
    '@media (max-width:420px){.g-stat{min-width:38px;padding:3px 6px}.g-stat b{font-size:13px}.g-name{font-size:13.5px}}',
    '@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}'
  ].join('\\n')

  function hexA(hex, alpha) {
    var h = String(hex || '#7c8cff').replace('#', '')
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2)
    var r = parseInt(h.slice(0, 2), 16) || 124
    var g = parseInt(h.slice(2, 4), 16) || 140
    var b = parseInt(h.slice(4, 6), 16) || 255
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')'
  }

  var styleEl = document.createElement('style')
  styleEl.textContent = CSS
  document.head.appendChild(styleEl)

  /* ───────────────────────── DOM ───────────────────────── */
  var HUD = {
    catch: ['score', 'best', 'lives', 'time'],
    dodge: ['score', 'best', 'lives'],
    whack: ['score', 'best', 'time'],
    memory: ['score', 'best', 'moves', 'time']
  }[T] || ['score', 'best']
  var HUD_LABEL = { score: '得分', best: '最高', lives: '生命', time: '时间', moves: '步数' }

  root.innerHTML =
    '<div class="g-shell">' +
    '<header class="g-top">' +
    '<div class="g-brand"><span class="g-logo">🎮</span><div class="g-name-box"><div class="g-name"></div><div class="g-tag"></div></div></div>' +
    '<div class="g-hud">' +
    HUD.map(function (k) {
      return '<div class="g-stat" data-hud="' + k + '"><span>' + HUD_LABEL[k] + '</span><b>0</b></div>'
    }).join('') +
    '</div>' +
    '<button class="g-icon-btn g-pause" type="button" aria-label="暂停" title="暂停">⏸</button>' +
    '</header>' +
    '<div class="g-stage"><canvas class="g-canvas" width="' + W + '" height="' + H + '" aria-label="游戏画面"></canvas><div class="g-overlay"></div></div>' +
    '<footer class="g-foot"><span class="g-hint"></span></footer>' +
    '</div>'

  var canvas = root.querySelector('.g-canvas')
  var ctx = canvas.getContext('2d')
  var overlay = root.querySelector('.g-overlay')
  var pauseBtn = root.querySelector('.g-pause')
  var hintEl = root.querySelector('.g-hint')
  root.querySelector('.g-name').textContent = D.name || '我的小游戏'
  root.querySelector('.g-tag').textContent = D.tagline || ''
  hintEl.innerHTML = D.hint ? D.hint : '操作：' + defaultHint()

  function defaultHint() {
    switch (T) {
      case 'catch':
        return '鼠标 / 手指左右移动，或用 ← → 键'
      case 'dodge':
        return '鼠标 / 手指拖动闪避，或用方向键 / WASD'
      case 'whack':
        return '点击或轻触冒出来的目标'
      default:
        return '点击卡片翻开，找出所有配对'
    }
  }

  function setHud(key, value) {
    var box = root.querySelector('[data-hud="' + key + '"] b')
    if (box) box.textContent = String(value)
  }

  /* ───────────────────────── 通用状态 ───────────────────────── */
  var BEST_KEY = 'mylab:game:' + (D.id || 'game-studio') + ':best'
  var state = {
    phase: 'idle', // idle | playing | paused | over
    score: 0,
    best: loadBest(),
    lives: 0,
    timeLeft: 0,
    elapsed: 0,
    moves: 0,
    outcome: '' // win | lose
  }
  var running = false
  var rafId = 0
  var lastTs = 0
  var particles = []
  var floaters = []
  var shake = 0
  var keys = {}
  var pointer = { x: W / 2, y: H / 2, down: false, active: false }

  function loadBest() {
    try {
      var v = parseInt(window.localStorage.getItem(BEST_KEY) || '0', 10)
      return isFinite(v) && v > 0 ? v : 0
    } catch (e) {
      return 0
    }
  }
  function saveBest(v) {
    try {
      window.localStorage.setItem(BEST_KEY, String(v))
    } catch (e) {
      /* 忽略隐私模式下的存储失败 */
    }
  }

  function rand(a, b) {
    return a + Math.random() * (b - a)
  }

  function addParticles(x, y, color, n, text) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2
      var sp = rand(40, 190)
      particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: rand(0.35, 0.8), max: 0.8, color: color, size: rand(2, 5) })
    }
    if (text) floaters.push({ x: x, y: y, text: text, life: 0.9, max: 0.9, color: color })
  }

  function updateParticles(dt) {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i]
      p.life -= dt
      if (p.life <= 0) {
        particles.splice(i, 1)
        continue
      }
      p.vy += 360 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
    }
    for (var j = floaters.length - 1; j >= 0; j--) {
      var f = floaters[j]
      f.life -= dt
      f.y -= 40 * dt
      if (f.life <= 0) floaters.splice(j, 1)
    }
    if (shake > 0) shake = Math.max(0, shake - dt * 2.4)
  }

  function drawParticles() {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i]
      ctx.globalAlpha = Math.max(0, p.life / p.max)
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '800 20px ' + (ui.font || 'system-ui,sans-serif')
    for (var j = 0; j < floaters.length; j++) {
      var f = floaters[j]
      ctx.globalAlpha = Math.max(0, f.life / f.max)
      ctx.fillStyle = f.color
      ctx.fillText(f.text, f.x, f.y)
    }
    ctx.globalAlpha = 1
  }

  function drawBackground() {
    ctx.fillStyle = COLORS.bg
    ctx.fillRect(0, 0, W, H)
    var g = ctx.createRadialGradient(W * 0.2, H * 0.1, 10, W * 0.2, H * 0.1, W * 0.9)
    g.addColorStop(0, hexA(COLORS.bgAccent, 0.55))
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
    var g2 = ctx.createRadialGradient(W * 0.9, H * 0.9, 10, W * 0.9, H * 0.9, W * 0.7)
    g2.addColorStop(0, hexA(COLORS.accent, 0.16))
    g2.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g2
    ctx.fillRect(0, 0, W, H)
    // 装饰星点（固定位置）
    ctx.fillStyle = hexA(COLORS.player, 0.22)
    for (var i = 0; i < 26; i++) {
      var x = (i * 97.3) % W
      var y = (i * 151.7) % H
      ctx.beginPath()
      ctx.arc(x, y, (i % 3) * 0.6 + 0.8, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  /* ───────────────────────── 覆盖层 ───────────────────────── */
  function overlayHtml() {
    var title = D.name || '我的小游戏'
    if (state.phase === 'idle') {
      return (
        '<div class="g-card">' +
        '<span class="g-badge">🎮 准备好啦</span>' +
        '<h1 class="g-title">' + esc(title) + '</h1>' +
        '<p class="g-desc">' + esc(D.tagline || '点击开始游戏') + '</p>' +
        '<div class="g-best"><span>最高分</span><b>' + state.best + '</b></div>' +
        '<p class="g-desc">' + esc(hintEl.textContent || '') + '</p>' +
        '<button class="g-cta" type="button" data-action="start">开始游戏</button>' +
        '</div>'
      )
    }
    if (state.phase === 'paused') {
      return (
        '<div class="g-card">' +
        '<h2 class="g-title">已暂停</h2>' +
        '<p class="g-desc">得分 ' + state.score + '</p>' +
        '<div class="g-cta-row">' +
        '<button class="g-cta" type="button" data-action="resume">继续游戏</button>' +
        '<button class="g-cta g-cta--ghost" type="button" data-action="restart">重新开始</button>' +
        '</div></div>'
      )
    }
    if (state.phase === 'over') {
      var win = state.outcome === 'win'
      var isNew = state.score >= state.best && state.score > 0
      return (
        '<div class="g-card">' +
        (isNew ? '<span class="g-new">✨ 新纪录</span>' : '<span class="g-badge">' + (win ? '🎉 通关' : '💥 游戏结束') + '</span>') +
        '<h2 class="g-title">' + (win ? '太棒了！' : '再试一次') + '</h2>' +
        '<div class="g-best"><span>本局得分</span><b>' + state.score + '</b></div>' +
        '<p class="g-desc">最高分 ' + state.best + '</p>' +
        '<div class="g-cta-row">' +
        '<button class="g-cta" type="button" data-action="restart">再玩一次</button>' +
        '</div></div>'
      )
    }
    return ''
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    })
  }

  function renderOverlay() {
    if (state.phase === 'playing') {
      overlay.classList.add('is-hidden')
      overlay.innerHTML = ''
    } else {
      overlay.classList.remove('is-hidden')
      overlay.innerHTML = overlayHtml()
    }
    pauseBtn.disabled = state.phase !== 'playing'
    pauseBtn.textContent = state.phase === 'paused' ? '▶' : '⏸'
  }

  overlay.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-action]') : null
    if (!btn) return
    var action = btn.getAttribute('data-action')
    if (action === 'start') start()
    else if (action === 'resume') resume()
    else if (action === 'restart') restart()
  })
  pauseBtn.addEventListener('click', function () {
    if (state.phase === 'playing') pause()
    else if (state.phase === 'paused') resume()
  })

  /* ───────────────────────── 输入 ───────────────────────── */
  function toLogical(e) {
    var rect = canvas.getBoundingClientRect()
    var cw = rect.width || 1
    var ch = rect.height || 1
    return { x: ((e.clientX - rect.left) / cw) * W, y: ((e.clientY - rect.top) / ch) * H }
  }

  canvas.addEventListener('pointerdown', function (e) {
    e.preventDefault()
    var p = toLogical(e)
    pointer.x = p.x
    pointer.y = p.y
    pointer.down = true
    pointer.active = true
    if (state.phase === 'playing') onPointerDown(p)
  })
  canvas.addEventListener('pointermove', function (e) {
    if (state.phase !== 'playing') return
    var p = toLogical(e)
    pointer.x = p.x
    pointer.y = p.y
    pointer.active = true
    onPointerMove(p)
  })
  window.addEventListener('pointerup', function () {
    pointer.down = false
    if (state.phase === 'playing') onPointerUp()
  })
  window.addEventListener('pointercancel', function () {
    pointer.down = false
    if (state.phase === 'playing') onPointerUp()
  })

  window.addEventListener('keydown', function (e) {
    var k = e.key
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = true
    if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = true
    if (k === 'ArrowUp' || k === 'w' || k === 'W') keys.up = true
    if (k === 'ArrowDown' || k === 's' || k === 'S') keys.down = true
    if ((k === ' ' || k === 'Enter') && state.phase !== 'playing') {
      e.preventDefault()
      if (state.phase === 'idle') start()
      else if (state.phase === 'over') restart()
    }
    if ((k === 'p' || k === 'P' || k === 'Escape') && (state.phase === 'playing' || state.phase === 'paused')) {
      if (state.phase === 'playing') pause()
      else resume()
    }
  })
  window.addEventListener('keyup', function (e) {
    var k = e.key
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = false
    if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = false
    if (k === 'ArrowUp' || k === 'w' || k === 'W') keys.up = false
    if (k === 'ArrowDown' || k === 's' || k === 'S') keys.down = false
  })
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && state.phase === 'playing') pause()
  })

  /* ───────────────────────── 各模板 ───────────────────────── */
  var game = null

  function createCatch() {
    var p = {
      x: W / 2,
      y: H - 58,
      w: 96,
      h: 56,
      items: [],
      acc: 0,
      speed: P.speed || 190,
      rate: P.spawnRate || 1.1,
      enemyRatio: P.enemyRatio == null ? 0.25 : P.enemyRatio,
      duration: P.duration || 45,
      maxLives: P.lives || 3
    }
    return {
      reset: function () {
        p.x = W / 2
        p.items = []
        p.acc = 0.3
        state.lives = p.maxLives
        state.timeLeft = p.duration
      },
      update: function (dt) {
        state.timeLeft -= dt
        if (state.timeLeft <= 0) {
          state.timeLeft = 0
          finish('win')
          return
        }
        // 键盘
        if (keys.left) p.x -= 420 * dt
        if (keys.right) p.x += 420 * dt
        if (pointer.active) p.x += ((pointer.x) - p.x) * Math.min(1, dt * 16)
        p.x = Math.max(52, Math.min(W - 52, p.x))
        // 生成
        p.acc += dt * p.rate
        while (p.acc >= 1) {
          p.acc -= 1
          var bad = Math.random() < p.enemyRatio
          p.items.push({
            x: rand(36, W - 36),
            y: -30,
            vy: p.speed * rand(0.88, 1.14),
            size: rand(30, 40),
            bad: bad,
            sym: bad ? COLORS.symbols[2 % COLORS.symbols.length] : COLORS.symbols[Math.floor(Math.random() * 2)],
            rot: rand(-0.2, 0.2)
          })
        }
        // 移动与碰撞
        for (var i = p.items.length - 1; i >= 0; i--) {
          var it = p.items[i]
          it.y += it.vy * dt
          it.x += Math.sin(it.y * 0.01 + it.rot * 20) * 20 * dt
          if (it.y > H + 40) {
            p.items.splice(i, 1)
            continue
          }
          if (it.y + it.size * 0.35 >= p.y && Math.abs(it.x - p.x) < p.w / 2 + it.size * 0.25 && it.y < p.y + p.h) {
            p.items.splice(i, 1)
            if (it.bad) {
              state.lives -= 1
              shake = 0.4
              addParticles(it.x, p.y, COLORS.enemy, 14, '-1 ♥')
              if (state.lives <= 0) {
                finish('lose')
                return
              }
            } else {
              state.score += 10
              addParticles(it.x, p.y - 10, COLORS.target, 10, '+10')
            }
          }
        }
      },
      draw: function () {
        // 接住区
        ctx.fillStyle = hexA(COLORS.player, 0.16)
        ctx.beginPath()
        ctx.ellipse(p.x, p.y + 8, p.w * 0.62, 16, 0, 0, Math.PI * 2)
        ctx.fill()
        // 篮子
        ctx.fillStyle = COLORS.player
        ctx.beginPath()
        ctx.roundRect ? ctx.roundRect(p.x - p.w / 2, p.y, p.w, p.h, 16) : ctx.rect(p.x - p.w / 2, p.y, p.w, p.h)
        ctx.fill()
        ctx.font = '30px system-ui,sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(COLORS.symbols[0], p.x, p.y + p.h / 2)
        // 掉落物
        for (var i = 0; i < p.items.length; i++) {
          var it = p.items[i]
          ctx.save()
          ctx.translate(it.x, it.y)
          ctx.rotate(it.rot + Math.sin(it.y * 0.02) * 0.15)
          ctx.font = it.size + 'px system-ui,sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(it.sym, 0, 0)
          ctx.restore()
        }
      },
      test: {
        spawnGood: function () {
          p.items.push({ x: p.x, y: p.y - 120, vy: p.speed, size: 34, bad: false, sym: COLORS.symbols[0], rot: 0 })
          return true
        },
        spawnBad: function () {
          p.items.push({ x: p.x, y: p.y - 120, vy: p.speed, size: 34, bad: true, sym: COLORS.symbols[2 % COLORS.symbols.length], rot: 0 })
          return true
        },
        movePlayerTo: function (x) {
          p.x = Math.max(52, Math.min(W - 52, x))
          pointer.active = false
          return p.x
        },
        getPlayer: function () {
          return { x: p.x, y: p.y }
        }
      }
    }
  }

  function createDodge() {
    var p = {
      x: W / 2,
      y: H / 2,
      r: 16,
      tx: W / 2,
      ty: H / 2,
      speed: P.enemySpeed || 180,
      rate: P.spawnRate || 0.9,
      playerSpeed: P.playerSpeed || 320,
      maxLives: P.lives || 3,
      obstacles: [],
      acc: 0,
      invuln: 0,
      dragging: false
    }
    function spawnObstacle() {
      var edge = Math.floor(Math.random() * 4)
      var x, y, vx = 0, vy = 0
      if (edge === 0) {
        x = rand(0, W)
        y = -30
        vy = 1
      } else if (edge === 1) {
        x = rand(0, W)
        y = H + 30
        vy = -1
      } else if (edge === 2) {
        x = -30
        y = rand(0, H)
        vx = 1
      } else {
        x = W + 30
        y = rand(0, H)
        vx = -1
      }
      // 让障碍朝屏幕中心偏移一点方向
      var tx = W / 2 + rand(-W * 0.35, W * 0.35)
      var ty = H / 2 + rand(-H * 0.3, H * 0.3)
      var len = Math.hypot(tx - x, ty - y) || 1
      var speed = p.speed * rand(0.85, 1.2)
      p.obstacles.push({
        x: x,
        y: y,
        vx: (vx ? (tx - x) / len : (tx - x) / len) * speed,
        vy: (ty - y) / len * speed,
        r: rand(15, 26),
        sym: COLORS.symbols[2 + (Math.floor(Math.random() * 2) % Math.max(1, COLORS.symbols.length - 2))] || COLORS.symbols[0]
      })
    }
    return {
      reset: function () {
        p.x = p.tx = W / 2
        p.y = p.ty = H / 2
        p.obstacles = []
        p.acc = 0
        p.invuln = 1.2
        state.lives = p.maxLives
        state.elapsed = 0
      },
      update: function (dt) {
        state.elapsed += dt
        state.score = Math.floor(state.elapsed * 10)
        if (p.invuln > 0) p.invuln -= dt
        // 键盘移动
        var kx = 0
        var ky = 0
        if (keys.left) kx -= 1
        if (keys.right) kx += 1
        if (keys.up) ky -= 1
        if (keys.down) ky += 1
        if (kx || ky) {
          var len = Math.hypot(kx, ky) || 1
          p.x += (kx / len) * p.playerSpeed * dt
          p.y += (ky / len) * p.playerSpeed * dt
          p.tx = p.x
          p.ty = p.y
          pointer.active = false
        }
        // 指针拖动
        if (pointer.active) {
          p.tx = pointer.x
          p.ty = pointer.y
          p.x += (p.tx - p.x) * Math.min(1, dt * 18)
          p.y += (p.ty - p.y) * Math.min(1, dt * 18)
        }
        p.x = Math.max(p.r, Math.min(W - p.r, p.x))
        p.y = Math.max(p.r, Math.min(H - p.r, p.y))
        // 生成
        p.acc += dt * p.rate
        while (p.acc >= 1) {
          p.acc -= 1
          spawnObstacle()
        }
        // 移动与碰撞
        for (var i = p.obstacles.length - 1; i >= 0; i--) {
          var o = p.obstacles[i]
          o.x += o.vx * dt
          o.y += o.vy * dt
          if (o.x < -70 || o.x > W + 70 || o.y < -70 || o.y > H + 70) {
            p.obstacles.splice(i, 1)
            continue
          }
          var d = Math.hypot(o.x - p.x, o.y - p.y)
          if (d < o.r + p.r && p.invuln <= 0) {
            state.lives -= 1
            p.invuln = 1.4
            shake = 0.5
            addParticles(p.x, p.y, COLORS.enemy, 16, '-1 ♥')
            p.obstacles.splice(i, 1)
            if (state.lives <= 0) {
              finish('lose')
              return
            }
          }
        }
      },
      draw: function () {
        for (var i = 0; i < p.obstacles.length; i++) {
          var o = p.obstacles[i]
          ctx.save()
          ctx.translate(o.x, o.y)
          ctx.rotate(state.elapsed * 1.2 + i)
          ctx.font = o.r * 2.2 + 'px system-ui,sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(o.sym, 0, 0)
          ctx.restore()
        }
        // 玩家
        var blink = p.invuln > 0 && Math.floor(state.elapsed * 12) % 2 === 0
        ctx.globalAlpha = blink ? 0.45 : 1
        ctx.fillStyle = hexA(COLORS.player, 0.28)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r + 10, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = COLORS.player
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = p.r * 1.5 + 'px system-ui,sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(COLORS.symbols[0], p.x, p.y + 1)
        ctx.globalAlpha = 1
      },
      test: {
        movePlayerTo: function (x, y) {
          p.x = Math.max(p.r, Math.min(W - p.r, x))
          p.y = Math.max(p.r, Math.min(H - p.r, typeof y === 'number' ? y : p.y))
          p.tx = p.x
          p.ty = p.y
          pointer.active = false
          return { x: p.x, y: p.y }
        },
        forceHit: function () {
          if (state.phase !== 'playing') return false
          p.invuln = 0
          state.lives -= 1
          if (state.lives <= 0) finish('lose')
          return true
        },
        obstacleCount: function () {
          return p.obstacles.length
        },
        getPlayer: function () {
          return { x: p.x, y: p.y }
        }
      }
    }
  }

  function createWhack() {
    var grid = 3
    var marginX = 26
    var gap = 12
    var cell = Math.floor((W - marginX * 2 - gap * (grid - 1)) / grid)
    var totalW = cell * grid + gap * (grid - 1)
    var totalH = totalW
    var ox = (W - totalW) / 2
    var oy = (H - totalH) / 2
    var p = {
      targets: [],
      acc: 0.2,
      rate: P.spawnRate || 1.4,
      stay: P.stayTime || 1200,
      bombRatio: P.bombRatio == null ? 0.15 : P.bombRatio,
      duration: P.duration || 45
    }
    function cellRect(i) {
      var cx = i % grid
      var cy = Math.floor(i / grid)
      return { x: ox + cx * (cell + gap), y: oy + cy * (cell + gap), w: cell, h: cell, cx: ox + cx * (cell + gap) + cell / 2, cy: oy + cy * (cell + gap) + cell / 2 }
    }
    function pickFreeCell() {
      var occupied = {}
      for (var i = 0; i < p.targets.length; i++) occupied[p.targets[i].cell] = true
      var free = []
      for (var c = 0; c < grid * grid; c++) if (!occupied[c]) free.push(c)
      if (!free.length) return -1
      return free[Math.floor(Math.random() * free.length)]
    }
    function spawn(cellIndex, forceType) {
      var idx = typeof cellIndex === 'number' ? cellIndex : pickFreeCell()
      if (idx < 0) return -1
      var isBomb = forceType ? forceType === 'bad' : Math.random() < p.bombRatio
      p.targets.push({
        cell: idx,
        bad: isBomb,
        sym: isBomb ? '💣' : COLORS.symbols[Math.floor(Math.random() * COLORS.symbols.length)],
        age: 0,
        ttl: p.stay / 1000,
        hit: false,
        hitAge: 0,
        pop: 0
      })
      return idx
    }
    function hitCell(idx) {
      for (var i = 0; i < p.targets.length; i++) {
        var tg = p.targets[i]
        if (tg.cell === idx && !tg.hit) {
          tg.hit = true
          tg.hitAge = 0
          var r = cellRect(idx)
          if (tg.bad) {
            state.score = Math.max(0, state.score - 10)
            shake = 0.35
            addParticles(r.cx, r.cy, COLORS.enemy, 14, '-10')
          } else {
            state.score += 10
            addParticles(r.cx, r.cy, COLORS.target, 14, '+10')
          }
          return true
        }
      }
      return false
    }
    function cellAt(pt) {
      for (var i = 0; i < grid * grid; i++) {
        var r = cellRect(i)
        if (pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h) return i
      }
      return -1
    }
    return {
      reset: function () {
        p.targets = []
        p.acc = 0.2
        state.timeLeft = p.duration
        state.lives = 0
      },
      update: function (dt) {
        state.timeLeft -= dt
        if (state.timeLeft <= 0) {
          state.timeLeft = 0
          finish('win')
          return
        }
        p.acc += dt * p.rate
        while (p.acc >= 1) {
          p.acc -= 1
          spawn()
        }
        for (var i = p.targets.length - 1; i >= 0; i--) {
          var tg = p.targets[i]
          tg.age += dt
          tg.pop = Math.min(1, tg.pop + dt * 6)
          if (tg.hit) {
            tg.hitAge += dt
            if (tg.hitAge > 0.22) p.targets.splice(i, 1)
            continue
          }
          if (tg.age >= tg.ttl) p.targets.splice(i, 1)
        }
      },
      draw: function () {
        // 格子
        for (var i = 0; i < grid * grid; i++) {
          var r = cellRect(i)
          ctx.fillStyle = hexA(COLORS.bgAccent, 0.55)
          ctx.beginPath()
          roundRectPath(ctx, r.x, r.y, r.w, r.h, 18)
          ctx.fill()
          ctx.strokeStyle = hexA(COLORS.player, 0.18)
          ctx.lineWidth = 2
          ctx.stroke()
        }
        // 目标
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        for (var j = 0; j < p.targets.length; j++) {
          var tg = p.targets[j]
          var rc = cellRect(tg.cell)
          var scale = tg.pop < 1 ? 0.4 + tg.pop * 0.6 : 1
          var alpha = tg.hit ? Math.max(0, 1 - tg.hitAge / 0.22) : 1
          ctx.save()
          ctx.globalAlpha = alpha
          ctx.translate(rc.cx, rc.cy)
          ctx.scale(scale, scale)
          // 目标底座
          ctx.fillStyle = hexA(tg.bad ? COLORS.enemy : COLORS.target, 0.28)
          ctx.beginPath()
          ctx.arc(0, 0, rc.w * 0.36, 0, Math.PI * 2)
          ctx.fill()
          ctx.font = rc.w * 0.5 + 'px system-ui,sans-serif'
          ctx.fillText(tg.sym, 0, 2)
          ctx.restore()
        }
      },
      onDown: function (pt) {
        var idx = cellAt(pt)
        if (idx >= 0) hitCell(idx)
      },
      test: {
        spawnTarget: function (cellIndex, type) {
          return spawn(cellIndex, type)
        },
        tapCell: function (cellIndex) {
          return hitCell(cellIndex)
        },
        getTargets: function () {
          return p.targets.map(function (t) {
            return { cell: t.cell, bad: t.bad, hit: t.hit }
          })
        }
      }
    }
  }

  function createMemory() {
    var pairs = Math.max(3, Math.min(12, P.pairs || 6))
    var peek = (P.peekTime || 900) / 1000
    var pool = buildSymbolPool(pairs)
    var cols = pairs * 2 <= 6 ? 3 : pairs * 2 <= 12 ? 4 : pairs * 2 <= 20 ? 5 : 6
    var rows = Math.ceil((pairs * 2) / cols)
    var padX = 22
    var gap = 10
    var cardW = Math.floor((W - padX * 2 - gap * (cols - 1)) / cols)
    var cardH = Math.min(124, Math.floor(cardW * 1.22))
    var totalW = cardW * cols + gap * (cols - 1)
    var totalH = cardH * rows + gap * (rows - 1)
    var ox = (W - totalW) / 2
    var oy = (H - totalH) / 2
    var p = { cards: [], first: -1, second: -1, lock: 0, pairs: pairs }
    function cardRect(i) {
      var cx = i % cols
      var cy = Math.floor(i / cols)
      return { x: ox + cx * (cardW + gap), y: oy + cy * (cardH + gap), w: cardW, h: cardH }
    }
    function cardAt(pt) {
      for (var i = 0; i < p.cards.length; i++) {
        var r = cardRect(i)
        if (pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h) return i
      }
      return -1
    }
    function flip(i) {
      if (i < 0 || i >= p.cards.length) return false
      var c = p.cards[i]
      if (c.matched || c.up) return false
      if (p.lock > 0) return false
      if (p.first === i || p.second === i) return false
      c.up = true
      c.anim = 0
      if (p.first < 0) {
        p.first = i
        return true
      }
      p.second = i
      state.moves += 1
      var a = p.cards[p.first]
      var b = p.cards[p.second]
      if (a.sym === b.sym) {
        a.matched = b.matched = true
        state.score += 20
        var ra = cardRect(p.first)
        var rb = cardRect(p.second)
        addParticles(ra.x + ra.w / 2, ra.y + ra.h / 2, COLORS.target, 10, '+20')
        addParticles(rb.x + rb.w / 2, rb.y + rb.h / 2, COLORS.target, 10, '')
        p.first = -1
        p.second = -1
        if (p.cards.every(function (c2) { return c2.matched })) finish('win')
        return true
      }
      p.lock = peek
      return true
    }
    return {
      reset: function () {
        var deck = []
        for (var i = 0; i < pairs; i++) {
          deck.push(pool[i % pool.length])
          deck.push(pool[i % pool.length])
        }
        // 洗牌
        for (var j = deck.length - 1; j > 0; j--) {
          var k = Math.floor(Math.random() * (j + 1))
          var tmp = deck[j]
          deck[j] = deck[k]
          deck[k] = tmp
        }
        p.cards = deck.map(function (sym) {
          return { sym: sym, up: false, matched: false, anim: 0 }
        })
        p.first = -1
        p.second = -1
        p.lock = 0
        state.elapsed = 0
        state.moves = 0
        state.lives = 0
        state.timeLeft = 0
      },
      update: function (dt) {
        state.elapsed += dt
        state.timeLeft = Math.floor(state.elapsed)
        for (var i = 0; i < p.cards.length; i++) {
          if (p.cards[i].anim < 1) p.cards[i].anim = Math.min(1, p.cards[i].anim + dt * 6)
        }
        if (p.lock > 0) {
          p.lock -= dt
          if (p.lock <= 0 && p.first >= 0 && p.second >= 0) {
            p.cards[p.first].up = false
            p.cards[p.second].up = false
            p.first = -1
            p.second = -1
          }
        }
      },
      draw: function () {
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        for (var i = 0; i < p.cards.length; i++) {
          var c = p.cards[i]
          var r = cardRect(i)
          var lift = c.up || c.matched ? 0 : 2
          ctx.save()
          var anim = c.anim < 1 ? 1 + Math.sin(c.anim * Math.PI) * 0.06 : 1
          ctx.translate(r.x + r.w / 2, r.y + r.h / 2 - lift)
          ctx.scale(anim, anim)
          // 卡面
          if (c.up || c.matched) {
            ctx.fillStyle = c.matched ? hexA(COLORS.target, 0.22) : 'rgba(255,255,255,0.94)'
            ctx.beginPath()
            roundRectPath(ctx, -r.w / 2, -r.h / 2, r.w, r.h, 14)
            ctx.fill()
            ctx.strokeStyle = c.matched ? COLORS.target : hexA(COLORS.player, 0.5)
            ctx.lineWidth = c.matched ? 3 : 2
            ctx.stroke()
            ctx.font = Math.floor(r.w * 0.56) + 'px system-ui,sans-serif'
            ctx.fillText(c.sym, 0, 2)
            if (c.matched) {
              ctx.font = Math.floor(r.w * 0.24) + 'px system-ui,sans-serif'
              ctx.fillText('✓', r.w / 2 - 14, -r.h / 2 + 16)
            }
          } else {
            ctx.fillStyle = hexA(COLORS.accent, 0.42)
            ctx.beginPath()
            roundRectPath(ctx, -r.w / 2, -r.h / 2, r.w, r.h, 14)
            ctx.fill()
            ctx.strokeStyle = hexA(COLORS.player, 0.35)
            ctx.lineWidth = 2
            ctx.stroke()
            ctx.fillStyle = hexA(COLORS.player, 0.5)
            ctx.font = Math.floor(r.w * 0.4) + 'px system-ui,sans-serif'
            ctx.fillText('?', 0, 2)
          }
          ctx.restore()
        }
      },
      onDown: function (pt) {
        var idx = cardAt(pt)
        if (idx >= 0) flip(idx)
      },
      test: {
        flip: flip,
        getCards: function () {
          return p.cards.map(function (c) {
            return { sym: c.sym, up: c.up, matched: c.matched }
          })
        }
      }
    }
  }

  function buildSymbolPool(n) {
    var base = COLORS.symbols.slice()
    var extra = ['💎', '🎯', '🌸', '🔔', '🍀', '🎈', '⚡', '🌈', '🎵', '🍁', '🌙', '🐬']
    var out = []
    var i = 0
    while (out.length < n && i < base.length + extra.length) {
      var sym = i < base.length ? base[i] : extra[i - base.length]
      if (out.indexOf(sym) < 0) out.push(sym)
      i++
    }
    while (out.length < n) out.push('◆' + out.length)
    return out
  }

  function roundRectPath(c, x, y, w, h, r) {
    if (typeof c.roundRect === 'function') {
      c.beginPath()
      c.roundRect(x, y, w, h, r)
      return
    }
    c.beginPath()
    c.moveTo(x + r, y)
    c.arcTo(x + w, y, x + w, y + h, r)
    c.arcTo(x + w, y + h, x, y + h, r)
    c.arcTo(x, y + h, x, y, r)
    c.arcTo(x, y, x + w, y, r)
    c.closePath()
  }

  function defaultPointerHandlers() {
    // nothing
  }
  var onPointerDown = defaultPointerHandlers
  var onPointerMove = defaultPointerHandlers
  var onPointerUp = defaultPointerHandlers

  /* ───────────────────────── 初始化模板 ───────────────────────── */
  if (T === 'catch') game = createCatch()
  else if (T === 'dodge') game = createDodge()
  else if (T === 'whack') game = createWhack()
  else game = createMemory()

  if (game.onDown) {
    onPointerDown = function (pt) {
      game.onDown(pt)
    }
  }

  /* ───────────────────────── 流程控制 ───────────────────────── */
  function syncHud() {
    setHud('score', state.score)
    setHud('best', state.best)
    setHud('lives', state.lives)
    setHud('time', Math.ceil(state.timeLeft))
    setHud('moves', state.moves)
  }

  function start() {
    if (state.phase === 'playing') return
    state.score = 0
    state.elapsed = 0
    state.moves = 0
    state.outcome = ''
    state.lives = 0
    state.timeLeft = 0
    particles = []
    floaters = []
    shake = 0
    pointer.active = false
    keys = {}
    game.reset()
    state.phase = 'playing'
    renderOverlay()
    syncHud()
    running = true
    lastTs = now()
    cancelAnimationFrame(rafId)
    rafId = requestAnimationFrame(loop)
  }

  function restart() {
    state.phase = 'idle'
    start()
  }

  function pause() {
    if (state.phase !== 'playing') return
    state.phase = 'paused'
    running = false
    cancelAnimationFrame(rafId)
    renderOverlay()
  }

  function resume() {
    if (state.phase !== 'paused') return
    state.phase = 'playing'
    renderOverlay()
    running = true
    lastTs = now()
    cancelAnimationFrame(rafId)
    rafId = requestAnimationFrame(loop)
  }

  function finish(outcome) {
    if (state.phase !== 'playing') return
    state.outcome = outcome
    state.phase = 'over'
    running = false
    cancelAnimationFrame(rafId)
    if (state.score > state.best) {
      state.best = state.score
      saveBest(state.best)
    }
    renderOverlay()
    syncHud()
  }

  function now() {
    return typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()
  }

  function update(dt) {
    if (state.phase !== 'playing') return
    game.update(dt)
    updateParticles(dt)
    syncHud()
  }

  function draw() {
    ctx.save()
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake * 18, (Math.random() - 0.5) * shake * 18)
    }
    drawBackground()
    if (game && game.draw) game.draw()
    drawParticles()
    ctx.restore()
    // 分数进度条（仅有时长的模板）
    if ((T === 'catch' || T === 'whack') && state.phase !== 'idle') {
      var total = P.duration || 45
      var ratio = Math.max(0, Math.min(1, 1 - state.timeLeft / total))
      ctx.fillStyle = hexA(COLORS.player, 0.25)
      ctx.fillRect(0, 0, W, 6)
      ctx.fillStyle = COLORS.player
      ctx.fillRect(0, 0, W * ratio, 6)
    }
  }

  function loop(ts) {
    if (!running) return
    rafId = requestAnimationFrame(loop)
    var dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000 || 0.016))
    lastTs = ts
    update(dt)
    draw()
  }

  /* ───────────────────────── 测试钩子 ───────────────────────── */
  var test = {
    advance: function (ms) {
      var remain = Math.max(0, Number(ms) || 0)
      var step = 16
      while (remain > 0 && state.phase === 'playing') {
        var d = Math.min(step, remain)
        update(d / 1000)
        remain -= d
      }
      draw()
      return state.phase
    },
    setScore: function (v) {
      state.score = Math.max(0, Number(v) || 0)
      syncHud()
      return state.score
    }
  }
  if (game.test) {
    for (var k in game.test) {
      if (Object.prototype.hasOwnProperty.call(game.test, k)) test[k] = game.test[k]
    }
  }

  /* ───────────────────────── 启动 ───────────────────────── */
  canvas.width = W
  canvas.height = H
  renderOverlay()
  syncHud()
  draw()

  window.__GAME__ = {
    ready: true,
    version: 1,
    template: T,
    start: start,
    restart: restart,
    pause: pause,
    resume: resume,
    getState: function () {
      return {
        phase: state.phase,
        score: state.score,
        best: state.best,
        lives: state.lives,
        timeLeft: state.timeLeft,
        elapsed: state.elapsed,
        moves: state.moves,
        outcome: state.outcome
      }
    },
    test: test
  }
  window.dispatchEvent(new CustomEvent('mylab-game-ready'))
})()
`,w=[{id:`space`,name:`星际探索`,desc:`太空宇航员收集能量核心、躲避陨石`,bg:`#070b1c`,bgAccent:`#1b2a6b`,player:`#7cf3ff`,target:`#ffd54a`,enemy:`#fb7185`,accent:`#a78bfa`,symbols:[`👨‍🚀`,`🪐`,`☄️`,`⭐`,`🛸`,`🌙`],suggestedUi:`neon`},{id:`ocean`,name:`深海探险`,desc:`潜水员收集珍珠、避开海胆`,bg:`#04202f`,bgAccent:`#0b4a66`,player:`#5eead4`,target:`#fef08a`,enemy:`#fb7185`,accent:`#38bdf8`,symbols:[`🤿`,`🐠`,`🐡`,`🦑`,`🐚`,`🪸`],suggestedUi:`ocean`},{id:`forest`,name:`森林小径`,desc:`小松鼠收集坚果、躲避荆棘`,bg:`#0b2416`,bgAccent:`#1f5a36`,player:`#fcd34d`,target:`#f59e0b`,enemy:`#ef4444`,accent:`#4ade80`,symbols:[`🐿️`,`🌰`,`🍄`,`🌿`,`🐝`,`🦋`],suggestedUi:`forest`},{id:`candy`,name:`糖果乐园`,desc:`甜品主题的轻松小游戏`,bg:`#2a1030`,bgAccent:`#7c2d8f`,player:`#ffffff`,target:`#fde047`,enemy:`#f43f5e`,accent:`#f472b6`,symbols:[`🍬`,`🧁`,`🍭`,`🍩`,`🍪`,`🎂`],suggestedUi:`candy`},{id:`city`,name:`霓虹都市`,desc:`赛博街头风格，速度感十足`,bg:`#0a0a1a`,bgAccent:`#3b1d8f`,player:`#38d9f5`,target:`#fbbf24`,enemy:`#ec4899`,accent:`#8b5cf6`,symbols:[`🤖`,`⚡`,`💎`,`💥`,`🔋`,`🌆`],suggestedUi:`neon`}],f=[{id:`neon`,name:`霓虹科技`,desc:`深色底 + 蓝紫霓虹光`,primary:`#7c8cff`,primarySoft:`rgba(124,140,255,0.18)`,surface:`rgba(14,20,44,0.86)`,surface2:`rgba(28,38,78,0.7)`,text:`#f2f5ff`,muted:`#a9b6d9`,border:`rgba(148,163,214,0.28)`,radius:18,font:`'PingFang SC','Microsoft YaHei',system-ui,sans-serif`},{id:`candy`,name:`粉彩糖果`,desc:`明亮柔和的粉紫糖果色`,primary:`#ec4899`,primarySoft:`rgba(236,72,153,0.16)`,surface:`rgba(255,255,255,0.92)`,surface2:`rgba(252,231,243,0.9)`,text:`#3b0a2a`,muted:`#9d4e7c`,border:`rgba(236,72,153,0.28)`,radius:24,font:`'PingFang SC','Microsoft YaHei',system-ui,sans-serif`},{id:`forest`,name:`自然森系`,desc:`墨绿底 + 暖黄点缀`,primary:`#4ade80`,primarySoft:`rgba(74,222,128,0.16)`,surface:`rgba(10,32,20,0.88)`,surface2:`rgba(26,62,42,0.7)`,text:`#ecfdf5`,muted:`#9fd3b6`,border:`rgba(134,239,172,0.28)`,radius:16,font:`'PingFang SC','Microsoft YaHei',system-ui,sans-serif`},{id:`sunset`,name:`落日暖橙`,desc:`橙紫渐变，热情活力`,primary:`#fb923c`,primarySoft:`rgba(251,146,60,0.18)`,surface:`rgba(40,16,32,0.86)`,surface2:`rgba(70,28,56,0.7)`,text:`#fff7ed`,muted:`#f5c6a5`,border:`rgba(253,186,116,0.3)`,radius:20,font:`'PingFang SC','Microsoft YaHei',system-ui,sans-serif`},{id:`ocean`,name:`深海蓝调`,desc:`深蓝底 + 青色高亮`,primary:`#38bdf8`,primarySoft:`rgba(56,189,248,0.16)`,surface:`rgba(6,28,44,0.88)`,surface2:`rgba(14,52,78,0.7)`,text:`#e0f2fe`,muted:`#93c5d9`,border:`rgba(125,211,252,0.28)`,radius:18,font:`'PingFang SC','Microsoft YaHei',system-ui,sans-serif`},{id:`mono`,name:`极简黑白`,desc:`高对比黑白灰，干净利落`,primary:`#e5e7eb`,primarySoft:`rgba(229,231,235,0.14)`,surface:`rgba(17,20,28,0.94)`,surface2:`rgba(40,46,60,0.8)`,text:`#ffffff`,muted:`#a1a9b8`,border:`rgba(229,231,235,0.25)`,radius:10,font:`'PingFang SC','Microsoft YaHei',system-ui,sans-serif`}],E=[{id:`catch`,name:`接住掉落`,tagline:`左右移动，接住好东西，躲开坏东西`,desc:`玩家在底部左右移动，从天上掉落的道具中接住目标得分，碰到危险物扣分/结束生命。`,controls:`鼠标移动 / 手指拖动 / ← → 键移动`,params:[{key:`lives`,label:`生命值`,hint:`可承受的失误次数`,min:1,max:9,step:1},{key:`duration`,label:`关卡时长`,hint:`倒计时结束即通关`,min:15,max:180,step:5,unit:`秒`},{key:`speed`,label:`掉落速度`,hint:`道具下落速度（像素/秒）`,min:80,max:420,step:10},{key:`spawnRate`,label:`出现频率`,hint:`每秒生成物品的数量`,min:.4,max:3,step:.1},{key:`enemyRatio`,label:`危险物比例`,hint:`0 表示只有好道具`,min:0,max:.7,step:.05}],defaults:{lives:3,duration:45,speed:190,spawnRate:1.1,enemyRatio:.25},difficultyModes:{easy:{label:`轻松`,hint:`速度 ×0.8，频率 ×0.85`},normal:{label:`标准`,hint:`按当前参数运行`},hard:{label:`挑战`,hint:`速度 ×1.25，频率 ×1.2`}}},{id:`dodge`,name:`躲避障碍`,tagline:`上下左右闪避，活得越久分越高`,desc:`玩家自由移动，躲避不断出现的障碍物，存活时间越长分数越高。`,controls:`鼠标 / 手指拖动 / 方向键或 WASD 移动`,params:[{key:`lives`,label:`生命值`,hint:`碰撞可承受次数`,min:1,max:5,step:1},{key:`enemySpeed`,label:`障碍速度`,hint:`障碍移动速度（像素/秒）`,min:60,max:400,step:10},{key:`spawnRate`,label:`障碍频率`,hint:`每秒生成的障碍数量`,min:.3,max:2.5,step:.1},{key:`playerSpeed`,label:`玩家速度`,hint:`（键盘移动时生效）`,min:120,max:600,step:20}],defaults:{lives:3,enemySpeed:180,spawnRate:.9,playerSpeed:320},difficultyModes:{easy:{label:`轻松`,hint:`障碍速度 ×0.8，频率 ×0.8`},normal:{label:`标准`,hint:`按当前参数运行`},hard:{label:`挑战`,hint:`障碍速度 ×1.25，频率 ×1.25`}}},{id:`whack`,name:`打地鼠`,tagline:`眼疾手快，点中冒出来的目标得分`,desc:`目标会随机出现在格子里并停留一小段时间，点击命中的得分，点到炸弹扣分/失误。`,controls:`鼠标点击 / 手指轻触`,params:[{key:`duration`,label:`关卡时长`,hint:`倒计时结束即通关`,min:15,max:120,step:5,unit:`秒`},{key:`stayTime`,label:`目标停留时间`,hint:`出现后多少毫秒消失`,min:500,max:2500,step:100,unit:`ms`},{key:`spawnRate`,label:`刷新频率`,hint:`每秒出现的目标数量`,min:.5,max:4,step:.1},{key:`bombRatio`,label:`炸弹比例`,hint:`0 表示全是普通目标`,min:0,max:.5,step:.05}],defaults:{duration:45,stayTime:1200,spawnRate:1.4,bombRatio:.15},difficultyModes:{easy:{label:`轻松`,hint:`停留 ×1.3，频率 ×0.85`},normal:{label:`标准`,hint:`按当前参数运行`},hard:{label:`挑战`,hint:`停留 ×0.75，频率 ×1.25`}}},{id:`memory`,name:`记忆配对`,tagline:`翻开卡片，找出所有配对`,desc:`所有卡片背面朝上，每次翻开两张，图案相同即配对成功。用最少的步数与时间完成。`,controls:`鼠标点击 / 手指轻触`,params:[{key:`pairs`,label:`配对数量`,hint:`卡片总数 = 配对数 × 2`,min:3,max:12,step:1},{key:`peekTime`,label:`翻错停留`,hint:`翻错后卡片保持可见的时间`,min:400,max:2e3,step:100,unit:`ms`}],defaults:{pairs:6,peekTime:900},difficultyModes:{easy:{label:`轻松`,hint:`翻错停留 ×1.3`},normal:{label:`标准`,hint:`按当前参数运行`},hard:{label:`挑战`,hint:`翻错停留 ×0.7`}}}];function D(e){let t=E.find(t=>t.id===e);if(!t)throw Error(`未知的游戏模板：${e}`);return t}function O(e){return w.find(t=>t.id===e)??w[0]}function k(e){return f.find(t=>t.id===e)??f[0]}function A(e){let t=D(e),n={};for(let e of t.params)n[e.key]=t.defaults[e.key]??e.min;return n}function j(e,t=Date.now()){let n=`catch`,r=w[0];return{id:e,name:`我的第一个小游戏`,tagline:``,template:n,assetTheme:r.id,uiTheme:r.suggestedUi,difficulty:`normal`,params:A(n),playerLabel:``,hint:``,createdAt:t,updatedAt:t}}function M(e,t,n){let r=e.params.find(e=>e.key===t);if(!r)return Number(n)||0;let i=typeof n==`number`?n:Number(n);if(!Number.isFinite(i))return r.min;let a=Math.min(r.max,Math.max(r.min,i)),o=Math.round((a-r.min)/r.step);return Math.min(r.max,r.min+o*r.step)}function N(e){let t=j(e.id),n=E.some(t=>t.id===e.template)?e.template:t.template,r=D(n),i=A(n),a=e.params&&typeof e.params==`object`?e.params:{};for(let e of r.params)e.key in a&&(i[e.key]=M(r,e.key,a[e.key]));let o=f.some(t=>t.id===e.uiTheme)?e.uiTheme:t.uiTheme,s=e.difficulty===`easy`||e.difficulty===`hard`?e.difficulty:`normal`,c=w.some(t=>t.id===e.assetTheme)?e.assetTheme:t.assetTheme;return{id:e.id,name:(typeof e.name==`string`&&e.name.trim()?e.name.trim():t.name).slice(0,30),tagline:typeof e.tagline==`string`?e.tagline.trim().slice(0,60):``,template:n,assetTheme:c,uiTheme:o,difficulty:s,params:i,playerLabel:typeof e.playerLabel==`string`?e.playerLabel.trim().slice(0,12):``,hint:typeof e.hint==`string`?e.hint.trim().slice(0,80):``,createdAt:typeof e.createdAt==`number`?e.createdAt:t.createdAt,updatedAt:typeof e.updatedAt==`number`?e.updatedAt:t.updatedAt}}function le(e){let t=D(e.template),n=O(e.assetTheme),r=k(e.uiTheme);return`${t.name} · ${n.name}素材 · ${r.name}界面 · ${t.difficultyModes[e.difficulty].label}`}var l=[{key:`assets`,title:`素材选取`,short:`素材`,icon:`image`,desc:`选择美术主题与素材符号，确定游戏的视觉方向`},{key:`ui`,title:`界面 UI`,short:`UI`,icon:`grid`,desc:`选择界面配色与按钮风格，实时预览游戏界面`},{key:`gameplay`,title:`玩法配置`,short:`玩法`,icon:`bolt`,desc:`选择玩法模板并调整难度、速度、生命值等参数`},{key:`generate`,title:`生成游戏`,short:`生成`,icon:`sparkles`,desc:`一键生成可独立运行的 HTML5 游戏`},{key:`test`,title:`测试验收`,short:`测试`,icon:`shield`,desc:`自动化检查 + 直接试玩，确认游戏可玩`}];Object.fromEntries(l.map(e=>[e.key,e.title]));function F(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function ue(e){let t=D(e.template),n=O(e.assetTheme),r=k(e.uiTheme),i=[{label:`游戏名称`,value:e.name},{label:`玩法模板`,value:t.name},{label:`素材主题`,value:n.name},{label:`界面主题`,value:r.name},{label:`难度`,value:t.difficultyModes[e.difficulty].label}];for(let n of t.params)i.push({label:n.label,value:`${e.params[n.key]??t.defaults[n.key]}${n.unit?` `+n.unit:``}`});return i}function I(e,t=6e3){return new Promise((n,r)=>{let i=Date.now(),a=()=>{e.__GAME__&&e.__GAME__.ready?n():Date.now()-i>t?r(Error(`游戏加载超时：未检测到运行时（window.__GAME__）`)):setTimeout(a,40)};a()})}async function de(e,t){let n=performance.now(),r=[],i=(e,t,n,i)=>{r.push({key:e,name:t,pass:n,detail:i})};try{await I(e)}catch(e){return i(`load`,`页面加载与运行时初始化`,!1,e?.message||`加载失败`),L(n,r,t)}let a=e.__GAME__;i(`load`,`页面加载与运行时初始化`,!0,`已识别模板：${a.template}`),a.start();let o=a.getState();i(`start`,`点击开始进入对局`,o.phase===`playing`&&o.score===0,`phase=${o.phase} score=${o.score}`);try{if(t.template===`catch`){let e=a.test,t=e.getPlayer();e.spawnGood(),e.movePlayerTo(t.x),e.advance(1600);let n=a.getState();i(`play`,`接住目标道具得分`,n.score>0,`score=${n.score}`),e.spawnBad(),e.movePlayerTo(e.getPlayer().x),e.advance(1600);let r=a.getState();i(`penalty`,`接到危险物扣生命`,r.lives<n.lives,`lives ${n.lives} → ${r.lives}`)}else if(t.template===`dodge`){let e=a.test;e.advance(2500);let t=a.getState();i(`play`,`躲避障碍时分数随时间增长`,t.score>0,`score=${t.score}`);let n=e.movePlayerTo(60,80);e.advance(200),i(`control`,`玩家可以移动（键盘 / 指针）`,Number.isFinite(n.x),`位置 (${Math.round(n.x)}, ${Math.round(n.y)})`)}else if(t.template===`whack`){let e=a.test;e.advance(50),e.spawnTarget(4,`good`);let t=e.tapCell(4),n=a.getState();i(`play`,`点中普通目标得分`,t&&n.score>=10,`hit=${t} score=${n.score}`),e.spawnTarget(0,`bad`);let r=e.tapCell(0),o=a.getState();i(`penalty`,`点到炸弹会扣分`,r&&o.score<n.score,`score ${n.score} → ${o.score}`)}else{let e=a.test,t=e.getCards(),n=t[0].sym,r=t.findIndex((e,t)=>t!==0&&e.sym===n);e.flip(0),e.flip(r),e.advance(100);let o=a.getState(),s=e.getCards().filter(e=>e.matched).length;i(`play`,`翻出两张相同卡片完成配对`,o.score>0&&s>=2,`score=${o.score} matched=${s}`),i(`moves`,`配对步数统计`,o.moves>=1,`moves=${o.moves}`)}}catch(e){i(`play`,`玩法动作执行`,!1,e?.message||`执行异常`)}try{a.getState().phase!==`playing`&&a.start(),a.pause();let e=a.getState().phase===`paused`;a.resume();let t=a.getState().phase===`playing`;i(`pause`,`暂停与继续`,e&&t,`暂停=${e} 继续=${t}`)}catch(e){i(`pause`,`暂停与继续`,!1,e?.message||`异常`)}try{a.restart();let e=a.getState();i(`restart`,`重新开始重置对局`,e.phase===`playing`&&e.score===0,`phase=${e.phase} score=${e.score}`)}catch(e){i(`restart`,`重新开始重置对局`,!1,e?.message||`异常`)}return L(n,r,t)}function L(e,t,n){let r=t.filter(e=>e.pass).length;return{passed:r===t.length&&t.length>0,steps:t,passCount:r,total:t.length,durationMs:performance.now()-e,template:n.template,at:Date.now()}}function et(e){return`${e.passed?`全部通过`:`存在问题`}：${e.passCount}/${e.total} 项检查 · 用时 ${function(e){return`${Math.round(e)} ms`}(e.durationMs)}`}var tt={class:`gs`},nt={class:`gs__inner`},rt={class:`gs__head`},it={class:`row row--wrap`,style:{gap:`8px`}},at={class:`chip chip--primary`},ot={key:0,class:`panel gs__library`},st={class:`row row--between row--wrap`,style:{"margin-bottom":`12px`}},ct={class:`panel__title`,style:{margin:`0`}},lt={class:`gs-lib`},ut={class:`gs-lib__info`},dt={class:`gs-lib__name`},en={class:`gs-lib__meta`},tn={class:`gs-lib__actions`},nn=[`onClick`],rn=[`aria-label`,`onClick`],an={key:0,class:`gs__layout`},on={class:`gs__side`},sn={class:`gs-steps`},cn=[`disabled`,`onClick`],ln={class:`gs-step__num`},un={class:`gs-step__text`},dn={class:`panel gs__live`},er={class:`panel__title`},tr={class:`gs-live-card`},nr={class:`min-w-0`},rr={class:`gs-live-card__name`},ir={class:`gs-live-card__meta`},ar={class:`gs__main`},or={key:0,class:`panel`},sr={class:`panel__title`},cr={class:`field`,style:{"margin-bottom":`16px`}},lr={class:`field`,style:{"margin-bottom":`18px`}},ur={class:`gs-assets`},dr=[`onClick`],ei={class:`gs-asset__body`},ti={class:`gs-asset__name`},ni={key:0,class:`gs-check`},ri={class:`gs-asset__desc`},ii={class:`gs-asset__swatches`},ai={class:`gs__nav`},oi={class:`small muted`},si={style:{color:`var(--text)`}},ci={key:1,class:`panel`},li={class:`panel__title`},ui={class:`gs-ui-grid`},di=[`onClick`],ea={class:`gs-ui__body`},ta={class:`gs-ui__name`},na={key:0,class:`gs-check`},ra={class:`gs-ui__desc`},ia={class:`gs__nav`},aa={key:2,class:`panel`},oa={class:`panel__title`},sa={class:`gs-templates`},ca=[`onClick`],la={class:`gs-template__name`},ua={class:`gs-template__tag`},da={class:`gs-template-desc`},eo={class:`muted`},to={class:`field`,style:{"margin-top":`16px`}},no={class:`segmented`},ro=[`onClick`],io={class:`field__hint`},ao={class:`gs-params`},oo={class:`row row--between`},so={class:`field__label`},co={class:`chip chip--primary tabular`},lo=[`min`,`max`,`step`,`value`,`aria-label`,`onInput`],uo={class:`row row--between small muted`},es={class:`gs-param__hint`},ts={class:`gs__nav`},ns={key:3,class:`panel`},rs={class:`panel__title`},is={class:`gs-summary`},as={class:`notice`,style:{"margin-top":`14px`}},os={class:`row row--wrap`,style:{"margin-top":`18px`,gap:`10px`}},ss=[`disabled`],cs={key:4,class:`panel`},ls={class:`panel__title`},us={key:0,class:`gs-test`},ds={class:`gs-test__preview`},ec={class:`gs-test__side`},tc={class:`gs-test__actions`},nc=[`disabled`],rc={class:`gs-report__head`},ic={class:`gs-report__icon`},ac={class:`gs-report__title`},oc={class:`gs-report__meta`},sc={class:`gs-report__steps`},cc={class:`gs-report__mark`},lc={class:`grow`},uc={key:1,class:`notice`,style:{"margin-top":`4px`}},dc={key:1,class:`empty`},el={class:`empty__icon`},tl={class:`grow`},nl={class:`modal`,role:`alertdialog`,"aria-modal":`true`,"aria-label":`删除作品`},rl={class:`modal__desc`},il={class:`modal__actions`},n=t(e({__name:`App`,setup(e){let t=ae(`game-studio`),n=ie(),d=o(function(){let e=function(){let e=t.get(`specs`,[]);return Array.isArray(e)?e.filter(e=>e&&typeof e==`object`&&typeof e.id==`string`).map(e=>N(e)):[]}();return e.length?e:[j(h(`game`))]}()),C=o(t.get(`activeId`,``)||d.value[0]?.id||``);d.value.some(e=>e.id===C.value)||(C.value=d.value[0].id);let M=o(`assets`),I=o(``),L=o(0),v=o(null),B=o(null),V=o(!1),H=o(null),U=o(!1),al=o(!1);function ol(){t.set(`specs`,d.value),t.set(`activeId`,C.value)}R(d,()=>ol(),{deep:!0}),R(C,()=>ol());let p=y(()=>d.value.find(e=>e.id===C.value)??null);function sl(){let e=j(h(`game`));e.name=`我的小游戏 ${d.value.length+1}`,d.value=[e,...d.value],C.value=e.id,M.value=`assets`,I.value=``,B.value=null,v.value=null,U.value=!1,n.success(`已新建游戏作品，从第 1 步「素材选取」开始吧`)}let G=o(null);function cl(){let e=G.value;if(e){if(d.value=d.value.filter(t=>t.id!==e),G.value=null,C.value===e&&(C.value=d.value[0]?.id??``,I.value=``,B.value=null,!C.value)){let e=j(h(`game`));d.value=[e],C.value=e.id}n.info(`已删除作品`)}}function ll(){let e=p.value;if(!e)return;let t=N({...e,id:h(`game`),name:`${e.name} 副本`.slice(0,30),createdAt:Date.now(),updatedAt:Date.now()});d.value=[t,...d.value],C.value=t.id,I.value=``,B.value=null,n.success(`已复制为新作品`)}function K(){p.value&&(p.value.updatedAt=Date.now())}let g=y(()=>p.value?D(p.value.template):E[0]),J=y(()=>p.value?O(p.value.assetTheme):w[0]),Y=y(()=>p.value?k(p.value.uiTheme):f[0]),X=y(()=>!!(I.value&&v.value)),Z=y(()=>l.findIndex(e=>e.key===M.value));function ul(e){M.value=e,e!==`generate`||I.value}function Q(){let e=Z.value;e<l.length-1&&(M.value=l[e+1].key)}function $(){let e=Z.value;e>0&&(M.value=l[e-1].key)}function dl(){if(!p.value)return;let e=function(e){let t=function(e){let t=D(e.template),n=O(e.assetTheme),r=k(e.uiTheme),i={};for(let n of t.params){let r=e.params[n.key],a=typeof r==`number`&&Number.isFinite(r)?r:t.defaults[n.key]??n.min;i[n.key]=Math.min(n.max,Math.max(n.min,a))}return{id:e.id,name:e.name,tagline:e.tagline||t.tagline,hint:e.hint||``,playerLabel:e.playerLabel||``,template:e.template,difficulty:e.difficulty,params:i,asset:n,ui:r}}(e),n=F(t.name),r=F(t.tagline);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="${F(t.asset.bg)}" />
<meta name="generator" content="MyLab Game Studio" />
<meta name="description" content="${r}" />
<title>${n} · MyLab 游戏工坊</title>
</head>
<body>
<div id="game-root"></div>
<script>
window.__GAME_DATA__ = ${function(e){return JSON.stringify(e).replace(/</g,`\\u003c`).replace(/-->/g,`--\\u003e`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)}(t)};
<\/script>
<script>
${ce}
<\/script>
</body>
</html>
`}(p.value);I.value=e,L.value++,v.value=Date.now(),B.value=null,M.value=`test`,al.value=!0,setTimeout(()=>al.value=!1,1800),n.success(`已生成「${p.value.name}」，可以开始测试验收了`)}function eu(){if(!p.value||!I.value)return;let e=new Blob([I.value],{type:`text/html;charset=utf-8`}),t=URL.createObjectURL(e),r=document.createElement(`a`);r.href=t,r.download=function(e){return`${(e.name||`game`).replace(/[\\/:*?"<>|\u0000-\u001f]/g,``).trim().slice(0,40)||`game`}.html`}(p.value),document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(t),1e4),n.success(`已导出 HTML 文件，双击即可在浏览器中离线游玩`)}async function tu(){if(I.value&&p.value){V.value=!0,B.value=null;try{let e=H.value?.getFrameWindow();if(!e)throw Error(`预览窗口尚未就绪`);let t=await de(e,p.value);B.value=t,t.passed?n.success(`自动化测试通过：${t.passCount}/${t.total} 项`):n.warning(`自动化测试有未通过项：${t.passCount}/${t.total}`)}catch(e){n.error(e?.message||`测试执行失败`)}finally{V.value=!1}}}r(()=>{V.value=!1});let nu=y(()=>l),ru=y(()=>!!(p.value&&p.value.name.trim()));return(e,t)=>(c(),x(`div`,tt,[b(`div`,nt,[b(`header`,rt,[t[10]||=b(`div`,null,[b(`h1`,{class:`gs__title`},`游戏工坊`),b(`p`,{class:`gs__sub`},`素材选取 → 界面 UI → 玩法配置 → 生成游戏 → 测试验收，一条工作流做出可离线运行的 HTML5 小游戏。`)],-1),b(`div`,it,[b(`button`,{class:`btn btn--sm`,type:`button`,onClick:t[0]||=e=>U.value=!U.value},[i(u,{name:`grid`,size:14}),t[8]||=T(` 我的作品 `,-1),b(`span`,at,q(d.value.length),1)]),b(`button`,{class:`btn btn--sm btn--primary`,type:`button`,onClick:sl},[i(u,{name:`plus`,size:14}),t[9]||=T(` 新建作品`,-1)])])]),i(m,{name:`gs-fade`},{default:z(()=>[U.value?(c(),x(`section`,ot,[b(`div`,st,[b(`h2`,ct,[i(u,{name:`grid`,size:17}),t[11]||=T(` 我的作品 `,-1),b(`small`,null,q(d.value.length)+` 个`,1)]),b(`button`,{class:`btn btn--sm btn--ghost`,type:`button`,onClick:t[1]||=e=>U.value=!1},`收起`)]),b(`ul`,lt,[(c(!0),x(_,null,P(d.value,e=>(c(),x(`li`,{key:e.id,class:a([`gs-lib__item`,{"is-active":e.id===C.value}])},[b(`div`,{class:`gs-lib__swatch`,style:s({background:`linear-gradient(140deg, ${W(k)(e.uiTheme).primary}, ${W(O)(e.assetTheme).accent})`})},[b(`span`,null,q(W(O)(e.assetTheme).symbols[0]),1)],4),b(`div`,ut,[b(`div`,dt,q(e.name),1),b(`div`,en,q(function(e){return le(e)}(e)),1)]),b(`div`,tn,[b(`button`,{class:`btn btn--sm`,type:`button`,onClick:t=>function(e){C.value=e,M.value=`assets`,I.value=``,B.value=null,v.value=null,U.value=!1}(e.id)},`编辑`,8,nn),b(`button`,{class:`btn btn--icon btn--sm btn--ghost`,type:`button`,"aria-label":`删除 ${e.name}`,title:`删除`,onClick:t=>function(e){G.value=e}(e.id)},[i(u,{name:`trash`,size:14})],8,rn)])],2))),128))])])):S(``,!0)]),_:1}),p.value?(c(),x(`div`,an,[b(`aside`,on,[b(`ol`,sn,[(c(!0),x(_,null,P(nu.value,(e,t)=>(c(),x(`li`,{key:e.key},[b(`button`,{class:a([`gs-step`,{"is-active":M.value===e.key,"is-done":t<Z.value,"is-locked":e.key===`test`&&!X.value}]),type:`button`,disabled:e.key===`test`&&!X.value,onClick:t=>ul(e.key)},[b(`span`,ln,q(t<Z.value?`✓`:t+1),1),b(`span`,un,[b(`strong`,null,q(e.title),1),b(`small`,null,q(e.desc),1)]),i(u,{name:e.icon,size:16,class:`gs-step__icon`},null,8,[`name`])],10,cn)]))),128))]),b(`section`,dn,[b(`h2`,er,[i(u,{name:`play`,size:16}),t[12]||=T(` 当前作品`,-1)]),b(`div`,tr,[b(`div`,{class:`gs-live-card__logo`,style:s({background:`linear-gradient(140deg, ${Y.value.primary}, ${J.value.accent})`})},q(J.value.symbols[0]),5),b(`div`,nr,[b(`div`,rr,q(p.value.name),1),b(`div`,ir,q(g.value.name)+` · `+q(J.value.name)+` · `+q(Y.value.name),1)])]),b(`button`,{class:`btn btn--sm btn--ghost btn--block`,type:`button`,style:{"margin-top":`10px`},onClick:ll},[i(u,{name:`copy`,size:14}),t[13]||=T(` 复制为新作品 `,-1)])])]),b(`main`,ar,[M.value===`assets`?(c(),x(`section`,or,[b(`h2`,sr,[i(u,{name:`image`,size:18}),t[14]||=T(` 第 1 步 · 素材选取 `,-1),t[15]||=b(`small`,null,`挑一个美术主题，决定游戏的视觉方向`,-1)]),b(`label`,cr,[t[16]||=b(`span`,{class:`field__label`},`游戏名称`,-1),oe(b(`input`,{"onUpdate:modelValue":t[2]||=e=>p.value.name=e,class:`input`,type:`text`,maxlength:`30`,placeholder:`给你的游戏起个名字`,onInput:K},null,544),[[te,p.value.name]])]),b(`label`,lr,[t[17]||=b(`span`,{class:`field__label`},`一句话简介（可选）`,-1),oe(b(`input`,{"onUpdate:modelValue":t[3]||=e=>p.value.tagline=e,class:`input`,type:`text`,maxlength:`60`,placeholder:`例如：宇航员在星际间收集能量核心`,onInput:K},null,544),[[te,p.value.tagline]])]),b(`div`,ur,[(c(!0),x(_,null,P(W(w),e=>(c(),x(`button`,{key:e.id,class:a([`gs-asset`,{"is-active":p.value.assetTheme===e.id}]),type:`button`,onClick:t=>function(e){p.value&&(p.value.assetTheme=e,p.value.uiTheme=O(e).suggestedUi,K())}(e.id)},[b(`div`,{class:`gs-asset__preview`,style:s({background:`linear-gradient(150deg, ${e.bg}, ${e.bgAccent} 60%, ${e.accent})`})},[(c(!0),x(_,null,P(e.symbols.slice(0,4),(e,t)=>(c(),x(`span`,{key:t,class:`gs-asset__sym`,style:s({left:12+t*19+`%`,top:t%2?`48%`:`18%`,fontSize:18+t%2*4+`px`})},q(e),5))),128))],4),b(`div`,ei,[b(`div`,ti,[T(q(e.name)+` `,1),p.value.assetTheme===e.id?(c(),x(`span`,ni,[i(u,{name:`check`,size:12})])):S(``,!0)]),b(`div`,ri,q(e.desc),1),b(`div`,ii,[b(`span`,{style:s({background:e.player})},null,4),b(`span`,{style:s({background:e.target})},null,4),b(`span`,{style:s({background:e.enemy})},null,4),b(`span`,{style:s({background:e.accent})},null,4)])])],10,dr))),128))]),b(`div`,ai,[b(`span`,oi,[t[18]||=T(`当前素材：`,-1),b(`b`,si,q(J.value.name),1),T(` · 符号 `+q(J.value.symbols.join(` `)),1)]),b(`button`,{class:`btn btn--primary`,type:`button`,onClick:Q},[t[19]||=T(`下一步：界面 UI `,-1),i(u,{name:`arrow-right`,size:15})])])])):M.value===`ui`?(c(),x(`section`,ci,[b(`h2`,li,[i(u,{name:`grid`,size:18}),t[20]||=T(` 第 2 步 · 界面 UI `,-1),t[21]||=b(`small`,null,`选择界面配色，右侧实时预览`,-1)]),b(`div`,ui,[(c(!0),x(_,null,P(W(f),e=>(c(),x(`button`,{key:e.id,class:a([`gs-ui`,{"is-active":p.value.uiTheme===e.id}]),type:`button`,onClick:t=>function(e){p.value&&(p.value.uiTheme=e,K())}(e.id)},[b(`div`,{class:`gs-ui__mock`,style:s({background:e.surface,borderColor:e.border,borderRadius:e.radius/2+`px`,color:e.text})},[b(`span`,{class:`gs-ui__bar`,style:s({background:e.primary})},null,4),b(`span`,{class:`gs-ui__bar gs-ui__bar--short`,style:s({background:e.primarySoft})},null,4),b(`span`,{class:`gs-ui__btn`,style:s({background:e.primary})},null,4)],4),b(`div`,ea,[b(`div`,ta,[T(q(e.name)+` `,1),p.value.uiTheme===e.id?(c(),x(`span`,na,[i(u,{name:`check`,size:12})])):S(``,!0)]),b(`div`,ra,q(e.desc),1)])],10,di))),128))]),b(`div`,ia,[b(`button`,{class:`btn`,type:`button`,onClick:$},[i(u,{name:`arrow-left`,size:15}),t[22]||=T(` 上一步`,-1)]),b(`button`,{class:`btn btn--primary`,type:`button`,onClick:Q},[t[23]||=T(`下一步：玩法配置 `,-1),i(u,{name:`arrow-right`,size:15})])])])):M.value===`gameplay`?(c(),x(`section`,aa,[b(`h2`,oa,[i(u,{name:`bolt`,size:18}),t[24]||=T(` 第 3 步 · 玩法配置 `,-1),t[25]||=b(`small`,null,`选择玩法模板并调整参数`,-1)]),b(`div`,sa,[(c(!0),x(_,null,P(W(E),e=>(c(),x(`button`,{key:e.id,class:a([`gs-template`,{"is-active":p.value.template===e.id}]),type:`button`,onClick:t=>function(e){p.value&&(p.value.template=e,p.value.params=A(e),K())}(e.id)},[b(`span`,la,q(e.name),1),b(`span`,ua,q(e.tagline),1)],10,ca))),128))]),b(`p`,da,[i(u,{name:`info`,size:14}),T(` `+q(g.value.desc),1),t[26]||=b(`br`,null,null,-1),b(`span`,eo,`操作方式：`+q(g.value.controls),1)]),b(`div`,to,[t[27]||=b(`span`,{class:`field__label`},`难度`,-1),b(`div`,no,[(c(),x(_,null,P([`easy`,`normal`,`hard`],e=>b(`button`,{key:e,class:a([`segmented__item`,{"is-active":p.value.difficulty===e}]),type:`button`,onClick:t=>function(e){p.value&&(p.value.difficulty=e,K())}(e)},q(function(e){return g.value.difficultyModes[e].label}(e)),11,ro)),64))]),b(`span`,io,q(function(e){return g.value.difficultyModes[e].hint}(p.value.difficulty)),1)]),b(`div`,ao,[(c(!0),x(_,null,P(g.value.params,e=>(c(),x(`div`,{key:e.key,class:`gs-param`},[b(`div`,oo,[b(`span`,so,q(e.label),1),b(`span`,co,[T(q(p.value.params[e.key]),1),e.unit?(c(),x(_,{key:0},[T(q(e.unit),1)],64)):S(``,!0)])]),b(`input`,{class:`range`,type:`range`,min:e.min,max:e.max,step:e.step,value:p.value.params[e.key],"aria-label":e.label,onInput:t=>function(e,t){p.value&&(p.value.params[e]=t,K())}(e.key,Number(t.target.value))},null,40,lo),b(`div`,uo,[b(`span`,null,q(e.min),1),b(`span`,es,q(e.hint),1),b(`span`,null,q(e.max),1)])]))),128))]),b(`div`,ts,[b(`button`,{class:`btn`,type:`button`,onClick:$},[i(u,{name:`arrow-left`,size:15}),t[28]||=T(` 上一步`,-1)]),b(`button`,{class:`btn btn--primary`,type:`button`,onClick:Q},[t[29]||=T(`下一步：生成游戏 `,-1),i(u,{name:`arrow-right`,size:15})])])])):M.value===`generate`?(c(),x(`section`,ns,[b(`h2`,rs,[i(u,{name:`sparkles`,size:18}),t[30]||=T(` 第 4 步 · 生成游戏 `,-1),t[31]||=b(`small`,null,`确认配置，一键生成单文件 HTML 游戏`,-1)]),b(`dl`,is,[(c(!0),x(_,null,P(W(ue)(p.value),e=>(c(),x(`div`,{key:e.label},[b(`dt`,null,q(e.label),1),b(`dd`,null,q(e.value),1)]))),128))]),b(`div`,as,[i(u,{name:`info`,size:16,class:`notice__icon`}),t[32]||=b(`span`,null,`生成的是一个独立的 HTML 文件，不依赖任何外部资源，离线也能运行；可以导出后直接发送给朋友用浏览器打开。`,-1)]),b(`div`,os,[b(`button`,{class:`btn btn--primary btn--lg`,type:`button`,disabled:!ru.value,onClick:dl},[i(u,{name:`sparkles`,size:17}),t[33]||=T(` 生成游戏并进入测试 `,-1)],8,ss),b(`button`,{class:`btn`,type:`button`,onClick:$},[i(u,{name:`arrow-left`,size:15}),t[34]||=T(` 返回修改玩法`,-1)])])])):(c(),x(`section`,cs,[b(`h2`,ls,[i(u,{name:`shield`,size:18}),t[35]||=T(` 第 5 步 · 测试验收 `,-1),t[36]||=b(`small`,null,`自动化检查 + 亲手试玩`,-1)]),X.value?(c(),x(`div`,us,[b(`div`,ds,[i(se,{ref_key:`previewRef`,ref:H,html:I.value,title:`${p.value.name} 试玩`,"reload-key":L.value},null,8,[`html`,`title`,`reload-key`])]),b(`div`,ec,[b(`div`,tc,[b(`button`,{class:`btn btn--primary btn--block`,type:`button`,disabled:V.value,onClick:tu},[i(u,{name:V.value?`refresh`:`shield`,size:16,class:a({spin:V.value})},null,8,[`name`,`class`]),T(` `+q(V.value?`正在运行自动化测试…`:B.value?`重新运行测试`:`运行自动化测试`),1)],8,nc),b(`button`,{class:`btn btn--block`,type:`button`,onClick:eu},[i(u,{name:`download`,size:15}),t[37]||=T(` 导出 HTML 文件`,-1)]),b(`button`,{class:`btn btn--ghost btn--block`,type:`button`,onClick:t[4]||=e=>(M.value=`generate`,void 0)},[i(u,{name:`settings`,size:15}),t[38]||=T(` 调整配置后重新生成`,-1)])]),t[40]||=b(`div`,{class:`gs-test__hint small muted`},` 试玩：直接在右侧的预览窗口里玩游戏（开始、移动、点击等）。测完点「重新开始」即可。修改任何配置后需要重新生成才会生效。 `,-1),B.value?(c(),x(`div`,{key:0,class:a([`gs-report`,B.value.passed?`is-pass`:`is-fail`])},[b(`div`,rc,[b(`span`,ic,[i(u,{name:B.value.passed?`check`:`alert`,size:16},null,8,[`name`])]),b(`div`,null,[b(`div`,ac,q(B.value.passed?`自动化测试通过`:`有检查未通过`),1),b(`div`,oc,q(W(et)(B.value)),1)])]),b(`ul`,sc,[(c(!0),x(_,null,P(B.value.steps,e=>(c(),x(`li`,{key:e.key,class:a(e.pass?`is-ok`:`is-bad`)},[b(`span`,cc,q(e.pass?`✓`:`✕`),1),b(`span`,lc,[b(`strong`,null,q(e.name),1),b(`small`,null,q(e.detail),1)])],2))),128))])],2)):(c(),x(`div`,uc,[i(u,{name:`info`,size:16,class:`notice__icon`}),t[39]||=b(`span`,null,`还没运行测试。点击上方「运行自动化测试」会自动检查：加载、开始、玩法动作、得分、暂停与重新开始。`,-1)]))])])):(c(),x(`div`,dc,[b(`span`,el,[i(u,{name:`sparkles`,size:22})]),t[41]||=b(`div`,{class:`empty__title`},`还没有生成游戏`,-1),t[42]||=b(`div`,{class:`empty__desc`},`先到第 4 步点击「生成游戏并进入测试」。`,-1),b(`button`,{class:`btn btn--sm btn--primary`,type:`button`,style:{"margin-top":`6px`},onClick:t[5]||=e=>ul(`generate`)},`去生成`)]))]))])])):S(``,!0),i(m,{name:`gs-fade`},{default:z(()=>[p.value&&(M.value===`assets`||M.value===`ui`)?(c(),x(`div`,{key:0,class:`gs-preview-float`,style:s({background:Y.value.surface,borderColor:Y.value.border,color:Y.value.text,fontFamily:Y.value.font})},[b(`div`,{class:`gs-preview-float__bar`,style:s({background:Y.value.surface2,borderColor:Y.value.border,borderRadius:Y.value.radius/2+`px`})},[b(`span`,{class:`gs-preview-float__logo`,style:s({background:Y.value.primarySoft})},q(J.value.symbols[0]),5),b(`span`,tl,[b(`strong`,null,q(p.value.name||`我的小游戏`),1),b(`small`,{style:s({color:Y.value.muted})},q(p.value.tagline||g.value.tagline),5)]),b(`span`,{class:`gs-preview-float__score`,style:s({background:Y.value.surface2,color:Y.value.muted})},[t[43]||=T(`得分 `,-1),b(`b`,{style:s({color:Y.value.text})},`0`,4)],4)],4),b(`div`,{class:`gs-preview-float__stage`,style:s({background:`linear-gradient(160deg, ${J.value.bg}, ${J.value.bgAccent})`,borderRadius:Y.value.radius+`px`})},[(c(!0),x(_,null,P(J.value.symbols,(e,t)=>(c(),x(`span`,{key:t,class:`gs-preview-float__sym`,style:s({left:10+t*16+`%`,top:12+t%3*24+`%`})},q(e),5))),128)),b(`span`,{class:`gs-preview-float__btn`,style:s({background:`linear-gradient(135deg, ${Y.value.primary}, ${J.value.accent})`})},`开始游戏`,4)],4)],4)):S(``,!0)]),_:1})]),(c(),re(ne,{to:`body`},[i(m,{name:`gs-fade`},{default:z(()=>[G.value?(c(),x(`div`,{key:0,class:`modal-backdrop`,onClick:t[7]||=ee(e=>G.value=null,[`self`])},[b(`div`,nl,[t[44]||=b(`h3`,{class:`modal__title`},`删除这个作品？`,-1),b(`p`,rl,`「`+q(d.value.find(e=>e.id===G.value)?.name)+`」及其配置将被移除，无法恢复。`,1),b(`div`,il,[b(`button`,{class:`btn btn--ghost`,type:`button`,onClick:t[6]||=e=>G.value=null},`取消`),b(`button`,{class:`btn btn--danger`,type:`button`,onClick:cl},`确认删除`)])])])):S(``,!0)]),_:1})]))]))}}),[[`__scopeId`,`data-v-3545562b`]]);export{n as default};