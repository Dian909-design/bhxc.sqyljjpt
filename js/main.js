// 全局悬浮按钮功能
const mainButton = document.querySelector('.main-button');
const buttonMenu = document.querySelector('.button-menu');

if (mainButton && buttonMenu) {
    mainButton.addEventListener('click', function() {
        buttonMenu.classList.toggle('show');
    });

    document.addEventListener('click', function(event) {
        if (!mainButton.contains(event.target) && !buttonMenu.contains(event.target)) {
            buttonMenu.classList.remove('show');
        }
    });
}

// 一键呼救功能
const emergencyButton = document.querySelector('.menu-button.emergency');
if (emergencyButton) {
    emergencyButton.addEventListener('click', function() {
        showEmergencyModal();
    });
}

// 快速上报功能
const reportButton = document.querySelector('.menu-button.report');
if (reportButton) {
    reportButton.addEventListener('click', function() {
        window.location.href = 'report.html';
    });
}

// 附近急救站导航功能
const navigateButton = document.querySelector('.menu-button.navigate');
if (navigateButton) {
    navigateButton.addEventListener('click', function() {
        window.location.href = 'medical.html';
    });
}

// 老年模式切换功能
const oldModeToggle = document.querySelector('a[href="#"]');
if (oldModeToggle) {
    oldModeToggle.addEventListener('click', function(e) {
        if (this.textContent.includes('老年模式')) {
            e.preventDefault();
            document.body.classList.toggle('old-mode');
            alert('已切换到老年模式');
        }
    });
}

// 搜索功能
const searchInputs = document.querySelectorAll('.search-input');
const searchBtns = document.querySelectorAll('.search-btn');

searchBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const searchTerm = searchInputs[index].value.trim();
        if (searchTerm) {
            alert(`正在搜索: ${searchTerm}`);
        } else {
            alert('请输入搜索内容');
        }
    });
});

searchInputs.forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const btn = this.nextElementSibling;
            if (btn && btn.classList.contains('search-btn')) {
                btn.click();
            }
        }
    });
});

// 定位切换功能
let currentLocationArea = '南区';
let locationDropdown = null;
let locationCurrent = null;
let locationSwitchBtn = null;

function initLocationSwitch() {
    locationDropdown = document.getElementById('locationDropdown');
    locationCurrent = document.getElementById('navLocation');
    locationSwitchBtn = document.getElementById('locationSwitchBtn');

    if (!locationDropdown || !locationCurrent || !locationSwitchBtn) return;

    locationCurrent.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleLocationDropdown();
    });

    locationSwitchBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleLocationDropdown();
    });

    document.addEventListener('click', function(e) {
        if (!locationDropdown.contains(e.target) && !locationCurrent.contains(e.target)) {
            closeLocationDropdown();
        }
    });

    document.querySelectorAll('.location-grid-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            selectLocation(this);
        });
    });

    document.querySelectorAll('.location-landmark-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            selectLocation(this);
        });
    });

    const confirmBtn = document.getElementById('confirmCustomLocation');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            const input = document.getElementById('customLocationInput');
            if (input) {
                const value = input.value.trim();
                if (value.length < 2) {
                    showLocationError('位置描述至少2个字符');
                    return;
                }
                if (value.length > 50) {
                    showLocationError('位置描述最多50个字符');
                    return;
                }
                confirmCustomLocation(value);
            }
        });
    }

    const customInput = document.getElementById('customLocationInput');
    if (customInput) {
        customInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                confirmBtn.click();
            }
        });
        customInput.addEventListener('input', function() {
            hideLocationError();
        });
    }
}

function toggleLocationDropdown() {
    if (locationDropdown.classList.contains('show')) {
        closeLocationDropdown();
    } else {
        openLocationDropdown();
    }
}

function openLocationDropdown() {
    locationDropdown.classList.add('show');
    locationSwitchBtn.style.backgroundColor = '#61BFAD';
    locationSwitchBtn.style.color = '#ffffff';
}

function closeLocationDropdown() {
    locationDropdown.classList.remove('show');
    locationSwitchBtn.style.backgroundColor = '';
    locationSwitchBtn.style.color = '';
}

