(function () {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('headerNav');
  
    if (!toggle || !nav) return;
  
    function closeNav() {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }
  
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('nav-open', isOpen);
    });
  
    // 移动端点击导航链接后自动关闭抽屉
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 1023px)').matches) {
          closeNav();
        }
      });
    });
  
    // 窗口变宽到 PC 时重置状态
    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        closeNav();
      }
    });
  })();