(function () {
    'use strict';
  
    /* ================= 2. 工厂轮播按钮 ================= */
    const carousel = document.getElementById('factoryCarousel');
    if (carousel) {
      const navWrap = carousel.parentElement.querySelector('.carousel-nav');
      if (navWrap) {
        navWrap.addEventListener('click', (e) => {
          const btn = e.target.closest('.carousel-btn');
          if (!btn) return;
          const dir = Number(btn.dataset.dir) || 1;
          carousel.scrollBy({
            left: dir * carousel.clientWidth,
            behavior: 'smooth'
          });
        });
      }
    }
  
    /* ================= 3. 询盘表单（静态站占位） ================= */
    const form = document.getElementById('inquiryForm');
    const status = document.getElementById('formStatus');
  
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
  
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
  
        // 静态站没有后端时先提示；实际部署请替换为 Formspree / Netlify Forms / 你的接口
        if (status) {
          status.textContent = 'Thanks — your inquiry is ready. ';
        }
  
        // 示例：接 Formspree
        // fetch('https://formspree.io/f/your-id', {
        //   method: 'POST',
        //   body: new FormData(form),
        //   headers: { 'Accept': 'application/json' }
        // }).then(...)
  
        form.reset();
      });
    }
  
    /* ================= 4. 年份 ================= */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ================= 5. WeChat 二维码弹窗 ================= */
    const wechatOpen   = document.getElementById('wechatOpen');
    const wechatDialog = document.getElementById('wechatDialog');
    const wechatClose  = document.getElementById('wechatClose');

    if (wechatOpen && wechatDialog) {
    function openWechat() {
        wechatDialog.hidden = false;
        wechatClose?.focus();
    }
    function closeWechat() {
        wechatDialog.hidden = true;
        wechatOpen.focus();
    }

    wechatOpen.addEventListener('click', openWechat);
    wechatClose?.addEventListener('click', closeWechat);

    wechatDialog.addEventListener('click', (e) => {
        if (e.target === wechatDialog) closeWechat();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !wechatDialog.hidden) closeWechat();
    });
    }
  })();