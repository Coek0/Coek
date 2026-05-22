// 健身房会员管理系统 JavaScript

// 全局数据和状态
let gymData = {
    members: [
        {
            member_id: "demo-member-001",
            name: "张三",
            gender: "男",
            phone: "13800138001",
            birthday: "1990-01-01",
            id_card: "110101199001011234",
            address: "北京市朝阳区xxx街道xxx号",
            join_date: "2024-01-01",
            member_type: "高级会员",
            expiry_date: "2025-01-01",
            member_source: "朋友推荐",
            emergency_contact: "李女士 - 13900139001",
            height: 175,
            weight: 70,
            health_notes: "无特殊疾病史，适合各项运动",
            notes: "会员性格开朗，积极参与团体课程",
            is_active: true,
            violation_count: 0
        },
        {
            member_id: "demo-member-002",
            name: "李四",
            gender: "女",
            phone: "13800138002",
            birthday: "1992-05-15",
            id_card: "110101199002021234",
            address: "北京市海淀区xxx路xxx号",
            join_date: "2024-02-01",
            member_type: "基础会员",
            expiry_date: "2024-08-01",
            member_source: "网络推广",
            emergency_contact: "王先生 - 13900139002",
            height: 162,
            weight: 55,
            health_notes: "膝盖略有不适，避免高强度跑步",
            notes: "偏好瑜伽和普拉提课程",
            is_active: true,
            violation_count: 1
        }
    ],
    courses: [
        {
            course_id: "demo-course-001",
            name: "瑜伽课",
            coach: "王教练",
            course_time: "2024-12-25 10:00",
            max_capacity: 20,
            current_bookings: 5,
            course_type: "团课"
        },
        {
            course_id: "demo-course-002",
            name: "有氧操",
            coach: "李教练",
            course_time: "2024-12-25 14:00",
            max_capacity: 15,
            current_bookings: 8,
            course_type: "团课"
        }
    ],
    bookings: [
        {
            booking_id: "demo-booking-001",
            member_id: "demo-member-001",
            course_id: "demo-course-001",
            booking_time: "2024-12-20 09:00:00",
            status: "已预约",
            check_in_time: null
        }
    ],
    personal_trainings: [
        {
            pt_id: "demo-pt-001",
            coach_name: "赵教练",
            member_id: "demo-member-001",
            sessions_total: 10,
            sessions_used: 3,
            sessions_remaining: 7,
            expiry_date: "2025-06-01"
        }
    ],
    payments: [
        {
            payment_id: "demo-payment-001",
            member_id: "demo-member-001",
            amount: 1200.0,
            payment_type: "会员费",
            payment_date: "2024-01-01 10:00:00",
            status: "已支付",
            description: "高级会员年费"
        }
    ],
    coaches: [
        {
            coach_id: "coach-001",
            name: "王教练",
            specialty: "瑜伽、普拉提",
            avatar: "fas fa-female",
            rating: 4.8,
            experience: "5年",
            today_sessions: 3,
            monthly_revenue: 8500,
            total_clients: 45,
            schedule: [
                { time: "09:00-10:00", status: "busy", course: "瑜伽课" },
                { time: "10:00-11:00", status: "available", course: "可预约" },
                { time: "11:00-12:00", status: "busy", course: "普拉提" },
                { time: "14:00-15:00", status: "available", course: "可预约" },
                { time: "15:00-16:00", status: "break-time", course: "休息" },
                { time: "16:00-17:00", status: "busy", course: "私教课" }
            ]
        },
        {
            coach_id: "coach-002",
            name: "李教练",
            specialty: "有氧操、力量训练",
            avatar: "fas fa-male",
            rating: 4.9,
            experience: "8年",
            today_sessions: 4,
            monthly_revenue: 9200,
            total_clients: 52,
            schedule: [
                { time: "08:00-09:00", status: "busy", course: "有氧操" },
                { time: "09:00-10:00", status: "busy", course: "力量训练" },
                { time: "10:00-11:00", status: "available", course: "可预约" },
                { time: "14:00-15:00", status: "busy", course: "团体课" },
                { time: "15:00-16:00", status: "available", course: "可预约" },
                { time: "16:00-17:00", status: "busy", course: "私教课" }
            ]
        },
        {
            coach_id: "coach-003",
            name: "赵教练",
            specialty: "游泳、水中健身",
            avatar: "fas fa-swimmer",
            rating: 4.7,
            experience: "6年",
            today_sessions: 2,
            monthly_revenue: 7800,
            total_clients: 38,
            schedule: [
                { time: "09:00-10:00", status: "available", course: "可预约" },
                { time: "10:00-11:00", status: "busy", course: "游泳课" },
                { time: "11:00-12:00", status: "busy", course: "水中健身" },
                { time: "14:00-15:00", status: "available", course: "可预约" },
                { time: "15:00-16:00", status: "busy", course: "私教课" },
                { time: "16:00-17:00", status: "available", course: "可预约" }
            ]
        }
    ]
};

