// التنقل بين الصفحات بانتقالات ناعمة
function switchTab(tabId) {
  const pages = document.querySelectorAll('.tab-page');
  const links = document.querySelectorAll('.nav-link');

  links.forEach(link => link.classList.remove('active'));
  pages.forEach(page => page.classList.remove('active'));

  setTimeout(() => {
    const activePage = document.getElementById(`tab-${tabId}`);
    if (activePage) activePage.classList.add('active');
  }, 50);

  const activeLink = document.getElementById(`nav-${tabId}`);
  if (activeLink) activeLink.classList.add('active');
}

// فتح وإغلاق النوافذ (Modals)
function openModal(id) {
  document.getElementById(id).classList.add('active');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

// معالجة وتسجيل الدخول وتعيين الصلاحيات
function handleLoginSubmit(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value;
  
  closeModal('loginModal');
  
  // فحص تلقائي لبراعة الصلاحية
  if (email.includes('admin')) {
    applyUserRole('admin', 'حساب مدير النظام');
  } else if (email.includes('staff')) {
    applyUserRole('staff', 'حساب موظف معتمد');
  } else {
    applyUserRole('user', 'حساب عميل / مستخدم');
  }
}

// تطبيق إظهار/إخفاء لوحات الصلاحية
function applyUserRole(role, label) {
  const staffLinks = document.querySelectorAll('.staff-only');
  const adminLinks = document.querySelectorAll('.admin-only');

  staffLinks.forEach(el => el.style.display = 'none');
  adminLinks.forEach(el => el.style.display = 'none');

  if (role === 'staff') {
    staffLinks.forEach(el => el.style.display = 'inline-block');
  } else if (role === 'admin') {
    staffLinks.forEach(el => el.style.display = 'inline-block');
    adminLinks.forEach(el => el.style.display = 'inline-block');
  }

  document.getElementById('userStatusBtn').innerHTML = `<i class="fa-solid fa-user-check"></i> ${label}`;
  alert(`تم تسجيل الدخول بنجاح كـ: (${label}) في ALFares Website`);
}

function loginSocial(platform) {
  closeModal('loginModal');
  alert(`تم الربط وتسجيل الدخول عبر منصة: ${platform}`);
}

function handleResetPass(event) {
  event.preventDefault();
  closeModal('forgotModal');
  alert('تم إرسال رابط استعادة كلمة السر إلى حسابك بنجاح.');
}

// رفع المشاريع والأعمال
function handleFileUpload(event) {
  event.preventDefault();
  alert('تم رفع ملف المشروع بنجاح إلى منصة ALFares Website، وسيقوم الموظف المختص بمراجعته.');
}

// خيار الشات والتحدث مع موظف
function toggleChatBox() {
  document.getElementById('chatBox').classList.toggle('active');
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  if (input.value.trim() !== "") {
    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.innerText = input.value;
    chatMessages.appendChild(userMsg);

    input.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const reply = document.createElement('div');
      reply.className = 'msg system';
      reply.innerText = "شكراً لتواصلك! قام موظف الدعم باستلام رسالتك وسيرد عليك فوراً.";
      chatMessages.appendChild(reply);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
  }
}

// تغيير اللغات
function changeLanguage(lang) {
  document.documentElement.lang = lang;
  if (lang === 'ar') {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
}