function showLocationError(message) {
    const errorEl = document.getElementById('locationError');
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }
}

function hideLocationError() {
    const errorEl = document.getElementById('locationError');
    if (errorEl) {
        errorEl.style.display = 'none';
    }
}

function selectLocation(item) {
    const locationName = item.dataset.full;
    const locationArea = item.dataset.location;

    if (!locationName) return;

    document.querySelectorAll('.location-grid-item').forEach(i => i.classList.remove('selected'));
    document.querySelectorAll('.location-landmark-item').forEach(i => i.classList.remove('selected'));
    item.classList.add('selected');

    locationCurrent.textContent = locationName;
    currentLocationArea = locationArea;

    localStorage.setItem('userSelectedLocation', JSON.stringify({
        area: locationArea,
        fullName: locationName,
        timestamp: Date.now()
    }));

    showLocationChangeToast(`已切换至：${locationName}`);

    closeLocationDropdown();
}

function confirmCustomLocation(value) {
    const fullName = `碧湖新城·${value}`;

    document.querySelectorAll('.location-grid-item').forEach(i => i.classList.remove('selected'));
    document.querySelectorAll('.location-landmark-item').forEach(i => i.classList.remove('selected'));

    locationCurrent.textContent = fullName;
    currentLocationArea = value;

    localStorage.setItem('userSelectedLocation', JSON.stringify({
        area: value,
        fullName: fullName,
        timestamp: Date.now(),
        isCustom: true
    }));

    showLocationChangeToast(`已切换至：${fullName}`);

    hideLocationError();
    closeLocationDropdown();
}

