/* 拾光咖啡 · 前端交互
   1) 滚动时导航栏加背景
   2) 移动端菜单
   3) 元素进入视口淡入
   4) 预约表单前端校验与提交反馈（纯演示，不发请求）
*/
(function () {
  'use strict';

  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  /* 1. 滚动状态 */
  function onScroll() {
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. 移动端菜单 */
  burger.addEventListener('click', function () {
    nav.classList.toggle('open');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') nav.classList.remove('open');
  });

  /* 3. 进入视口淡入 */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 90 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* 4. 预约表单 */
  var form = document.getElementById('bookingForm');
  var msg = document.getElementById('formMsg');
  var dateInput = document.getElementById('date');

  var today = new Date();
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  var min = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
  dateInput.min = min;

  function show(text, isErr) {
    msg.textContent = text;
    msg.className = 'form-msg' + (isErr ? ' err' : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var date = form.date.value;

    if (!name) return show('请填写称呼', true);
    if (!/^1[3-9]\d{9}$/.test(phone)) return show('手机号格式好像不对，请检查一下', true);
    if (!date) return show('请选择到店日期', true);

    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = '提交中…';

    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = '提交预约';
      show(name + '，已收到预约：' + date + '，' + form.people.value + '。稍后会发送确认短信。');
      form.reset();
      dateInput.min = min;
    }, 700);
  });
})();
