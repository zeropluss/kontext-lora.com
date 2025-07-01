// 页面加载完成后执行的函数
document.addEventListener('DOMContentLoaded', function() {
    console.log('Flux Kontext Lora 网站已加载完成'); // 中文注释：网站加载日志
    
    // 初始化所有功能
    initSmoothScrolling();
    initIframeOptimization();
    initPerformanceOptimization();
    initAccessibility();
    initAnalytics();
});

// 平滑滚动功能优化
function initSmoothScrolling() {
    // 获取所有导航链接
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // 阻止默认跳转行为
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // 计算目标位置，考虑固定导航栏高度
                const offsetTop = targetElement.offsetTop - 80;
                
                // 平滑滚动到目标位置
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // 添加活跃状态指示
                updateActiveNavLink(this);
            }
        });
    });
}

// 更新活跃导航链接状态
function updateActiveNavLink(activeLink) {
    // 移除所有活跃状态
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // 添加当前活跃状态
    activeLink.classList.add('active');
}

// iframe优化功能
function initIframeOptimization() {
    const iframe = document.querySelector('.iframe-container iframe');
    
    if (iframe) {
        // 添加加载状态指示器
        createLoadingIndicator(iframe);
        
        // iframe加载完成事件
        iframe.addEventListener('load', function() {
            console.log('Flux Kontext Lora AI工具已加载完成'); // 中文注释：工具加载日志
            hideLoadingIndicator();
            
            // 添加加载成功的视觉反馈
            this.style.opacity = '0';
            setTimeout(() => {
                this.style.transition = 'opacity 0.5s ease';
                this.style.opacity = '1';
            }, 100);
        });
        
        // iframe错误处理
        iframe.addEventListener('error', function() {
            console.error('iframe加载失败'); // 中文注释：错误日志
            showIframeError();
        });
        
        // 响应式iframe尺寸调整
        window.addEventListener('resize', function() {
            adjustIframeSize();
        });
        
        // 初始调整iframe尺寸
        adjustIframeSize();
    }
}

// 创建加载指示器
function createLoadingIndicator(iframe) {
    const container = iframe.parentElement;
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'iframe-loading';
    loadingDiv.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Loading Flux Kontext Lora AI Tool...</p>
    `;
    
    // 添加加载样式
    const style = document.createElement('style');
    style.textContent = `
        .iframe-loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            z-index: 10;
        }
        
        .loading-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #f3f3f3;
            border-top: 4px solid #667eea;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 1rem;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    container.style.position = 'relative';
    container.appendChild(loadingDiv);
}

// 隐藏加载指示器
function hideLoadingIndicator() {
    const loadingDiv = document.querySelector('.iframe-loading');
    if (loadingDiv) {
        loadingDiv.style.opacity = '0';
        setTimeout(() => {
            loadingDiv.remove();
        }, 500);
    }
}

// 显示iframe错误信息
function showIframeError() {
    const container = document.querySelector('.iframe-container');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'iframe-error';
    errorDiv.innerHTML = `
        <h3>Unable to load AI Tool</h3>
        <p>Please try refreshing the page or visit the tool directly:</p>
        <a href="https://kontext-community-flux-1-kontext-portrait.hf.space" target="_blank" class="error-link">
            Open Flux Kontext Lora Tool
        </a>
    `;
    
    // 添加错误样式
    const style = document.createElement('style');
    style.textContent = `
        .iframe-error {
            text-align: center;
            padding: 2rem;
            background: #fee;
            border: 1px solid #fcc;
            border-radius: 10px;
            color: #c33;
        }
        
        .error-link {
            display: inline-block;
            margin-top: 1rem;
            padding: 0.5rem 1rem;
            background: #667eea;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: background 0.3s ease;
        }
        
        .error-link:hover {
            background: #5a67d8;
        }
    `;
    document.head.appendChild(style);
    
    container.appendChild(errorDiv);
}

// 调整iframe尺寸
function adjustIframeSize() {
    const iframe = document.querySelector('.iframe-container iframe');
    if (iframe) {
        const container = iframe.parentElement;
        const containerWidth = container.offsetWidth - 64; // 减去padding
        
        if (window.innerWidth <= 768) {
            // 移动端适配
            iframe.style.width = '100%';
            iframe.style.height = '300px';
        } else if (window.innerWidth <= 1024) {
            // 平板端适配
            iframe.style.width = Math.min(containerWidth, 700) + 'px';
            iframe.style.height = '400px';
        } else {
            // 桌面端
            iframe.style.width = '850px';
            iframe.style.height = '450px';
        }
    }
}

// 性能优化功能
function initPerformanceOptimization() {
    // 图片懒加载（如果有图片）
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // 预加载关键资源
    preloadCriticalResources();
    
    // 监控页面性能
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('页面加载性能数据:', {
                    'DNS查询': perfData.domainLookupEnd - perfData.domainLookupStart,
                    'TCP连接': perfData.connectEnd - perfData.connectStart,
                    '页面加载': perfData.loadEventEnd - perfData.navigationStart,
                    'DOM构建': perfData.domContentLoadedEventEnd - perfData.navigationStart
                }); // 中文注释：性能监控日志
            }, 0);
        });
    }
}

// 预加载关键资源
function preloadCriticalResources() {
    // 预加载iframe资源
    const link = document.createElement('link');
    link.rel = 'dns-prefetch';
    link.href = '//kontext-community-flux-1-kontext-portrait.hf.space';
    document.head.appendChild(link);
}

// 无障碍功能初始化
function initAccessibility() {
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // 添加键盘导航样式
    const style = document.createElement('style');
    style.textContent = `
        .keyboard-navigation *:focus {
            outline: 2px solid #667eea;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
    
    // 为iframe添加可访问性属性
    const iframe = document.querySelector('iframe');
    if (iframe && !iframe.hasAttribute('title')) {
        iframe.setAttribute('title', 'Flux Kontext Lora AI Image Generation Tool');
    }
}

// 简单的分析功能
function initAnalytics() {
    // 跟踪用户交互
    document.addEventListener('click', function(e) {
        if (e.target.matches('.cta-button')) {
            console.log('用户点击了CTA按钮'); // 中文注释：用户行为跟踪
        }
        
        if (e.target.matches('.nav-links a')) {
            console.log('用户导航到:', e.target.textContent); // 中文注释：导航跟踪
        }
    });
    
    // 跟踪滚动深度
    let maxScrollDepth = 0;
    window.addEventListener('scroll', function() {
        const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollDepth > maxScrollDepth) {
            maxScrollDepth = scrollDepth;
            if (maxScrollDepth % 25 === 0) {
                console.log('用户滚动深度:', maxScrollDepth + '%'); // 中文注释：滚动深度跟踪
            }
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

// 导出功能（如果需要在其他地方使用）
window.FluxKontextLora = {
    adjustIframeSize,
    updateActiveNavLink,
    debounce,
    throttle
}; 