function showLocationChangeToast(message) {
    const existingToast = document.querySelector('.location-toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'location-toast';
    toast.innerHTML = `
        <span class="toast-icon">📍</span>
        <span class="toast-message">${message}</span>
    `;
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: toastSlideIn 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes toastSlideIn {
            from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .location-toast .toast-icon { font-size: 18px; }
        .location-toast .toast-message { font-size: 14px; font-weight: 500; }
    `;
    document.head.appendChild(style);

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function loadSavedLocation() {
    try {
        const saved = localStorage.getItem('userSelectedLocation');
        if (saved) {
            const locationData = JSON.parse(saved);
            if (locationData && locationData.fullName && locationCurrent) {
                locationCurrent.textContent = locationData.fullName;
                currentLocationArea = locationData.area || locationData.area;

                document.querySelectorAll('.location-grid-item').forEach(item => {
                    item.classList.remove('selected');
                    if (item.dataset.location === locationData.area) {
                        item.classList.add('selected');
                    }
                });
                document.querySelectorAll('.location-landmark-item').forEach(item => {
                    item.classList.remove('selected');
                    if (item.dataset.location === locationData.area) {
                        item.classList.add('selected');
                    }
                });
            }
        }
    } catch (e) {
        console.warn('加载保存的定位失败:', e);
    }
}

// ========== 一键呼救功能 ==========
let currentPosition = null;
let emergencyModal = null;
let locationDisplay = null;
let currentLocationEl = null;

function showEmergencyModal() {
    emergencyModal = document.getElementById('emergencyModal');
    locationDisplay = document.getElementById('locationDisplay');
    currentLocationEl = document.getElementById('currentLocation');

    if (emergencyModal) {
        emergencyModal.classList.add('show');
        getLocation();
    }
}

function closeEmergencyModal() {
    if (emergencyModal) {
        emergencyModal.classList.remove('show');
    }
}

function getLocation() {
    if (!currentLocationEl) return;

    currentLocationEl.innerHTML = '<span class="location-loading"><span class="location-spinner"></span>正在获取定位...</span>';
    currentLocationEl.classList.remove('error');

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                currentPosition = { lat, lng };

                const locationName = `碧湖新城·南区 (${lat.toFixed(6)}, ${lng.toFixed(6)})`;
                currentLocationEl.textContent = locationName;

                localStorage.setItem('userLocation', JSON.stringify({
                    lat,
                    lng,
                    address: '碧湖新城·南区',
                    timestamp: Date.now()
                }));
            },
            function(error) {
                let errorMsg = '定位获取失败';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMsg = '定位权限被拒绝，请在浏览器设置中开启定位权限';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMsg = '无法获取当前位置，请检查网络连接';
                        break;
                    case error.TIMEOUT:
                        errorMsg = '定位请求超时，请重试';
                        break;
                }

                currentLocationEl.innerHTML = `<span class="location-value error">${errorMsg}</span><br><span style="font-size:13px;color:#64748b">使用默认位置：碧湖新城·南区</span>`;
                currentLocationEl.classList.add('error');

                currentPosition = {
                    lat: 30.001,
                    lng: 120.002,
                    address: '碧湖新城·南区（默认位置）'
                };
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    } else {
        currentLocationEl.innerHTML = '<span class="location-value error">浏览器不支持定位功能</span><br><span style="font-size:13px;color:#64748b">使用默认位置：碧湖新城·南区</span>';
        currentLocationEl.classList.add('error');

        currentPosition = {
            lat: 30.001,
            lng: 120.002,
            address: '碧湖新城·南区（默认位置）'
        };
    }
}

function confirmEmergencyCall() {
    const confirmBtn = document.getElementById('confirmEmergencyBtn');
    const modalBody = document.querySelector('.emergency-modal .modal-body');

    confirmBtn.disabled = true;
    confirmBtn.textContent = '正在拨打...';

    const locationInfo = currentPosition ? currentPosition.address : '碧湖新城·南区';

    setTimeout(function() {
        const modalContent = document.querySelector('.emergency-modal');
        modalBody.innerHTML = `
            <div class="emergency-success">
                <div class="success-icon">✓</div>
                <h4>呼救成功！</h4>
                <p>已为您拨打120急救电话</p>
                <p style="margin-top:10px;">您的位置信息已发送：<br>${locationInfo}</p>
                <p style="margin-top:10px;">社区物业和紧急联系人已收到通知</p>
            </div>
        `;

        confirmBtn.textContent = '关闭';
        confirmBtn.disabled = false;
        confirmBtn.onclick = function() {
            closeEmergencyModal();
            resetEmergencyModal();
        };

        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200]);
        }
    }, 2000);
}

function resetEmergencyModal() {
    const modalBody = document.querySelector('.emergency-modal .modal-body');
    const modalFooter = document.querySelector('.emergency-modal .modal-footer');
    const modalHeader = document.querySelector('.emergency-modal .modal-header h3');

    if (modalBody) {
        modalBody.innerHTML = `
            <div class="emergency-warning">
                <span class="warning-icon">🚨</span>
                <p>您即将发起紧急呼救</p>
            </div>
            <div class="location-info-display" id="locationDisplay">
                <p class="location-label">📍 当前定位</p>
                <p class="location-value" id="currentLocation">正在获取定位...</p>
                <button class="retry-location-btn" id="retryLocationBtn">重新获取定位</button>
            </div>
            <div class="emergency-note">
                <p>确认后将自动：</p>
                <ul>
                    <li>拨打120急救电话</li>
                    <li>发送您的位置信息至急救中心</li>
                    <li>通知社区物业医疗值班室</li>
                    <li>通知您的紧急联系人</li>
                </ul>
            </div>
        `;
    }

    if (modalFooter) {
        modalFooter.innerHTML = `
            <button class="cancel-btn" id="emergencyCancelBtn">取消</button>
            <button class="confirm-emergency-btn" id="confirmEmergencyBtn">确认呼救</button>
        `;
    }

    if (modalHeader) {
        modalHeader.innerHTML = '⚠️ 紧急呼救确认';
    }

    document.getElementById('confirmEmergencyBtn').addEventListener('click', confirmEmergencyCall);
    document.getElementById('emergencyCancelBtn').addEventListener('click', function() {
        closeEmergencyModal();
        resetEmergencyModal();
    });
    document.getElementById('retryLocationBtn').addEventListener('click', getLocation);
}

document.addEventListener('DOMContentLoaded', function() {
    initLocationSwitch();
    loadSavedLocation();

    const emergencyCallBtn = document.getElementById('emergencyCallBtn');
    if (emergencyCallBtn) {
        emergencyCallBtn.addEventListener('click', showEmergencyModal);
    }

    const modalClose = document.getElementById('emergencyModalClose');
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            closeEmergencyModal();
            resetEmergencyModal();
        });
    }

    const cancelBtn = document.getElementById('emergencyCancelBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            closeEmergencyModal();
            resetEmergencyModal();
        });
    }

    const confirmBtn = document.getElementById('confirmEmergencyBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', confirmEmergencyCall);
    }

    const retryLocationBtn = document.getElementById('retryLocationBtn');
    if (retryLocationBtn) {
        retryLocationBtn.addEventListener('click', getLocation);
    }

    const emergencyModalEl = document.getElementById('emergencyModal');
    if (emergencyModalEl) {
        emergencyModalEl.addEventListener('click', function(e) {
            if (e.target === emergencyModalEl) {
                closeEmergencyModal();
                resetEmergencyModal();
            }
        });
    }
});

// 地图初始化
function initMap() {
    const mapElement = document.getElementById('map');
    if (mapElement) {
        // 显示加载状态
        mapElement.innerHTML = `
            <div class="map-loading">
                <div class="map-loading-spinner"></div>
                <p>地图加载中...</p>
            </div>
        `;

        // 模拟地图加载延迟
        setTimeout(() => {
            try {
                // 创建地图实例
                const map = new BMap.Map('map');
                
                // 设置中心点（碧湖新城的大致位置）
                const point = new BMap.Point(120.155078, 30.274085);
                map.centerAndZoom(point, 15);
                
                // 添加控件
                map.addControl(new BMap.NavigationControl());
                map.addControl(new BMap.ScaleControl());
                map.addControl(new BMap.OverviewMapControl());
                
                // 启用滚轮缩放
                map.enableScrollWheelZoom(true);
                
                // 添加医疗资源标记
                const medicalResources = [
                    {
                        name: '碧湖新城卫生服务站',
                        location: new BMap.Point(120.155078, 30.274085),
                        type: 'emergency',
                        address: '碧湖新城南区1号楼'
                    },
                    {
                        name: 'AED设备',
                        location: new BMap.Point(120.156078, 30.275085),
                        type: 'aed',
                        address: '碧湖新城会所一层'
                    },
                    {
                        name: '24小时药店',
                        location: new BMap.Point(120.154078, 30.273085),
                        type: 'pharmacy',
                        address: '碧湖新城北门旁'
                    }
                ];
                
                // 添加标记
                medicalResources.forEach(resource => {
                    const marker = new BMap.Marker(resource.location);
                    map.addOverlay(marker);
                    
                    // 添加信息窗口
                    const infoWindow = new BMap.InfoWindow(`
                        <div style="padding: 10px;">
                            <h4>${resource.name}</h4>
                            <p>地址: ${resource.address}</p>
                            <button onclick="navigateTo(${resource.location.lng}, ${resource.location.lat})" style="margin-top: 10px; padding: 5px 10px; background: #61BFAD; color: white; border: none; border-radius: 4px; cursor: pointer;">导航</button>
                        </div>
                    `);
                    
                    marker.addEventListener('click', function() {
                        this.openInfoWindow(infoWindow);
                    });
                });
                
                // 添加当前位置标记
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(function(position) {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        const userPoint = new BMap.Point(lng, lat);
                        
                        // 添加用户位置标记
                        const userMarker = new BMap.Marker(userPoint);
                        userMarker.setIcon(new BMap.Icon('https://api.map.baidu.com/library/MarkerClusterer/1.2/examples/images/heart.png', new BMap.Size(20, 20)));
                        map.addOverlay(userMarker);
                        
                        // 显示用户位置信息
                        const userInfoWindow = new BMap.InfoWindow(`
                            <div style="padding: 10px;">
                                <h4>当前位置</h4>
                                <p>您的位置: ${lat.toFixed(6)}, ${lng.toFixed(6)}</p>
                            </div>
                        `);
                        
                        userMarker.addEventListener('click', function() {
                            this.openInfoWindow(userInfoWindow);
                        });
                    });
                }
                
                // 地图加载完成
                mapElement.classList.add('map-loaded');
            } catch (error) {
                console.error('地图加载失败:', error);
                mapElement.innerHTML = `
                    <div class="map-error">
                        <p>地图加载失败，请刷新页面重试</p>
                        <button onclick="initMap()" style="margin-top: 10px; padding: 5px 10px; background: #61BFAD; color: white; border: none; border-radius: 4px; cursor: pointer;">重新加载</button>
                    </div>
                `;
            }
        }, 1000);
    }
}

// 导航到指定位置
function navigateTo(lng, lat) {
    const url = `https://api.map.baidu.com/marker?location=${lat},${lng}&title=目标位置&content=导航目标&output=html&src=webapp.baidu.openAPIdemo`;
    window.open(url, '_blank');
}

// 社区公告数据
const communityAnnouncements = [
    "碧湖新城卫生服务站今日疫苗库存充足",
    "本周六物业开展CPR培训，欢迎参加",
    "社区AED设备已更新，新增3个点位",
    "夏季高温预警，请注意防暑降温",
    "社区医疗服务站将于本周日免费义诊",
    "老年人健康体检开始预约，名额有限",
    "儿童疫苗接种时间调整通知",
    "社区急救志愿者招募中"
];

// 急救要闻数据
const emergencyNews = [
    "社区AED新增点位通知",
    "物业开展心肺复苏训练",
    "夏季溺水急救知识普及",
    "高温天气心血管疾病预防",
    "社区急救演练圆满结束"
];

// 附近活动数据
const nearbyActivities = [
    "夏季中暑急救培训报名",
    "老年常见急症预防讲座",
    "儿童安全急救知识课堂",
    "家庭急救包使用培训",
    "社区急救技能比赛"
];

// 动态更新社区公告
function updateCommunityAnnouncements() {
    const announcementContainer = document.querySelector('.announcement-scroll ul');
    if (announcementContainer) {
        announcementContainer.innerHTML = '';
        
        communityAnnouncements.forEach((announcement, index) => {
            const li = document.createElement('li');
            li.textContent = announcement;
            li.style.animationDelay = `${index * 0.1}s`;
            announcementContainer.appendChild(li);
        });
    }
}

// 动态更新急救要闻
function updateEmergencyNews() {
    const newsContainer = document.querySelector('.news ul');
    if (newsContainer) {
        // 清空现有内容，保留"查看更多"链接
        const viewMoreLink = newsContainer.querySelector('a');
        newsContainer.innerHTML = '';
        
        emergencyNews.slice(0, 2).forEach(news => {
            const li = document.createElement('li');
            li.textContent = news;
            newsContainer.appendChild(li);
        });
        
        // 添加查看更多链接
        if (viewMoreLink) {
            const li = document.createElement('li');
            li.appendChild(viewMoreLink);
            newsContainer.appendChild(li);
        }
    }
}

// 动态更新附近活动
function updateNearbyActivities() {
    const activitiesContainer = document.querySelector('.activities ul');
    if (activitiesContainer) {
        // 清空现有内容，保留"查看更多"链接
        const viewMoreLink = activitiesContainer.querySelector('a');
        activitiesContainer.innerHTML = '';
        
        nearbyActivities.slice(0, 2).forEach(activity => {
            const li = document.createElement('li');
            li.textContent = activity;
            activitiesContainer.appendChild(li);
        });
        
        // 添加查看更多链接
        if (viewMoreLink) {
            const li = document.createElement('li');
            li.appendChild(viewMoreLink);
            activitiesContainer.appendChild(li);
        }
    }
}

// 初始化动态内容
function initDynamicContent() {
    updateCommunityAnnouncements();
    updateEmergencyNews();
    updateNearbyActivities();
    
    // 添加内容刷新机制
    setInterval(() => {
        // 随机更新公告顺序
        shuffleArray(communityAnnouncements);
        shuffleArray(emergencyNews);
        shuffleArray(nearbyActivities);
        
        updateCommunityAnnouncements();
        updateEmergencyNews();
        updateNearbyActivities();
    }, 30000); // 每30秒更新一次
}

// 随机打乱数组
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initDynamicContent();
});