// 全局状态变量
let currentViewingMemberId = null;
let currentViewingCoachId = null;

// 这个DOMContentLoaded事件已经被移除，避免重复

// 初始化应用
function initializeApp() {
    console.log('初始化应用开始...');

    // 设置导航点击事件
    const navItems = document.querySelectorAll('.nav-item');
    console.log('找到导航项:', navItems.length);

    navItems.forEach((item, index) => {
        console.log(`绑定导航项 ${index}:`, item.getAttribute('data-tab'));
        item.addEventListener('click', function() {
            console.log('导航项被点击:', this.getAttribute('data-tab'));
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // 设置搜索功能
    setupSearch();

    console.log('初始化应用完成');
}

// 切换标签页
function switchTab(tabName) {
    console.log('切换标签页:', tabName);

    // 移除所有活动状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // 添加当前活动状态
    const navItem = document.querySelector(`[data-tab="${tabName}"]`);
    const tabContent = document.getElementById(tabName);

    console.log('导航项:', navItem);
    console.log('内容项:', tabContent);

    if (navItem) {
        navItem.classList.add('active');
    }
    if (tabContent) {
        tabContent.classList.add('active');
    }

    // 更新页面标题
    const titleMap = {
        'dashboard': { title: '仪表板', subtitle: '健身房会员管理系统概览' },
        'members': { title: '会员管理', subtitle: '管理健身房会员信息' },
        'courses': { title: '课程管理', subtitle: '管理健身课程信息' },
        'bookings': { title: '预约管理', subtitle: '管理课程预约信息' },
        'trainers': { title: '私教管理', subtitle: '管理私教课程信息' },
        'payments': { title: '收费管理', subtitle: '管理收费记录' },
        'reports': { title: '统计报表', subtitle: '查看系统统计数据' },
        'checkin': { title: '打卡记录', subtitle: '会员打卡记录管理' }
    };

    const titles = titleMap[tabName];
    document.getElementById('page-title').textContent = titles.title;
    document.getElementById('page-subtitle').textContent = titles.subtitle;

    // 如果是打卡记录页面，更新数据
    if (tabName === 'checkin') {
        loadCheckinData();
    }
}

// 加载仪表板数据
function loadDashboardData() {
    // 更新统计数字
    document.getElementById('total-members').textContent = gymData.members.length;
    document.getElementById('active-courses').textContent = gymData.courses.length;

    const totalRevenue = gymData.payments
        .filter(p => p.status === '已支付')
        .reduce((sum, p) => sum + p.amount, 0);
    document.getElementById('monthly-revenue').textContent = `¥${totalRevenue.toFixed(2)}`;

    const todayBookings = gymData.bookings.filter(b => {
        const bookingDate = new Date(b.booking_time).toDateString();
        const today = new Date().toDateString();
        return bookingDate === today;
    }).length;
    document.getElementById('today-bookings').textContent = todayBookings;

    // 更新最近活动
    updateRecentActivities();

    // 更新会员状态分布
    updateMemberStats();
}

// 更新最近活动
function updateRecentActivities() {
    const activitiesContainer = document.getElementById('recent-activities');
    activitiesContainer.innerHTML = '';

    // 创建最近活动列表（模拟数据）
    const activities = [
        {
            icon: 'fa-user-plus',
            text: '张三 注册成为高级会员',
            time: '2024-01-01 10:00',
            color: '#3498db'
        },
        {
            icon: 'fa-calendar-check',
            text: '李四 预约瑜伽课程',
            time: '2024-12-20 09:00',
            color: '#27ae60'
        },
        {
            icon: 'fa-credit-card',
            text: '张三 完成会员费支付 ¥1200',
            time: '2024-01-01 10:00',
            color: '#f39c12'
        }
    ];

    activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        activityElement.innerHTML = `
            <div class="activity-icon" style="background: ${activity.color}">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-info">
                <p>${activity.text}</p>
                <span>${activity.time}</span>
            </div>
        `;
        activitiesContainer.appendChild(activityElement);
    });
}

// 更新会员状态分布
function updateMemberStats() {
    const memberTypes = {};
    gymData.members.forEach(member => {
        const type = member.member_type;
        memberTypes[type] = (memberTypes[type] || 0) + 1;
    });

    const container = document.querySelector('.member-stats');
    container.innerHTML = '';

    Object.entries(memberTypes).forEach(([type, count]) => {
        const percentage = (count / gymData.members.length) * 100;
        const statElement = document.createElement('div');
        statElement.className = 'member-stat-item';
        statElement.innerHTML = `
            <span class="member-type">${type}</span>
            <div class="progress-bar">
                <div class="progress" style="width: ${percentage}%"></div>
            </div>
            <span class="member-count">${count}人</span>
        `;
        container.appendChild(statElement);
    });
}

// 加载会员数据
function loadMembersData() {
    const tbody = document.getElementById('members-table-body');
    tbody.innerHTML = '';

    gymData.members.forEach(member => {
        const row = document.createElement('tr');

        // 计算会员状态
        const expiryDate = new Date(member.expiry_date);
        const today = new Date();
        const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
        let statusClass = 'status-active';
        let statusText = '有效';

        if (daysUntilExpiry < 0) {
            statusClass = 'status-inactive';
            statusText = '已过期';
        } else if (daysUntilExpiry <= 30) {
            statusClass = 'status-pending';
            statusText = '即将到期';
        }

        row.innerHTML = `
            <td>${member.member_id}</td>
            <td>
                <div class="member-name-cell">
                    <strong>${member.name}</strong>
                    <small>${member.gender || '未设置'}</small>
                </div>
            </td>
            <td>${member.phone || '-'}</td>
            <td>${member.member_type || '-'}</td>
            <td>
                <div class="member-expiry-cell">
                    <div>${member.expiry_date || '-'}</div>
                    ${daysUntilExpiry > 0 ? `<small class="days-left">${daysUntilExpiry}天后到期</small>` :
                      daysUntilExpiry === 0 ? '<small class="expiring-today">今日到期</small>' :
                      '<small class="expired">已过期</small>'}
                </div>
            </td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td>
                <div class="member-stats-cell">
                    <div>违规: ${member.violation_count || 0}次</div>
                    <div>身高: ${member.height || '-'}cm</div>
                    <div>体重: ${member.weight || '-'}kg</div>
                </div>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="viewMemberDetail('${member.member_id}')" title="查看详情">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editMember('${member.member_id}')" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteMember('${member.member_id}')" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// 加载课程数据
function loadCoursesData() {
    const tbody = document.getElementById('courses-table-body');
    tbody.innerHTML = '';

    gymData.courses.forEach(course => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${course.course_id}</td>
            <td>${course.name}</td>
            <td>${course.coach}</td>
            <td>${course.course_time}</td>
            <td>${course.max_capacity}</td>
            <td>${course.current_bookings}</td>
            <td>${course.course_type}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editCourse('${course.course_id}')" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteCourse('${course.course_id}')" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// 加载预约数据
function loadBookingsData() {
    const tbody = document.getElementById('bookings-table-body');
    tbody.innerHTML = '';

    gymData.bookings.forEach(booking => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${booking.booking_id}</td>
            <td>${booking.member_id}</td>
            <td>${booking.course_id}</td>
            <td>${booking.booking_time}</td>
            <td><span class="status status-active">${booking.status}</span></td>
            <td>${booking.check_in_time || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editBooking('${booking.booking_id}')" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteBooking('${booking.booking_id}')" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// 加载私教数据
function loadPTData() {
    const tbody = document.getElementById('pt-table-body');
    tbody.innerHTML = '';

    gymData.personal_trainings.forEach(pt => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${pt.pt_id}</td>
            <td>${pt.coach_name}</td>
            <td>${pt.member_id}</td>
            <td>${pt.sessions_total}</td>
            <td>${pt.sessions_used}</td>
            <td>${pt.sessions_remaining}</td>
            <td>${pt.expiry_date}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editPT('${pt.pt_id}')" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deletePT('${pt.pt_id}')" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// 加载收费数据
function loadPaymentsData() {
    const tbody = document.getElementById('payments-table-body');
    tbody.innerHTML = '';

    gymData.payments.forEach(payment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${payment.payment_id}</td>
            <td>${payment.member_id}</td>
            <td>¥${payment.amount.toFixed(2)}</td>
            <td>${payment.payment_type}</td>
            <td>${payment.payment_date}</td>
            <td><span class="status ${payment.status === '已支付' ? 'status-paid' : 'status-pending'}">${payment.status}</span></td>
            <td>${payment.description}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editPayment('${payment.payment_id}')" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deletePayment('${payment.payment_id}')" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// 设置搜索功能
function setupSearch() {
    const searchInputs = document.querySelectorAll('input[id$="-search"]');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const tableType = this.id.replace('-search', '');

            let tableBody, rows;
            switch(tableType) {
                case 'member':
                    tableBody = document.getElementById('members-table-body');
                    break;
                case 'course':
                    tableBody = document.getElementById('courses-table-body');
                    break;
                case 'booking':
                    tableBody = document.getElementById('bookings-table-body');
                    break;
                case 'pt':
                    tableBody = document.getElementById('pt-table-body');
                    break;
                case 'payment':
                    tableBody = document.getElementById('payments-table-body');
                    break;
                case 'checkin':
                    // 打卡记录搜索功能
                    const checkinItems = document.querySelectorAll('.checkin-record-item');
                    checkinItems.forEach(item => {
                        const text = item.textContent.toLowerCase();
                        item.style.display = text.includes(searchTerm) ? '' : 'none';
                    });
                    return;
            }

            if (tableBody) {
                rows = tableBody.getElementsByTagName('tr');
                Array.from(rows).forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });

    // 打卡记录筛选功能
    const checkinFilter = document.getElementById('checkin-filter');
    if (checkinFilter) {
        checkinFilter.addEventListener('change', function() {
            const filterValue = this.value;
            const checkinItems = document.querySelectorAll('.checkin-record-item');

            checkinItems.forEach(item => {
                const timeText = item.querySelector('.checkin-time').textContent;
                let shouldShow = true;

                switch(filterValue) {
                    case 'today':
                        shouldShow = timeText.includes('今天');
                        break;
                    case 'week':
                        shouldShow = timeText.includes('今天') || timeText.includes('昨天') || timeText.includes('2天前');
                        break;
                    case 'month':
                        shouldShow = true; // 简化处理，实际应该根据日期判断
                        break;
                    default:
                        shouldShow = true;
                }

                item.style.display = shouldShow ? '' : 'none';
            });
        });
    }
}

// 设置表单处理器
function setupFormHandlers() {
    const addMemberForm = document.getElementById('addMemberForm');
    if (addMemberForm) {
        addMemberForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addMember();
        });
    }

    const editMemberForm = document.getElementById('editMemberForm');
    if (editMemberForm) {
        editMemberForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveMemberChanges();
        });
    }

    // 自动计算到期日期
    const memberType = document.getElementById('memberType');
    const joinDate = document.getElementById('joinDate');
    if (memberType && joinDate) {
        memberType.addEventListener('change', calculateExpiryDate);
        joinDate.addEventListener('change', calculateExpiryDate);
    }

    // 设置默认入会日期
    if (joinDate) {
        joinDate.value = new Date().toISOString().split('T')[0];
        calculateExpiryDate();
    }
}

// 模态框操作
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 添加会员
function openAddMemberModal() {
    openModal('addMemberModal');
}

function addMember() {
    const form = document.getElementById('addMemberForm');
    const formData = new FormData(form);

    const newMember = {
        member_id: `member-${Date.now()}`,
        name: formData.get('memberName'),
        id_card: formData.get('idCard'),
        phone: formData.get('phone'),
        join_date: new Date().toISOString().split('T')[0],
        member_type: formData.get('memberType'),
        expiry_date: getExpiryDate(formData.get('memberType')),
        is_active: true,
        violation_count: 0
    };

    gymData.members.push(newMember);
    loadMembersData();
    loadDashboardData();

    closeModal('addMemberModal');
    form.reset();

    showNotification('会员添加成功！', 'success');
}

// 根据会员类型计算到期日期
function getExpiryDate(memberType) {
    const now = new Date();
    let months = 0;

    switch(memberType) {
        case '基础会员':
            months = 6;
            break;
        case '高级会员':
            months = 12;
            break;
        case 'VIP会员':
            months = 24;
            break;
    }

    now.setMonth(now.getMonth() + months);
    return now.toISOString().split('T')[0];
}

// 查看会员详情
function viewMemberDetail(id) {
    const member = gymData.members.find(m => m.member_id === id);
    if (!member) {
        showNotification('未找到该会员信息', 'error');
        return;
    }

    // 填充详情信息
    document.getElementById('detailMemberName').textContent = member.name || '-';
    document.getElementById('detailMemberType').textContent = member.member_type || '未设置';
    document.getElementById('detailMemberId').textContent = member.member_id || '-';
    document.getElementById('detailMemberPhone').textContent = member.phone || '-';
    document.getElementById('detailMemberGender').textContent = member.gender || '未设置';
    document.getElementById('detailMemberBirthday').textContent = member.birthday || '-';
    document.getElementById('detailMemberIdCard').textContent = member.id_card || '-';
    document.getElementById('detailMemberAddress').textContent = member.address || '-';
    document.getElementById('detailJoinDate').textContent = member.join_date || '-';
    document.getElementById('detailExpiryDate').textContent = member.expiry_date || '-';
    document.getElementById('detailMemberStatus').textContent = member.is_active ? '有效' : '无效';
    document.getElementById('detailMemberSource').textContent = member.member_source || '-';
    document.getElementById('detailEmergencyContact').textContent = member.emergency_contact || '-';
    document.getElementById('detailViolationCount').textContent = member.violation_count || 0;
    document.getElementById('detailHeight').textContent = member.height ? `${member.height}cm` : '-';
    document.getElementById('detailWeight').textContent = member.weight ? `${member.weight}kg` : '-';
    document.getElementById('detailHealthNotes').textContent = member.health_notes || '-';
    document.getElementById('detailNotes').textContent = member.notes || '无备注信息';

    // 计算BMI
    if (member.height && member.weight) {
        const heightInM = member.height / 100;
        const bmi = (member.weight / (heightInM * heightInM)).toFixed(1);
        document.getElementById('detailBMI').textContent = `${bmi} (${getBMICategory(bmi)})`;
    } else {
        document.getElementById('detailBMI').textContent = '-';
    }

    // 存储当前查看的会员ID
    currentViewingMemberId = id;

    // 打开详情模态框
    openModal('memberDetailModal');
}

// 获取BMI分类
function getBMICategory(bmi) {
    const bmiValue = parseFloat(bmi);
    if (bmiValue < 18.5) return '偏瘦';
    if (bmiValue < 24) return '正常';
    if (bmiValue < 28) return '偏胖';
    return '肥胖';
}

// 从详情页编辑会员
function editMemberFromDetail() {
    closeModal('memberDetailModal');
    // 延迟一下确保详情模态框完全关闭
    setTimeout(() => {
        editMember(currentViewingMemberId);
    }, 300);
}

// 编辑会员功能
function editMember(id) {
    const member = gymData.members.find(m => m.member_id === id);
    if (!member) {
        showNotification('未找到该会员信息', 'error');
        return;
    }

    // 填充编辑表单
    document.getElementById('editMemberId').value = member.member_id;
    document.getElementById('editMemberName').value = member.name || '';
    document.getElementById('editGender').value = member.gender || '男';
    document.getElementById('editPhone').value = member.phone || '';
    document.getElementById('editBirthday').value = member.birthday || '';
    document.getElementById('editIdCard').value = member.id_card || '';
    document.getElementById('editAddress').value = member.address || '';
    document.getElementById('editMemberType').value = member.member_type || '基础会员';
    document.getElementById('editJoinDate').value = member.join_date || '';
    document.getElementById('editExpiryDate').value = member.expiry_date || '';
    document.getElementById('editMemberStatus').value = member.is_active ? '有效' : '过期';
    document.getElementById('editEmergencyContact').value = member.emergency_contact || '';
    document.getElementById('editHeight').value = member.height || '';
    document.getElementById('editWeight').value = member.weight || '';
    document.getElementById('editHealthNotes').value = member.health_notes || '';
    document.getElementById('editNotes').value = member.notes || '';

    // 打开编辑模态框
    openModal('editMemberModal');
}

// 保存会员修改
function saveMemberChanges() {
    const form = document.getElementById('editMemberForm');

    // 表单验证
    if (!validateMemberForm(form)) {
        return;
    }

    const formData = new FormData(form);
    const memberId = formData.get('editMemberId');

    const memberIndex = gymData.members.findIndex(m => m.member_id === memberId);
    if (memberIndex === -1) {
        showNotification('未找到该会员信息', 'error');
        return;
    }

    // 更新会员信息
    gymData.members[memberIndex] = {
        ...gymData.members[memberIndex],
        name: formData.get('editMemberName'),
        gender: formData.get('editGender'),
        phone: formData.get('editPhone'),
        birthday: formData.get('editBirthday'),
        id_card: formData.get('editIdCard'),
        address: formData.get('editAddress'),
        member_type: formData.get('editMemberType'),
        join_date: formData.get('editJoinDate'),
        expiry_date: formData.get('editExpiryDate'),
        is_active: formData.get('editMemberStatus') === '有效',
        emergency_contact: formData.get('editEmergencyContact'),
        height: formData.get('editHeight'),
        weight: formData.get('editWeight'),
        health_notes: formData.get('editHealthNotes'),
        notes: formData.get('editNotes')
    };

    loadMembersData();
    loadDashboardData();

    closeModal('editMemberModal');
    showNotification('会员信息更新成功！', 'success');
}

// 表单验证
function validateMemberForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });

    // 手机号码验证
    const phoneField = form.querySelector('[type="tel"]');
    if (phoneField && phoneField.value) {
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phoneRegex.test(phoneField.value)) {
            phoneField.classList.add('error');
            showNotification('请输入正确的手机号码', 'error');
            isValid = false;
        }
    }

    // 身份证验证
    const idCardField = form.querySelector('[id$="IdCard"]');
    if (idCardField && idCardField.value) {
        const idCardRegex = /(^\d{15}$)|(^\d{17}[0-9Xx]$)/;
        if (!idCardRegex.test(idCardField.value)) {
            idCardField.classList.add('error');
            showNotification('请输入正确的身份证号码', 'error');
            isValid = false;
        }
    }

    return isValid;
}

// 计算到期日期
function calculateExpiryDate() {
    const memberType = document.getElementById('memberType').value;
    const joinDate = document.getElementById('joinDate').value;
    const expiryDateField = document.getElementById('expiryDate');

    if (joinDate && memberType) {
        const joinDateObj = new Date(joinDate);
        let months = 0;

        switch(memberType) {
            case '基础会员':
                months = 6;
                break;
            case '高级会员':
                months = 12;
                break;
            case 'VIP会员':
                months = 24;
                break;
        }

        if (months > 0) {
            joinDateObj.setMonth(joinDateObj.getMonth() + months);
            expiryDateField.value = joinDateObj.toISOString().split('T')[0];
        }
    }
}

function editCourse(id) {
    showNotification('编辑课程功能开发中...', 'info');
}

function editBooking(id) {
    showNotification('编辑预约功能开发中...', 'info');
}

function editPT(id) {
    showNotification('编辑私教功能开发中...', 'info');
}

function editPayment(id) {
    showNotification('编辑收费功能开发中...', 'info');
}

// 删除功能
function deleteMember(id) {
    if (confirm('确定要删除这个会员吗？')) {
        gymData.members = gymData.members.filter(m => m.member_id !== id);
        loadMembersData();
        loadDashboardData();
        showNotification('会员删除成功！', 'success');
    }
}

function deleteCourse(id) {
    if (confirm('确定要删除这门课程吗？')) {
        gymData.courses = gymData.courses.filter(c => c.course_id !== id);
        loadCoursesData();
        loadDashboardData();
        showNotification('课程删除成功！', 'success');
    }
}

function deleteBooking(id) {
    if (confirm('确定要删除这个预约吗？')) {
        gymData.bookings = gymData.bookings.filter(b => b.booking_id !== id);
        loadBookingsData();
        showNotification('预约删除成功！', 'success');
    }
}

function deletePT(id) {
    if (confirm('确定要删除这个私教记录吗？')) {
        gymData.personal_trainings = gymData.personal_trainings.filter(pt => pt.pt_id !== id);
        loadPTData();
        showNotification('私教记录删除成功！', 'success');
    }
}

function deletePayment(id) {
    if (confirm('确定要删除这个收费记录吗？')) {
        gymData.payments = gymData.payments.filter(p => p.payment_id !== id);
        loadPaymentsData();
        loadDashboardData();
        showNotification('收费记录删除成功！', 'success');
    }
}

// 其他模态框功能（模拟）
function openAddCourseModal() {
    showNotification('添加课程功能开发中...', 'info');
}

function openAddPTModal() {
    showNotification('添加私教功能开发中...', 'info');
}

function openAddPaymentModal() {
    showNotification('添加收费记录功能开发中...', 'info');
}

// 导出功能（模拟）
function exportMembers() {
    showNotification('会员数据导出功能开发中...', 'info');
}

function exportBookings() {
    showNotification('预约数据导出功能开发中...', 'info');
}

function exportPayments() {
    showNotification('收费数据导出功能开发中...', 'info');
}

function exportReport() {
    showNotification('报表导出功能开发中...', 'info');
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

    // 根据类型设置样式
    switch(type) {
        case 'success':
            notification.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            break;
        default:
            notification.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
    }

    notification.textContent = message;
    document.body.appendChild(notification);

    // 3秒后移除通知
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// 加载打卡数据
function loadCheckinData() {
    // 更新打卡统计数据
    document.getElementById('today-checkins').textContent = '2';
    document.getElementById('week-checkins').textContent = '12';
    document.getElementById('streak-leader').textContent = '张三';
    document.getElementById('active-members').textContent = '5';

    // 更新打卡记录列表
    updateCheckinRecordsList();

    // 初始化打卡趋势图
    initializeCheckinTrendChart();
}

// 更新打卡记录列表
function updateCheckinRecordsList() {
    const recordsList = document.getElementById('checkin-records-list');
    if (recordsList) {
        const records = [
            {
                name: '张三',
                course: '瑜伽课',
                time: '今天 10:30',
                status: 'success'
            },
            {
                name: '李四',
                course: '有氧操',
                time: '今天 14:15',
                status: 'success'
            },
            {
                name: '王五',
                course: '私教课',
                time: '昨天 16:00',
                status: 'success'
            },
            {
                name: '赵六',
                course: '力量训练',
                time: '昨天 18:30',
                status: 'late'
            },
            {
                name: '孙七',
                course: '瑜伽课',
                time: '2天前 09:00',
                status: 'success'
            },
            {
                name: '周八',
                course: '有氧操',
                time: '2天前 14:00',
                status: 'missed'
            }
        ];

        recordsList.innerHTML = records.map(record => `
            <div class="checkin-record-item">
                <div class="checkin-record-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="checkin-record-info">
                    <h4>${record.name}</h4>
                    <p>${record.course}</p>
                    <span class="checkin-time">${record.time}</span>
                </div>
                <div class="checkin-record-status ${record.status}">
                    ${getStatusText(record.status)}
                </div>
            </div>
        `).join('');
    }
}

// 获取状态文本
function getStatusText(status) {
    const statusMap = {
        'success': '正常',
        'late': '迟到',
        'missed': '缺勤'
    };
    return statusMap[status] || '未知';
}

// 初始化打卡趋势图
function initializeCheckinTrendChart() {
    const ctx = document.getElementById('checkinTrendChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
                datasets: [{
                    label: '打卡人数',
                    data: [15, 18, 22, 25, 20, 28, 24],
                    borderColor: '#27ae60',
                    backgroundColor: 'rgba(39, 174, 96, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#27ae60',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        },
                        ticks: {
                            stepSize: 5
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// 导出打卡记录
function exportCheckinRecords() {
    showNotification('打卡记录导出功能开发中...', 'info');
}

// 初始化图表
function initializeCharts() {
    // 收入分析饼图
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'pie',
            data: {
                labels: ['会员费', '私教费', '课程费', '其他'],
                datasets: [{
                    data: [1200, 800, 400, 200],
                    backgroundColor: [
                        '#3498db',
                        '#e74c3c',
                        '#f39c12',
                        '#27ae60'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    // 会员增长趋势图
    const memberGrowthCtx = document.getElementById('memberGrowthChart');
    if (memberGrowthCtx) {
        new Chart(memberGrowthCtx, {
            type: 'line',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '新增会员',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // 月度营收对比柱状图
    const monthlyRevenueCtx = document.getElementById('monthlyRevenueChart');
    if (monthlyRevenueCtx) {
        new Chart(monthlyRevenueCtx, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '本月营收',
                    data: [2400, 2200, 2800, 3200, 2900, 3500],
                    backgroundColor: 'rgba(52, 152, 219, 0.8)',
                    borderColor: '#3498db',
                    borderWidth: 1
                }, {
                    label: '上月营收',
                    data: [2000, 2100, 2500, 2800, 2600, 3000],
                    backgroundColor: 'rgba(113, 128, 150, 0.6)',
                    borderColor: '#718096',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// 更新打卡记录
function updateCheckinRecords() {
    const checkinList = document.getElementById('checkin-list');
    if (checkinList) {
        const checkins = [
            {
                name: '张三',
                course: '瑜伽课打卡',
                time: '今天 10:30',
                status: 'active'
            },
            {
                name: '李四',
                course: '有氧操打卡',
                time: '今天 14:15',
                status: 'active'
            },
            {
                name: '王五',
                course: '私教课打卡',
                time: '昨天 16:00',
                status: 'active'
            },
            {
                name: '赵六',
                course: '力量训练打卡',
                time: '昨天 18:30',
                status: 'active'
            },
            {
                name: '孙七',
                course: '瑜伽课打卡',
                time: '2天前 09:00',
                status: 'active'
            }
        ];

        checkinList.innerHTML = checkins.map(checkin => `
            <div class="checkin-item">
                <div class="checkin-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="checkin-info">
                    <h4>${checkin.name}</h4>
                    <p>${checkin.course}</p>
                    <span>${checkin.time}</span>
                </div>
                <div class="checkin-status ${checkin.status}">
                    <i class="fas fa-check"></i>
                </div>
            </div>
        `).join('');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDashboardData();
    loadMembersData();
    loadCoursesData();
    loadBookingsData();
    loadPTData();
    loadPaymentsData();
    loadCoachesData(); // 加载教练数据

    // 初始化图表和打卡记录
    initializeCharts();
    updateCheckinRecords();

    // 设置表单提交事件
    setupFormHandlers();
});

// 加载教练数据
function loadCoachesData() {
    const coachesGrid = document.getElementById('coaches-grid');
    if (!coachesGrid) return;

    coachesGrid.innerHTML = gymData.coaches.map(coach => `
        <div class="coach-card">
            <div class="coach-header">
                <div class="coach-avatar">
                    <i class="${coach.avatar}"></i>
                </div>
                <div class="coach-info">
                    <h4>${coach.name}</h4>
                    <p>${coach.specialty}</p>
                    <small>⭐ ${coach.rating} | ${coach.experience}经验</small>
                </div>
            </div>
            <div class="coach-body">
                <div class="coach-stats">
                    <div class="coach-stat">
                        <span class="stat-number">${coach.today_sessions}</span>
                        <span class="stat-label">今日课程</span>
                    </div>
                    <div class="coach-stat">
                        <span class="stat-number">¥${coach.monthly_revenue.toLocaleString()}</span>
                        <span class="stat-label">本月业绩</span>
                    </div>
                    <div class="coach-stat">
                        <span class="stat-number">${coach.total_clients}</span>
                        <span class="stat-label">服务会员</span>
                    </div>
                    <div class="coach-stat">
                        <span class="stat-number">${getCoachUtilization(coach)}%</span>
                        <span class="stat-label">利用率</span>
                    </div>
                </div>

                <div class="coach-schedule">
                    <h5>今日排班</h5>
                    <div class="schedule-list">
                        ${coach.schedule.map(item => `
                            <div class="schedule-item">
                                <span class="schedule-time">${item.time}</span>
                                <span class="schedule-status ${item.status}">${getScheduleStatusText(item.status)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="coach-actions">
                    <button class="btn btn-outline" onclick="viewCoachDetail('${coach.coach_id}')">
                        <i class="fas fa-eye"></i>
                        查看详情
                    </button>
                    <button class="btn btn-primary" onclick="bookCoach('${coach.coach_id}')">
                        <i class="fas fa-calendar-plus"></i>
                        预约教练
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// 获取教练利用率
function getCoachUtilization(coach) {
    const busySlots = coach.schedule.filter(item => item.status === 'busy').length;
    const totalSlots = coach.schedule.length;
    return Math.round((busySlots / totalSlots) * 100);
}

// 获取排班状态文本
function getScheduleStatusText(status) {
    const statusMap = {
        'available': '空闲',
        'busy': '忙碌',
        'break-time': '休息'
    };
    return statusMap[status] || status;
}

// 查看教练详情
function viewCoachDetail(coachId) {
    const coach = gymData.coaches.find(c => c.coach_id === coachId);
    if (!coach) {
        showNotification('未找到该教练信息', 'error');
        return;
    }

    // 填充教练详情
    document.getElementById('detailCoachName').textContent = coach.name;
    document.getElementById('detailCoachSpecialty').textContent = coach.specialty;
    document.getElementById('detailCoachRating').textContent = `⭐ ${coach.rating}`;
    document.getElementById('detailCoachExperience').textContent = `${coach.experience}经验`;
    document.getElementById('detailTodaySessions').textContent = coach.today_sessions;
    document.getElementById('detailMonthlyRevenue').textContent = `¥${coach.monthly_revenue.toLocaleString()}`;
    document.getElementById('detailTotalClients').textContent = `${coach.total_clients}人`;
    document.getElementById('detailUtilization').textContent = `${getCoachUtilization(coach)}%`;

    // 更新头像图标
    document.getElementById('detailCoachAvatar').className = coach.avatar;

    // 填充排班详情
    const scheduleList = document.getElementById('detailScheduleList');
    scheduleList.innerHTML = coach.schedule.map(item => `
        <div class="schedule-detail-item">
            <span class="schedule-detail-time">${item.time}</span>
            <span class="schedule-detail-course">${item.course}</span>
            <span class="schedule-detail-status ${item.status}">${getScheduleStatusText(item.status)}</span>
        </div>
    `).join('');

    // 存储当前查看的教练ID
    currentViewingCoachId = coachId;

    // 初始化教练月度图表
    initializeCoachMonthlyChart(coach);

    // 打开详情模态框
    openModal('coachDetailModal');
}

// 从详情页预约教练
function bookCoachFromDetail() {
    closeModal('coachDetailModal');
    // 延迟一下确保详情模态框完全关闭
    setTimeout(() => {
        bookCoach(currentViewingCoachId);
    }, 300);
}

// 初始化教练月度图表
function initializeCoachMonthlyChart(coach) {
    const ctx = document.getElementById('coachMonthlyChart');
    if (ctx) {
        // 如果已有图表实例，先销毁
        if (ctx.chart) {
            ctx.chart.destroy();
        }

        // 模拟月度课程数据
        const monthlyData = [12, 15, 18, 22, 25, 28, 30, 32, 35, 38, 40, 42];

        ctx.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [{
                    label: `${coach.name}月度课程数`,
                    data: monthlyData,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: '#667eea',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// 预约教练
function bookCoach(coachId) {
    const coach = gymData.coaches.find(c => c.coach_id === coachId);
    if (coach) {
        showNotification(`预约${coach.name}教练功能开发中...`, 'info');
    }
}

// 新增预约功能
function openAddBookingModal() {
    showNotification('新增预约功能开发中...', 'info');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDashboardData();
    loadMembersData();
    loadCoursesData();
    loadBookingsData();
    loadPTData();
    loadPaymentsData();
    loadCoachesData(); // 加载教练数据

    // 初始化图表和打卡记录
    initializeCharts();
    updateCheckinRecords();

    // 设置表单提交事件
    setupFormHandlers();

// 点击模态框外部关闭
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// 键盘支持
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
        document.body.style.overflow = 'auto';
    }
});
});