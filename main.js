// 全局变量
let navToggle, navMenu, modal, bookingForm;

// 响应式导航栏功能
function toggleNav() {
    if (navMenu && navToggle) {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    }
}

// 关闭导航菜单
function closeNav() {
    if (navMenu && navToggle) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
}

// 预订功能
function bookNow() {
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // 防止背景滚动
    }
}

// 关闭模态框
function closeModal() {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // 恢复背景滚动
    }
}

// 表单提交处理
function handleFormSubmit(event) {
    event.preventDefault();
    
    if (!bookingForm) return;
    
    // 获取表单数据
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData);
    
    // 这里可以添加表单验证
    if (!data.name || !data.email) {
        alert('请填写姓名和邮箱');
        return;
    }
    
    // 模拟表单提交
    console.log('表单数据:', data);
    
    // 显示成功消息
    alert('感谢您的咨询！我们会尽快与您联系。');
    
    // 重置表单并关闭模态框
    bookingForm.reset();
    closeModal();
}

// 平滑滚动到锚点
function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// 导航链接点击处理
function handleNavLinkClick(event) {
    const href = event.target.getAttribute('href');
    
    // 如果是内部链接（以#开头），阻止默认行为并平滑滚动
    if (href && href.startsWith('#')) {
        event.preventDefault();
        const targetId = href.substring(1);
        smoothScrollTo(targetId);
        closeNav(); // 关闭移动端导航菜单
    }
}

// 点击模态框外部关闭
function handleModalClick(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// 键盘事件处理
function handleKeyPress(event) {
    // ESC键关闭模态框
    if (event.key === 'Escape') {
        if (modal && modal.style.display === 'block') {
            closeModal();
        }
        if (navMenu && navMenu.classList.contains('active')) {
            closeNav();
        }
    }
}

// 滚动时导航栏样式变化
function handleScroll() {
    const header = document.querySelector('.header');
    if (header && window.scrollY > 50) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else if (header) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
}

// 页面加载动画
function initPageAnimations() {
    // 创建 Intersection Observer 用于动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.service-card, .about-content, .contact-content, .service-section, .value-card, .team-member, .faq-item');
    animatedElements.forEach(el => observer.observe(el));
}

// 表单验证
function validateForm() {
    const inputs = document.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// 初始化函数
function init() {
    // 获取DOM元素
    navToggle = document.getElementById('nav-toggle');
    navMenu = document.getElementById('nav-menu');
    modal = document.getElementById('booking-modal');
    bookingForm = document.getElementById('booking-form');
    
    // 事件监听器
    if (navToggle) {
        navToggle.addEventListener('click', toggleNav);
    }
    
    // 导航链接点击事件
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // 模态框事件
    if (modal) {
        modal.addEventListener('click', handleModalClick);
    }
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleFormSubmit);
    }
    
    // 联系表单事件
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // 键盘事件
    document.addEventListener('keydown', handleKeyPress);
    
    // 滚动事件
    window.addEventListener('scroll', handleScroll);
    
    // 初始化页面动画
    initPageAnimations();
    
    // 页面加载完成后的处理
    window.addEventListener('load', () => {
        // 隐藏加载动画（如果有的话）
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.display = 'none';
        }
    });
}

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 优化的滚动处理
const optimizedScrollHandler = throttle(handleScroll, 16); // 约60fps
window.addEventListener('scroll', optimizedScrollHandler);

// 窗口大小改变时的处理
function handleResize() {
    // 如果窗口变大，关闭移动端导航菜单
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        closeNav();
    }
}

window.addEventListener('resize', debounce(handleResize, 250));

// 页面可见性API处理
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时关闭模态框和导航菜单
        closeModal();
        closeNav();
    }
});

// 初始化应用
document.addEventListener('DOMContentLoaded', init);

// 地图功能
function openMap() {
    // 这里可以集成Google Maps或其他地图服务
    const address = "123 Innovation Drive, Tech District, CA 90210";
    const encodedAddress = encodeURIComponent(address);
    const mapUrl = `https://maps.google.com/?q=${encodedAddress}`;
    window.open(mapUrl, '_blank');
}

// 联系表单处理
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 基本验证
    if (!data['first-name'] || !data['last-name'] || !data.email || !data.message) {
        alert('请填写所有必填字段');
        return;
    }
    
    // 模拟提交
    console.log('联系表单数据:', data);
    alert('感谢您的留言！我们会尽快回复您。');
    form.reset();
}

// 导出函数供HTML使用
window.bookNow = bookNow;
window.closeModal = closeModal;
window.openMap = openMap;
window.handleContactForm = handleContactForm; 