// 可编辑FAQ功能
let faqData = [];
let editedFaqData = [];
let isEditMode = false;

function initEditableFaq() {
    loadFaqData();
    setupEditFaqEventListeners();
}

function loadFaqData() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqData = [];
    
    faqItems.forEach((item, index) => {
        const title = item.querySelector('h4')?.textContent || '';
        const content = item.querySelector('p')?.textContent || '';
        
        faqData.push({
            id: item.dataset.faqId || (index + 1),
            title: title,
            content: content
        });
    });
}

function setupEditFaqEventListeners() {
    const editBtn = document.getElementById('editFaqBtn');
    const modal = document.getElementById('editFaqModal');
    const closeBtn = document.getElementById('editFaqModalClose');
    const cancelBtn = document.getElementById('cancelEditBtn');
    const saveBtn = document.getElementById('saveFaqBtn');
    const addBtn = document.getElementById('addFaqBtn');
    
    if (editBtn) {
        editBtn.addEventListener('click', openEditModal);
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeEditModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeEditModal);
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveFaqChanges);
    }
    
    if (addBtn) {
        addBtn.addEventListener('click', addNewFaqItem);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeEditModal();
            }
        });
    }
    
    setupToolbarCommands();
    setupKeyboardShortcuts();
}

function openEditModal() {
    const modal = document.getElementById('editFaqModal');
    const faqList = document.getElementById('editFaqList');
    
    if (!modal || !faqList) return;
    
    editedFaqData = JSON.parse(JSON.stringify(faqData));
    
    renderFaqEditList();
    
    modal.classList.add('show');
    isEditMode = true;
    
    setTimeout(() => {
        const firstInput = faqList.querySelector('input');
        if (firstInput) {
            firstInput.focus();
        }
    }, 100);
}

