/* ============================================================
   个人作品集脚本（极简原生 JS，无任何框架）
   实现交互：暗黑模式切换 / 平滑滚动锚点 / 简易留言框 /
            按钮文字切换（复制邮箱）/ 移动端菜单 / 回到顶部
   ============================================================ */

// 待复制的邮箱（可替换成你自己的邮箱）
const CONTACT_EMAIL = "example@bigc.edu.cn";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();       // 交互① 暗黑模式切换
  initMenu();        // 移动端菜单
  initMessage();     // 交互③ 简易留言框
  initEmailBtn();    // 交互② 按钮文字切换（复制邮箱）
  initSmoothScroll();// 平滑滚动（锚点跳转辅助）
});

/* ------------------------------------------------------------
   交互①：暗黑模式切换（含主题记忆 + 按钮文字切换）
   ------------------------------------------------------------ */
function initTheme() {
  const toggle = document.getElementById("themeToggle");

  // 读取上次保存的主题（localStorage），没有则默认亮色
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  updateThemeBtn(toggle);

  toggle.addEventListener("click", () => {
    const root = document.documentElement;
    const isDark = root.getAttribute("data-theme") === "dark";

    if (isDark) {
      root.removeAttribute("data-theme");        // 切回亮色
      localStorage.setItem("theme", "light");
    } else {
      root.setAttribute("data-theme", "dark");   // 切到暗黑
      localStorage.setItem("theme", "dark");
    }
    updateThemeBtn(toggle);
  });
}

// 按钮文字随主题切换：这是「按钮文字切换」交互之一
function updateThemeBtn(btn) {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "☀️ 亮色模式" : "🌙 暗黑模式";
}

/* ------------------------------------------------------------
   移动端汉堡菜单
   ------------------------------------------------------------ */
function initMenu() {
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("navMenu");

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  // 点击菜单项后自动收起
  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

/* ------------------------------------------------------------
   交互③：简易留言输入框（提交后立即渲染到列表）
   ------------------------------------------------------------ */
function initMessage() {
  const form = document.getElementById("messageForm");
  const nameInput = document.getElementById("nameInput");
  const msgInput = document.getElementById("msgInput");
  const list = document.getElementById("messageList");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // 阻止表单默认刷新页面

    const name = nameInput.value.trim() || "匿名访客";
    const text = msgInput.value.trim();
    if (!text) return; // 空内容不提交

    // 新建一条留言
    const li = document.createElement("li");
    li.className = "message-item";

    const head = document.createElement("div");
    head.innerHTML = `
      <span class="msg-name">${escapeHtml(name)}</span>
      <span class="msg-time">${formatTime(new Date())}</span>
    `;

    const body = document.createElement("p");
    body.className = "msg-text";
    body.textContent = text; // textContent 天然防 XSS

    li.appendChild(head);
    li.appendChild(body);
    list.prepend(li); // 新留言放最上面

    // 清空输入框
    nameInput.value = "";
    msgInput.value = "";
    msgInput.focus();
  });
}

// 简单转义，防止昵称里混入 HTML
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// 格式化时间：YYYY-MM-DD HH:mm
function formatTime(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/* ------------------------------------------------------------
   交互②：按钮文字切换（复制邮箱 → 已复制，2 秒后还原）
   ------------------------------------------------------------ */
function initEmailBtn() {
  const btn = document.getElementById("emailBtn");
  const original = btn.textContent;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch (err) {
      // 剪贴板 API 不可用时降级为旧方法
      const ta = document.createElement("textarea");
      ta.value = CONTACT_EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    // 按钮文字切换
    btn.textContent = "✅ 已复制";
    setTimeout(() => {
      btn.textContent = original;
    }, 2000);
  });
}

/* ------------------------------------------------------------
   平滑滚动：CSS 已设 scroll-behavior:smooth，
   这里额外处理导航链接的滚动偏移（避免被吸顶导航遮挡）
   ------------------------------------------------------------ */
function initSmoothScroll() {
  const nav = document.getElementById("navbar");
  const navHeight = nav ? nav.offsetHeight : 0;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}