function closeEditModal() {
    const modal = document.getElementById('editFaqModal');
    
    if (modal) {
        modal.classList.remove('show');
        isEditMode = false;
    }
}

function renderFaqEditList() {
    const faqList = document.getElementById('editFaqList');
    if (!faqList) return;
    
    faqList.innerHTML = '';
    
    editedFaqData.forEach((faq, index) => {
        const faqItem = createFaqEditItem(faq, index);
        faqList.appendChild(faqItem);
    });
}

function createFaqEditItem(faq, index) {
    const div = document.createElement('div');
    div.className = 'edit-faq-item';
    div.dataset.index = index;
    
    div.innerHTML = `
        <span class="faq-item-number">问题 ${index + 1}</span>
        <button type="button" class="delete-faq-btn" title="删除此问题">×</button>
        <div class="faq-edit-field">
            <label for="faq-title-${index}">问题标题</label>
            <input 
                type="text" 
                id="faq-title-${index}" 
                class="faq-title-input" 
                value="${escapeHtml(faq.title)}"
                placeholder="请输入问题标题"
                maxlength="100"
                required
            >
        </div>
        <div class="faq-edit-field">
            <label for="faq-content-${index}">问题内容</label>
            <div 
                class="faq-content-editor" 
                id="faq-content-${index}" 
                contenteditable="true"
                data-placeholder="请输入问题内容"
            >${escapeHtml(faq.content)}</div>
        </div>
    `;
    
    const deleteBtn = div.querySelector('.delete-faq-btn');
    deleteBtn.addEventListener('click', () => deleteFaqItem(index));
    
    const titleInput = div.querySelector('.faq-title-input');
    titleInput.addEventListener('input', (e) => {
        editedFaqData[index].title = e.target.value;
        validateInput(titleInput);
    });
    
    const contentEditor = div.querySelector('.faq-content-editor');
    contentEditor.addEventListener('input', (e) => {
        editedFaqData[index].content = e.target.textContent;
    });
    
    contentEditor.addEventListener('focus', function() {
        if (!this.textContent.trim()) {
            this.classList.add('placeholder');
        }
    });
    
    contentEditor.addEventListener('blur', function() {
        if (!this.textContent.trim()) {
            this.classList.add('placeholder');
        } else {
            this.classList.remove('placeholder');
        }
    });
    
    return div;
}

function addNewFaqItem() {
    const newFaq = {
        id: Date.now(),
        title: '',
        content: ''
    };
    
    editedFaqData.push(newFaq);
    renderFaqEditList();
    
    const faqList = document.getElementById('editFaqList');
    const lastItem = faqList.lastElementChild;
    
    if (lastItem) {
        const titleInput = lastItem.querySelector('.faq-title-input');
        if (titleInput) {
            setTimeout(() => titleInput.focus(), 100);
        }
    }
}

function deleteFaqItem(index) {
    if (editedFaqData.length <= 1) {
        showToast('至少需要保留一个问题', 'warning');
        return;
    }
    
    if (confirm('确定要删除这个问题吗？')) {
        editedFaqData.splice(index, 1);
        renderFaqEditList();
        showToast('已删除问题', 'info');
    }
}

function validateInput(input) {
    const value = input.value.trim();
    
    if (!value) {
        input.style.borderColor = '#ef4444';
        input.setAttribute('data-valid', 'false');
        return false;
    } else {
        input.style.borderColor = '#10b981';
        input.setAttribute('data-valid', 'true');
        return true;
    }
}

function validateAllInputs() {
    const inputs = document.querySelectorAll('.faq-title-input');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function saveFaqChanges() {
    if (!validateAllInputs()) {
        showToast('请填写所有问题标题', 'warning');
        return;
    }
    
    const loadingOverlay = document.getElementById('editLoadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.classList.add('show');
    }
    
    setTimeout(() => {
        faqData = JSON.parse(JSON.stringify(editedFaqData));
        
        updateFaqDisplay();
        
        localStorage.setItem('faqData', JSON.stringify(faqData));
        
        if (loadingOverlay) {
            loadingOverlay.classList.remove('show');
        }
        
        closeEditModal();
        
        showToast('保存成功！', 'success');
        
    }, 1000);
}

function updateFaqDisplay() {
    const faqItemsContainer = document.getElementById('faqItems');
    if (!faqItemsContainer) return;
    
    faqItemsContainer.innerHTML = '';
    
    faqData.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.dataset.faqId = faq.id;
        
        faqItem.innerHTML = `
            <h4>${escapeHtml(faq.title)}</h4>
            <p>${escapeHtml(faq.content)}</p>
        `;
        
        faqItem.style.animation = 'fadeInUp 0.3s ease';
        faqItemsContainer.appendChild(faqItem);
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

function setupToolbarCommands() {
    const toolbarBtns = document.querySelectorAll('.toolbar-btn');
    
    toolbarBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const command = this.dataset.command;
            const value = this.dataset.value;
            
            if (command) {
                executeCommand(command, value);
                
                const activeEditor = document.querySelector('.faq-content-editor:focus');
                if (activeEditor) {
                    activeEditor.focus();
                }
            }
        });
    });
}

function executeCommand(command, value) {
    if (command === 'formatBlock' && value) {
        document.execCommand('formatBlock', false, value);
    } else if (command) {
        document.execCommand(command, false, null);
    }
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if (!isEditMode) return;
        
        if (e.ctrlKey || e.metaKey) {
            switch(e.key.toLowerCase()) {
                case 'b':
                    e.preventDefault();
                    executeCommand('bold');
                    break;
                case 'i':
                    e.preventDefault();
                    executeCommand('italic');
                    break;
                case 'u':
                    e.preventDefault();
                    executeCommand('underline');
                    break;
                case 's':
                    e.preventDefault();
                    saveFaqChanges();
                    break;
            }
        }
        
        if (e.key === 'Escape') {
            closeEditModal();
        }
    });
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('saveSuccessToast');
    if (!toast) return;
    
    const icon = toast.querySelector('.toast-icon');
    const msg = toast.querySelector('.toast-message');
    
    if (icon && msg) {
        switch(type) {
            case 'success':
                toast.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                icon.textContent = '✓';
                break;
            case 'warning':
                toast.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
                icon.textContent = '⚠';
                break;
            case 'error':
                toast.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                icon.textContent = '✕';
                break;
            case 'info':
                toast.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
                icon.textContent = 'ℹ';
                break;
        }
        
        msg.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function loadSavedFaqData() {
    try {
        const saved = localStorage.getItem('faqData');
        if (saved) {
            faqData = JSON.parse(saved);
            updateFaqDisplay();
        }
    } catch (e) {
        console.warn('加载保存的FAQ数据失败:', e);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initEditableFaq();
    loadSavedFaqData();
});

initMap();