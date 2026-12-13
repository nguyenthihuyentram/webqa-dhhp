const STORAGE_KEYS = {
    STANDARDS: 'hpu_qms_standards_v1',
    EVIDENCE: 'hpu_qms_evidence_v1',
    USERS: 'hpu_qms_users_v1',
    PDCA: 'hpu_qms_pdca_v1',
    SURVEY_HISTORY: 'hpu_qms_survey_history_v1',
    SURVEY_LIST: 'hpu_qms_survey_list_v1'
};

// Xương sống: Tiêu chuẩn -> Tiêu chí (dùng đồng bộ cho Kho minh chứng, Gap Analysis & Báo cáo)
const defaultStandardsData = [
    {
        id: 'TC-01',
        code: 'Tiêu chuẩn 1',
        name: 'Mục tiêu & Chuẩn đầu ra (CĐR)',
        shortLabel: 'TC 1: Mục tiêu & CĐR',
        department: 'Phòng Đào tạo & ĐBCL',
        targetScore: 100,
        requiredEvidence: 2,
        selfScore: 95
    },
    {
        id: 'TC-02',
        code: 'Tiêu chuẩn 2',
        name: 'Thiết kế & Cấu trúc CTĐT',
        shortLabel: 'TC 2: CTĐT',
        department: 'Các Khoa chuyên môn',
        targetScore: 100,
        requiredEvidence: 2,
        selfScore: 88
    },
    {
        id: 'TC-03',
        code: 'Tiêu chuẩn 3',
        name: 'Dạy, Học & Đánh giá người học',
        shortLabel: 'TC 3: Giảng dạy',
        department: 'Các Khoa chuyên môn',
        targetScore: 100,
        requiredEvidence: 2,
        selfScore: 92
    },
    {
        id: 'TC-04',
        code: 'Tiêu chuẩn 4',
        name: 'Đội ngũ Giảng viên & Cán bộ',
        shortLabel: 'TC 4: Đội ngũ',
        department: 'Phòng Tổ chức - Nhân sự',
        targetScore: 100,
        requiredEvidence: 2,
        selfScore: 85
    },
    {
        id: 'TC-05',
        code: 'Tiêu chuẩn 5',
        name: 'Cơ sở vật chất & Dịch vụ hỗ trợ',
        shortLabel: 'TC 5: Hỗ trợ',
        department: 'Phòng CSVC & Công nghệ',
        targetScore: 100,
        requiredEvidence: 2,
        selfScore: 90
    },
    {
        id: 'TC-06',
        code: 'Tiêu chuẩn 6',
        name: 'Cải tiến chất lượng liên tục (PDCA)',
        shortLabel: 'TC 6: Cải tiến',
        department: 'Phòng ĐBCL',
        targetScore: 100,
        requiredEvidence: 2,
        selfScore: 82
    }
];

const defaultEvidenceList = [
    {
        id: 'EV-101',
        code: 'MC-01.01',
        criterionId: 'TC-01',
        name: 'Quyết định thành lập hội đồng tự đánh giá & ban hành CĐR',
        department: 'Phòng ĐBCL',
        schoolYear: '2025-2026',
        aiTag: 'Tiêu chuẩn 1: Mục tiêu & Chuẩn đầu ra (CĐR)',
        confidence: '96.5%',
        status: 'Đã duyệt',
        rejectReason: '',
        updatedAt: '15/10/2026',
        versions: ['v1.0 - Dự thảo', 'v1.1 - Bản ký số']
    },
    {
        id: 'EV-102',
        code: 'MC-02.04',
        criterionId: 'TC-02',
        name: 'Báo cáo rà soát chuẩn đầu ra CTĐT và khảo sát cựu sinh viên',
        department: 'Khoa CNTT',
        schoolYear: '2025-2026',
        aiTag: 'Tiêu chuẩn 2: Thiết kế & Cấu trúc CTĐT',
        confidence: '92.1%',
        status: 'Chờ duyệt',
        rejectReason: '',
        updatedAt: '22/10/2026',
        versions: ['v1.0 - Nộp lần 1']
    }
];

const defaultSystemUsers = [
    { name: 'Quản trị viên Hệ thống (Admin01)', email: 'admin@dhhp.edu.vn', pass: 'Admin@123', role: 'Admin', department: 'Phòng ĐBCL', status: 'Hoạt động' },
    { name: 'TS. Trần Thị B (GV10205)', email: 'giangvien@dhhp.edu.vn', pass: '123456', role: 'Giảng viên', department: 'Khoa CNTT', status: 'Hoạt động' },
    { name: 'Lê Văn C (SV22501)', email: 'sinhvien@dhhp.edu.vn', pass: '123456', role: 'Sinh viên', department: 'Khoa CNTT', status: 'Hoạt động' }
];

const defaultPdcaData = [
    { id: 'PDCA-1', criterionId: 'TC-01', phase: 'Plan (Lập kế hoạch)', title: 'Rà soát chuẩn đầu ra AUN-QA phiên bản mới cho các khoa', owner: 'Phòng ĐBCL', dueDate: '15/12/2026', status: 'Đang thực hiện' },
    { id: 'PDCA-2', criterionId: 'TC-02', phase: 'Do (Thực hiện)', title: 'Cập nhật đề cương chi tiết và tài liệu giảng dạy học kỳ 1', owner: 'Các Khoa', dueDate: '30/11/2026', status: 'Hoàn thành' },
    { id: 'PDCA-3', criterionId: 'TC-04', phase: 'Check (Kiểm tra)', title: 'Đánh giá nội bộ cấp trường về công tác giảng dạy & khảo thí', owner: 'Hội đồng tự đánh giá', dueDate: '20/12/2026', status: 'Đang thực hiện' },
    { id: 'PDCA-4', criterionId: 'TC-06', phase: 'Act (Cải tiến)', title: 'Bổ sung minh chứng còn thiếu cho các tiêu chí có khoảng cách (Gap)', owner: 'Đơn vị phụ trách', dueDate: '10/01/2027', status: 'Chưa bắt đầu' }
];

const defaultSurveyHistory = [
    { title: 'Đánh giá chất lượng học phần Học kỳ 1', date: '20/10/2026', status: 'Đã hoàn thành' }
];

function loadFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return structuredClone(fallback);
        return JSON.parse(raw);
    } catch (err) {
        return structuredClone(fallback);
    }
}

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.warn('Không thể lưu vào localStorage:', err);
    }
}

let standardsData = loadFromStorage(STORAGE_KEYS.STANDARDS, defaultStandardsData);
let evidenceList = loadFromStorage(STORAGE_KEYS.EVIDENCE, defaultEvidenceList);
let systemUsers = loadFromStorage(STORAGE_KEYS.USERS, defaultSystemUsers);
let pdcaData = loadFromStorage(STORAGE_KEYS.PDCA, defaultPdcaData);
let surveyHistoryList = loadFromStorage(STORAGE_KEYS.SURVEY_HISTORY, defaultSurveyHistory);

function persistAllState() {
    saveToStorage(STORAGE_KEYS.STANDARDS, standardsData);
    saveToStorage(STORAGE_KEYS.EVIDENCE, evidenceList);
    saveToStorage(STORAGE_KEYS.USERS, systemUsers);
    saveToStorage(STORAGE_KEYS.PDCA, pdcaData);
    saveToStorage(STORAGE_KEYS.SURVEY_HISTORY, surveyHistoryList);
}

// Reset dữ liệu về trạng thái chuẩn ban đầu khi cần
function resetQMSData() {
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
    standardsData = structuredClone(defaultStandardsData);
    evidenceList = structuredClone(defaultEvidenceList);
    systemUsers = structuredClone(defaultSystemUsers);
    pdcaData = structuredClone(defaultPdcaData);
    surveyHistoryList = structuredClone(defaultSurveyHistory);
    persistAllState();
    renderCriterionSelect();
    renderEvidenceTable();
    renderAdminUserTable();
    renderPDCA();
    renderSurveyHistory();
    updateDashboardStats();
    initGapChart();
}

// Chuyển đổi qua lại giữa Form Đăng nhập và Quên mật khẩu
function switchAuthView(view) {
    const loginCard = document.getElementById('loginCard');
    const forgotCard = document.getElementById('forgotCard');
    if (view === 'forgot') {
        loginCard.classList.add('hidden');
        forgotCard.classList.remove('hidden');
    } else {
        forgotCard.classList.add('hidden');
        loginCard.classList.remove('hidden');
    }
}

// Kiểm tra độ mạnh mật khẩu khi quên mật khẩu
function checkPasswordStrength(val) {
    const bar = document.getElementById('strengthBar');
    const text = document.getElementById('strengthText');
    if (!val) {
        bar.style.width = '0%';
        bar.className = 'bg-slate-300 h-full transition-all duration-300';
        text.innerText = 'Độ mạnh: Chưa nhập';
        text.className = 'text-[11px] font-bold text-slate-400';
        return;
    }
    if (val.length < 6) {
        bar.style.width = '33%';
        bar.className = 'bg-rose-500 h-full transition-all duration-300';
        text.innerText = 'Độ mạnh: Yếu (Quá ngắn)';
        text.className = 'text-[11px] font-bold text-rose-500';
    } else if (val.length < 10) {
        bar.style.width = '66%';
        bar.className = 'bg-amber-500 h-full transition-all duration-300';
        text.innerText = 'Độ mạnh: Trung bình';
        text.className = 'text-[11px] font-bold text-amber-500';
    } else {
        bar.style.width = '100%';
        bar.className = 'bg-emerald-500 h-full transition-all duration-300';
        text.innerText = 'Độ mạnh: Mạnh (Bảo mật cao)';
        text.className = 'text-[11px] font-bold text-emerald-500';
    }
}

// Xử lý đổi mật khẩu (có lưu mật khẩu mới vào tài khoản)
function handleResetPassword() {
    const account = document.getElementById('verifyAccountInput').value.trim().toLowerCase();
    const otp = document.getElementById('otpInput').value;
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;

    const user = systemUsers.find(u => u.email.toLowerCase() === account);
    if (!user) {
        alert('Không tìm thấy tài khoản với email này!');
        return;
    }
    if (otp !== '123456') {
        alert('Mã OTP không chính xác! (Mã mẫu: 123456)');
        return;
    }
    if (!newPass || newPass.length < 6) {
        alert('Mật khẩu mới phải có ít nhất 6 ký tự!');
        return;
    }
    if (newPass !== confirmPass) {
        alert('Hai mật khẩu nhập lại không khớp nhau!');
        return;
    }

    user.pass = newPass;
    persistAllState();
    ['verifyAccountInput', 'otpInput', 'newPassword', 'confirmPassword'].forEach(id => {
        document.getElementById(id).value = '';
    });
    checkPasswordStrength('');

    alert('Đổi mật khẩu thành công! Vui lòng đăng nhập lại bằng mật khẩu mới.');
    switchAuthView('login');
}

function normalizeRole(r) {
    const map = {
        'admin': 'Admin',
        'giangvien': 'GiangVien',
        'giảng viên': 'GiangVien',
        'sinhvien': 'SinhVien',
        'sinh viên': 'SinhVien'
    };
    return map[String(r).trim().toLowerCase()] || r;
}

// Xử lý Đăng nhập: kiểm tra captcha, tài khoản, mật khẩu, vai trò, trạng thái khóa
function handleLogin(e) {
    e.preventDefault();
    const role = document.getElementById('loginRole').value;
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const captchaOk = document.getElementById('loginCaptcha').checked;

    if (!captchaOk) {
        alert('Vui lòng tích vào ô "Tôi không phải là người máy" để tiếp tục!');
        return;
    }

    const user = systemUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.pass === password);
    if (!user) {
        alert('Email hoặc mật khẩu không đúng!');
        document.getElementById('loginPassword').value = '';
        return;
    }

    if (user.status === 'Đã khóa') {
        alert('Tài khoản này đã bị khóa. Vui lòng liên hệ Quản trị viên!');
        return;
    }

    if (normalizeRole(user.role) !== role) {
        alert('Tài khoản này không thuộc vai trò đã chọn. Vui lòng chọn lại vai trò truy cập!');
        return;
    }

    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    document.getElementById('userBadge').innerText = `Vai trò: ${role} (${email})`;

    const adminSection = document.getElementById('adminSectionContainer');
    const teacherMenu = document.getElementById('teacherMenuSection');
    const surveyMenu = document.getElementById('surveyMenuSection');
    const bannerBtn = document.getElementById('bannerBtn');
    const bannerTitle = document.getElementById('bannerTitle');
    const bannerDesc = document.getElementById('bannerDesc');

    window.currentUserRole = role;

    if (role === 'Admin') {
        adminSection.classList.remove('hidden');
        teacherMenu.classList.remove('hidden');
        document.getElementById('btnTab-gap')?.classList.add('hidden');
        document.getElementById('btnTab-pdca')?.classList.add('hidden');
        if (surveyMenu) surveyMenu.classList.add('hidden');

        if (bannerTitle) bannerTitle.innerText = "Hệ thống Quản trị & Giám sát Chất lượng Toàn trường";
        if (bannerDesc) bannerDesc.innerText = "Trường Đại học Hải Phòng • Phân quyền tài khoản, cấu hình đợt khảo sát và giám sát tiêu chuẩn AUN-QA.";
        if (bannerBtn) {
            bannerBtn.classList.remove('hidden');
            bannerBtn.innerText = "+ Cấp tài khoản mới";
            bannerBtn.setAttribute('onclick', 'openAddUserModal()');
        }

        renderAdminUserTable();
        switchTab('adminPanel');

    } else if (role === 'Giảng viên' || role === 'GiangVien') {
        adminSection.classList.add('hidden');
        teacherMenu.classList.remove('hidden');
        document.getElementById('btnTab-gap')?.classList.remove('hidden');
        document.getElementById('btnTab-pdca')?.classList.remove('hidden');
        if (surveyMenu) surveyMenu.classList.remove('hidden');

        if (bannerTitle) bannerTitle.innerText = "Hệ thống Quản trị Chất lượng Giáo dục Đại học";
        if (bannerDesc) bannerDesc.innerText = "Trường Đại học Hải Phòng • Tự động hóa quản lý minh chứng, phân tích AI NLP và giám sát cải tiến chất lượng liên tục.";
        if (bannerBtn) {
            bannerBtn.classList.remove('hidden');
            bannerBtn.innerText = "+ Thêm minh chứng";
            bannerBtn.setAttribute('onclick', "switchTab('evidence')");
        }

        renderCriterionSelect();
        renderEvidenceTable();
        renderSurveyHistory();
        renderSurveyStats();
        updateDashboardStats();
        switchTab('evidence');

    } else if (role === 'Sinh viên' || role === 'SinhVien') {
        adminSection.classList.add('hidden');
        teacherMenu.classList.add('hidden');
        if (surveyMenu) surveyMenu.classList.remove('hidden');

        if (bannerTitle) bannerTitle.innerText = "Cổng thông tin & Khảo sát chất lượng Sinh viên";
        if (bannerDesc) bannerDesc.innerText = "Trường Đại học Hải Phòng • Tham gia đóng góp ý kiến phản hồi về chất lượng giảng dạy và học phần.";
        if (bannerBtn) bannerBtn.classList.add('hidden');

        renderSurveyHistory();
        renderSurveyStats();
        switchTab('survey');
    }
    if (typeof renderEvidenceTable === 'function') renderEvidenceTable();

    renderPDCA();
    initGapChart();
}

function handleLogout() {
    document.getElementById('mainApp').classList.add('hidden');
    document.getElementById('authScreen').classList.remove('hidden');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('loginCaptcha').checked = false;
}

// Chuyển tab mượt mà giữa các chức năng
function switchTab(tabName) {
    const tabs = ['dashboard', 'evidence', 'gap', 'survey', 'pdca', 'adminPanel', 'manageSurvey', 'auditReport'];

    tabs.forEach(t => {
        const tabEl = document.getElementById(`tab-${t}`);
        if (tabEl) tabEl.classList.add('hidden');

        const btn = document.getElementById(`btnTab-${t}`);
        if (btn) {
            btn.classList.remove('bg-blue-600', 'text-white', 'shadow-md', 'bg-purple-600');
            if (t === 'adminPanel' || t === 'manageSurvey' || t === 'auditReport') {
                btn.classList.add('text-purple-400', 'hover:bg-slate-800');
            } else {
                btn.classList.add('text-slate-400', 'hover:text-white', 'hover:bg-slate-800');
            }
        }
    });

    const activeTab = document.getElementById(`tab-${tabName}`);
    if (activeTab) activeTab.classList.remove('hidden');

    const activeBtn = document.getElementById(`btnTab-${tabName}`);
    if (activeBtn) {
        activeBtn.classList.remove('text-slate-400', 'hover:text-white', 'hover:bg-slate-800', 'text-purple-400');
        if (tabName === 'adminPanel' || tabName === 'manageSurvey' || tabName === 'auditReport') {
            activeBtn.classList.add('bg-purple-600', 'text-white', 'shadow-md');
        } else {
            activeBtn.classList.add('bg-blue-600', 'text-white', 'shadow-md');
        }
    }

    if (tabName === 'gap') {
        initGapChart();
    } else if (tabName === 'dashboard') {
    if (typeof updateDashboardStats === 'function') updateDashboardStats();
    if (typeof renderPloClo === 'function') renderPloClo();
    if (typeof renderAuditLogs === 'function') renderAuditLogs();

    } else if (tabName === 'evidence') {
        renderCriterionSelect();
        renderEvidenceTable();
        if (typeof loadNLPResults === 'function') loadNLPResults();
    } else if (tabName === 'survey') {
        renderSurveyHistory();
        renderSurveyStats();
    } else if (tabName === 'manageSurvey') {
        renderSurveyManagementTable();
    }
}

// Tự động tạo ô chọn Tiêu chí nếu form tải minh chứng chưa có sẵn
function renderCriterionSelect() {
    const form = document.querySelector('#tab-evidence form');
    if (!form) return;
    let selectEl = document.getElementById('evCriterionId');
    if (!selectEl) {
        const grid = form.querySelector('.grid');
        if (!grid) return;
        const wrap = document.createElement('div');
        wrap.className = 'sm:col-span-2';
        wrap.innerHTML = `
            <label class="block text-xs font-bold text-slate-600 mb-1">Tiêu chí kiểm định liên kết</label>
            <select id="evCriterionId" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:bg-white focus:outline-none"></select>
        `;
        grid.appendChild(wrap);
        selectEl = document.getElementById('evCriterionId');
    }

    selectEl.innerHTML = standardsData.map(s =>
        `<option value="${s.id}">${s.code}: ${s.name} (Đơn vị: ${s.department})</option>`
    ).join('');
}

function handleUploadEvidence(e) {
    e.preventDefault();
    const code = document.getElementById('evCode').value.trim();
    const name = document.getElementById('evName').value.trim();
    const criterionSelect = document.getElementById('evCriterionId');
    const criterionId = criterionSelect ? criterionSelect.value : standardsData[0].id;
    const criterion = standardsData.find(s => s.id === criterionId) || standardsData[0];

    const aiTag = `${criterion.code}: ${criterion.name}`;
    const randomConf = (90 + Math.random() * 9).toFixed(1) + '%';
    const today = new Date().toLocaleDateString('vi-VN');

    evidenceList.unshift({
        id: 'EV-' + Date.now(),
        code,
        criterionId: criterion.id,
        name,
        department: criterion.department,
        schoolYear: '2025-2026',
        aiTag,
        confidence: randomConf,
        status: 'Chờ duyệt',
        rejectReason: '',
        updatedAt: today,
        versions: ['v1.0 - Tải lên mới']
    });

    persistAllState();
    document.getElementById('evCode').value = '';
    document.getElementById('evName').value = '';

    renderEvidenceTable();
    updateDashboardStats();
    initGapChart();
    alert('Đã lưu minh chứng và liên kết với tiêu chí! Trạng thái hiện tại: Chờ duyệt.');
}

function approveEvidence(index) {
    if (!evidenceList[index]) return;
    evidenceList[index].status = 'Đã duyệt';
    evidenceList[index].rejectReason = '';
    evidenceList[index].updatedAt = new Date().toLocaleDateString('vi-VN');
    persistAllState();
    renderEvidenceTable();
    updateDashboardStats();
    initGapChart();
}

function rejectEvidence(index) {
    if (!evidenceList[index]) return;
    const reason = prompt('Nhập lý do từ chối minh chứng (hoặc để trống):', 'Thiếu căn cứ pháp lý hoặc chưa đủ thông tin');
    if (reason === null) return;
    evidenceList[index].status = 'Từ chối';
    evidenceList[index].rejectReason = reason.trim();
    evidenceList[index].updatedAt = new Date().toLocaleDateString('vi-VN');
    persistAllState();
    renderEvidenceTable();
    updateDashboardStats();
    initGapChart();
}

function renderEvidenceTable() {
    const tbody = document.getElementById('evidenceTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const isAdmin = (typeof currentUserRole !== 'undefined' && currentUserRole === 'Admin');

    evidenceList.forEach((item, index) => {
        const crit = standardsData.find(s => s.id === item.criterionId);
        const critLabel = item.aiTag || (crit ? `${crit.code}: ${crit.name}` : 'Chưa gán');

        let statusClass = 'bg-amber-50 text-amber-700';
        if (item.status === 'Đã duyệt') statusClass = 'bg-emerald-50 text-emerald-700';
        else if (item.status === 'Từ chối') statusClass = 'bg-rose-50 text-rose-700';

        const reasonNote = item.status === 'Từ chối' && item.rejectReason
            ? `<div class="text-[11px] text-rose-600 mt-0.5">Lý do: ${item.rejectReason}</div>`
            : '';

        const actionButtonsHtml = isAdmin
            ? `
                <button type="button" onclick="approveEvidence(${index})" class="text-emerald-600 hover:underline text-xs font-bold">Duyệt</button>
                <button type="button" onclick="rejectEvidence(${index})" class="text-amber-600 hover:underline text-xs font-bold">Từ chối</button>
                <button type="button" onclick="deleteEvidence(${index})" class="text-rose-500 hover:text-rose-700 text-xs font-bold">Xóa</button>
              `
            : `
                <button type="button" onclick="deleteEvidence(${index})" class="text-rose-500 hover:text-rose-700 text-xs font-bold">Xóa</button>
              `;

        tbody.innerHTML += `
            <tr class="hover:bg-slate-50 transition">
                <td class="p-3 font-bold text-blue-600 whitespace-nowrap">${item.code}</td>
                <td class="p-3 font-medium text-slate-800">
                    <div>${item.name}</div>
                    <div class="text-[11px] text-slate-400">${item.department || 'ĐH Hải Phòng'} • ${item.schoolYear || '2025-2026'}</div>
                    ${reasonNote}
                </td>
                <td class="p-3 text-slate-600">${critLabel}</td>
                <td class="p-3 font-bold text-emerald-600 whitespace-nowrap">${item.confidence}</td>
                <td class="p-3 whitespace-nowrap"><span class="px-2.5 py-1 ${statusClass} text-xs rounded-full font-semibold">${item.status}</span></td>
                <td class="p-3 whitespace-nowrap space-x-2">
                    ${actionButtonsHtml}
                </td>
            </tr>
        `;
    });
}
function deleteEvidence(index) {
    evidenceList.splice(index, 1);
    persistAllState();
    renderEvidenceTable();
    updateDashboardStats();
    initGapChart();
}

// Tính mức đáp ứng thực tế & khoảng cách (Gap) của từng tiêu chí từ minh chứng đã duyệt
function computeCriteriaMetrics() {
    return standardsData.map(crit => {
        const approvedCount = evidenceList.filter(
            ev => ev.criterionId === crit.id && ev.status === 'Đã duyệt'
        ).length;
        const totalLinkedCount = evidenceList.filter(ev => ev.criterionId === crit.id).length;
        const reqCount = Math.max(1, Number(crit.requiredEvidence) || 1);

        // Tỷ lệ đáp ứng minh chứng (tối đa 100%) kết hợp điểm tự đánh giá nếu có
        const evidenceRatio = Math.min(100, Math.round((approvedCount / reqCount) * 100));
        const actualScore = typeof crit.selfScore === 'number'
            ? Math.round(evidenceRatio * 0.6 + crit.selfScore * 0.4)
            : evidenceRatio;

        const targetScore = Number(crit.targetScore) || 100;
        const gap = actualScore - targetScore; // Giá trị âm thể hiện mức thiếu hụt so với chuẩn

        return {
            ...crit,
            approvedCount,
            totalLinkedCount,
            actualScore,
            gap
        };
    });
}

function updateDashboardStats() {
    const statEl = document.getElementById('statTotalEvidence');
    if (statEl) statEl.innerText = evidenceList.length;

    const metrics = computeCriteriaMetrics();
    const avgScore = metrics.length
        ? (metrics.reduce((sum, m) => sum + m.actualScore, 0) / metrics.length).toFixed(1)
        : '0.0';

    const rateEl = document.querySelector('#tab-dashboard h3.text-2xl.font-black.text-slate-800');
    const cards = document.querySelectorAll('#tab-dashboard .grid > div');
    if (cards.length >= 4) {
        const rateHeading = cards[1].querySelector('h3');
        const warnHeading = cards[2].querySelector('h3');
        const pdcaHeading = cards[3].querySelector('h3');

        if (rateHeading) rateHeading.innerText = `${avgScore}%`;
        const warningCount = metrics.filter(m => m.gap < -10 || m.approvedCount < m.requiredEvidence).length;
        if (warnHeading) warnHeading.innerText = String(warningCount).padStart(2, '0');
        const activePdca = pdcaData.filter(p => p.status !== 'Hoàn thành').length;
        if (pdcaHeading) pdcaHeading.innerText = String(activePdca).padStart(2, '0');
    } else if (rateEl) {
        rateEl.innerText = `${avgScore}%`;
    }
}

function renderAdminUserTable() {
    const tbody = document.getElementById('adminUserTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    systemUsers.forEach((user, index) => {
        const statusBadge = user.status === 'Hoạt động'
            ? '<span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-full font-semibold">Hoạt động</span>'
            : '<span class="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs rounded-full font-semibold">Đã khóa</span>';
        const actionBtn = user.status === 'Hoạt động'
            ? `<button onclick="toggleUserStatus(${index})" class="text-rose-600 hover:underline text-xs font-bold">Khóa tài khoản</button>`
            : `<button onclick="toggleUserStatus(${index})" class="text-emerald-600 hover:underline text-xs font-bold">Mở khóa</button>`;
        tbody.innerHTML += `
            <tr class="hover:bg-slate-50 transition">
                <td class="p-3 font-bold text-slate-800">${user.name} <span class="text-[11px] font-normal text-slate-400">(${user.department || 'HPU'})</span></td>
                <td class="p-3 text-slate-600">${user.email}</td>
                <td class="p-3 font-medium text-blue-600">${user.role}</td>
                <td class="p-3">${statusBadge}</td>
                <td class="p-3">${actionBtn}</td>
            </tr>
        `;
    });
}

function toggleUserStatus(index) {
    systemUsers[index].status = systemUsers[index].status === 'Hoạt động' ? 'Đã khóa' : 'Hoạt động';
    persistAllState();
    renderAdminUserTable();
}

function openAddUserModal() { document.getElementById('addUserModal').classList.remove('hidden'); }
function closeAddUserModal() { document.getElementById('addUserModal').classList.add('hidden'); }

function handleAddNewUser(e) {
    e.preventDefault();
    const name = document.getElementById('newUserName').value.trim();
    const code = document.getElementById('newUserCode').value.trim();
    const email = document.getElementById('newUserEmail').value.trim();
    const pass = document.getElementById('newUserPass').value.trim();
    const roleSelect = document.getElementById('newUserRole').value;
    const className = document.getElementById('newUserClass')?.value.trim() || '';
    const position = document.getElementById('newUserPosition')?.value.trim() || '';
    const faculty = (
        document.getElementById('newUserFacultyStudent')?.value.trim() ||
        document.getElementById('newUserFacultyLecturer')?.value.trim() ||
        'ĐH Hải Phòng'
    );

    const roleMeta = [];
    if (className) roleMeta.push(`Lớp ${className}`);
    if (position) roleMeta.push(position);
    const displayName = roleMeta.length
        ? `${name} (${code}) - ${roleMeta.join(' • ')}`
        : `${name} (${code})`;

    systemUsers.unshift({
        name: displayName,
        email,
        pass,
        role: roleSelect,
        department: faculty,
        className,
        position,
        status: 'Hoạt động'
    });
    persistAllState();
    closeAddUserModal();
    renderAdminUserTable();
    alert(`Đã cấp thành công tài khoản cho ${name}!`);
    e.target.reset();
}

function openSurveyModal() { document.getElementById('addSurveyModal').classList.remove('hidden'); }
function closeSurveyModal() { document.getElementById('addSurveyModal').classList.add('hidden'); }

function handleCreateSurvey(e) {
    e.preventDefault();
    const title = document.getElementById('surveyTitleInput').value.trim();
    const target = document.getElementById('surveyTargetInput').value;
    const date = document.getElementById('surveyDateInput').value;

    const table = document.getElementById('surveyManagementTable');
    table.innerHTML += `
        <tr>
            <td class="p-3 font-bold text-slate-800">${title}</td>
            <td class="p-3 text-blue-600 font-semibold">${target}</td>
            <td class="p-3 text-slate-500">${date}</td>
            <td class="p-3"><span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full font-bold">Đang mở</span></td>
            <td class="p-3"><button onclick="this.closest('tr').remove()" class="text-rose-600 hover:underline font-bold">Xóa</button></td>
        </tr>
    `;

    closeSurveyModal();
    alert(`Đã tạo và phát hành đợt khảo sát "${title}" thành công cho ${target}!`);
    e.target.reset();
}

function renderSurveyHistory() {
    const tbody = document.getElementById('surveyHistoryBody');
    if (!tbody) return;
    tbody.innerHTML = surveyHistoryList.map(item => `
        <tr>
            <td class="p-2.5 font-medium text-slate-800">${item.title}</td>
            <td class="p-2.5 text-slate-500">${item.date}</td>
            <td class="p-2.5"><span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-bold">${item.status}</span></td>
        </tr>
    `).join('');
}

function handleSurveySubmit(e) {
    e.preventDefault();
    const q1 = document.getElementById('surveyQ1').value;
    const today = new Date().toLocaleDateString('vi-VN');
    surveyHistoryList.push({
        title: `Khảo sát học phần trực tuyến (${q1})`,
        date: today,
        status: 'Đã hoàn thành'
    });
    persistAllState();
    renderSurveyHistory();
    document.getElementById('surveyComment').value = '';
    alert('Cảm ơn bạn đã hoàn thành phiếu khảo sát chất lượng!');
}

function renderPDCA() {
    const container = document.getElementById('pdcaList');
    if (!container) return;
    container.innerHTML = '';
    pdcaData.forEach((item, idx) => {
        const crit = standardsData.find(s => s.id === item.criterionId);
        const critTag = crit ? ` • Gắn ${crit.code}` : '';
        container.innerHTML += `
            <div class="p-4 border border-slate-200 rounded-xl bg-slate-50 flex justify-between items-center gap-4">
                <div>
                    <span class="text-xs font-bold text-indigo-600 uppercase">${item.phase}${critTag}</span>
                    <h4 class="font-bold text-sm text-slate-800 mt-1">${item.title}</h4>
                    <p class="text-[11px] text-slate-500 mt-0.5">Phụ trách: ${item.owner || 'Đơn vị'} • Hạn: ${item.dueDate || 'Đang cập nhật'}</p>
                </div>
                <button onclick="cyclePDCAStatus(${idx})" class="px-3 py-1 bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold rounded-lg text-slate-700 shrink-0">${item.status}</button>
            </div>
        `;
    });
}

function cyclePDCAStatus(idx) {
    const order = ['Chưa bắt đầu', 'Đang thực hiện', 'Hoàn thành'];
    const current = pdcaData[idx].status;
    const next = order[(order.indexOf(current) + 1) % order.length];
    pdcaData[idx].status = next;
    persistAllState();
    renderPDCA();
    updateDashboardStats();
}

let gapChartInstance = null;

function initGapChart() {
    const canvasEl = document.getElementById('gapChart');
    if (!canvasEl) return;
    if (gapChartInstance) gapChartInstance.destroy();

    const metrics = computeCriteriaMetrics();
    const labels = metrics.map(m => m.shortLabel);
    const actualValues = metrics.map(m => m.actualScore);
    const gapValues = metrics.map(m => m.gap);

    const ctx = canvasEl.getContext('2d');
    gapChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    label: 'Mức đáp ứng hiện tại (%)',
                    data: actualValues,
                    backgroundColor: '#2563eb',
                    borderRadius: 8
                },
                {
                    label: 'Khoảng cách so với chuẩn (Gap %)',
                    data: gapValues,
                    backgroundColor: '#f59e0b',
                    borderRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    min: -100,
                    max: 100
                }
            }
        }
    });
}

let questionCount = 2;

function addQuestionField() {
    questionCount++;
    const container = document.getElementById('surveyQuestionsContainer');
    if (!container) return;

    const newDiv = document.createElement('div');
    newDiv.className = 'flex items-center space-x-2 bg-white p-2 rounded border border-slate-200';
    newDiv.innerHTML = `
        <span class="text-xs font-bold text-slate-500">${questionCount}.</span>
        <input type="text" placeholder="Nhập nội dung câu hỏi mới..." class="flex-1 px-2 py-1 border border-slate-200 rounded text-xs focus:outline-none">
        <select class="px-2 py-1 border border-slate-200 rounded text-[10px] bg-slate-50 font-semibold text-slate-600">
            <option value="Trắc nghiệm">Trắc nghiệm</option>
            <option value="Tự luận">Tự luận</option>
        </select>
        <button type="button" onclick="this.parentElement.remove()" class="text-rose-500 font-bold text-xs px-1 hover:bg-rose-50 rounded">&times;</button>
    `;
    container.appendChild(newDiv);
}
let nlpBenchmarkData = null;

async function loadNLPResults(showAlert = false) {
    const metaEl = document.getElementById('nlpDatasetMeta');
    const tbody = document.getElementById('nlpModelTableBody');

    try {
        const res = await fetch('./nlp_results.json?t=' + Date.now());
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        nlpBenchmarkData = data;

        if (metaEl) {
            metaEl.innerText = `Tổng mẫu: ${data.total_samples ?? '-'} • Tập kiểm tra: ${data.test_samples ?? '-'} • Nguồn: nlp_results.json`;
        }

        if (tbody) {
            const models = Array.isArray(data.model_comparison) ? data.model_comparison : [];
            if (!models.length) {
                tbody.innerHTML = `<tr><td colspan="6" class="p-3 text-center text-slate-400">File nlp_results.json chưa có dữ liệu model_comparison</td></tr>`;
            } else {
                tbody.innerHTML = models.map(m => `
                    <tr class="hover:bg-slate-50 transition">
                        <td class="p-3 font-bold text-slate-800">${m.model}</td>
                        <td class="p-3 font-bold text-blue-600">${m.accuracy}%</td>
                        <td class="p-3 text-slate-700">${m.precision_macro}%</td>
                        <td class="p-3 text-slate-700">${m.recall_macro}%</td>
                        <td class="p-3 font-bold text-emerald-600">${m.f1_macro}%</td>
                        <td class="p-3 text-slate-700">${m.f1_weighted}%</td>
                    </tr>
                `).join('');
            }
        }

        if (showAlert) {
            alert('Đã tải lại kết quả đánh giá mô hình NLP từ nlp_results.json!');
        }
    } catch (err) {
        console.warn('Không đọc được nlp_results.json:', err);
        if (metaEl) {
            metaEl.innerText = 'Chưa tải được nlp_results.json (hãy chạy qua Live Server và chạy python nlp_pipeline.py).';
        }
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="6" class="p-3 text-center text-amber-600">Không tìm thấy hoặc chưa thể đọc nlp_results.json</td></tr>`;
        }
        if (showAlert) {
            alert('Không đọc được nlp_results.json. Kiểm tra lại Live Server và file nlp_results.json.');
        }
    }
}
const SURVEY_CAMPAIGNS_KEY = 'hpu_qms_survey_campaigns_v1';
const SURVEY_RESPONSES_KEY = 'hpu_qms_survey_responses_v1';

const defaultSurveyCampaigns = [
    {
        id: 'KS-2026-01',
        title: 'Đánh giá chất lượng học phần & Giảng dạy HK1 (2026-2027)',
        target: 'Sinh viên toàn trường',
        deadline: '30/11/2026',
        status: 'Đang mở',
        questions: [
            { id: 'Q1', text: 'Mức độ hài lòng về nội dung chương trình học?', type: 'Trắc nghiệm' },
            { id: 'Q2', text: 'Ý kiến đóng góp cải thiện chất lượng:', type: 'Tự luận' }
        ]
    }
];

let surveyCampaigns = loadFromStorage(SURVEY_CAMPAIGNS_KEY, defaultSurveyCampaigns);
let surveyResponses = loadFromStorage(SURVEY_RESPONSES_KEY, []);

function saveSurveyState() {
    saveToStorage(SURVEY_CAMPAIGNS_KEY, surveyCampaigns);
    saveToStorage(SURVEY_RESPONSES_KEY, surveyResponses);
}

// Ghi đè handleCreateSurvey để lưu bền vững vào localStorage
function handleCreateSurvey(e) {
    e.preventDefault();
    const title = document.getElementById('surveyTitleInput').value.trim();
    const target = document.getElementById('surveyTargetInput').value;
    const date = document.getElementById('surveyDateInput').value;

    const qContainer = document.getElementById('surveyQuestionsContainer');
    const questions = [];
    if (qContainer) {
        qContainer.querySelectorAll('input[type="text"]').forEach((inp, idx) => {
            const qText = inp.value.trim();
            if (qText) {
                const sel = inp.parentElement.querySelector('select');
                questions.push({
                    id: 'Q' + (idx + 1),
                    text: qText,
                    type: sel ? sel.value : 'Trắc nghiệm'
                });
            }
        });
    }
    if (!questions.length) {
        questions.push({ id: 'Q1', text: 'Mức độ hài lòng chung về đợt khảo sát?', type: 'Trắc nghiệm' });
    }

    surveyCampaigns.unshift({
        id: 'KS-' + Date.now(),
        title,
        target,
        deadline: date,
        status: 'Đang mở',
        questions
    });
    saveSurveyState();
    renderSurveyManagementTable();
    renderSurveyStats();

    closeSurveyModal();
    alert(`Đã tạo và lưu đợt khảo sát "${title}" cho ${target}!`);
    e.target.reset();
}

function renderSurveyManagementTable() {
    const table = document.getElementById('surveyManagementTable');
    if (!table) return;
    table.innerHTML = surveyCampaigns.map((c, idx) => `
        <tr>
            <td class="p-3 font-bold text-slate-800">${c.title} <span class="text-[11px] font-normal text-slate-400">(${c.questions.length} câu hỏi)</span></td>
            <td class="p-3 text-blue-600 font-semibold">${c.target}</td>
            <td class="p-3 text-slate-500">${c.deadline}</td>
            <td class="p-3"><span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full font-bold">${c.status}</span></td>
            <td class="p-3"><button onclick="deleteSurveyCampaign(${idx})" class="text-rose-600 hover:underline font-bold">Xóa</button></td>
        </tr>
    `).join('');
}

function deleteSurveyCampaign(idx) {
    surveyCampaigns.splice(idx, 1);
    saveSurveyState();
    renderSurveyManagementTable();
}

// Lưu câu trả lời thật và cập nhật thống kê
function handleSurveySubmit(e) {
    e.preventDefault();
    const q1 = document.getElementById('surveyQ1').value;
    const comment = document.getElementById('surveyComment').value.trim();
    const today = new Date().toLocaleDateString('vi-VN');
    const activeCampaign = surveyCampaigns[0] || defaultSurveyCampaigns[0];

    surveyResponses.push({
        campaignId: activeCampaign.id,
        campaignTitle: activeCampaign.title,
        q1,
        comment,
        submittedAt: today
    });

    surveyHistoryList.push({
        title: `${activeCampaign.title} (${q1})`,
        date: today,
        status: 'Đã hoàn thành'
    });

    persistAllState();
    saveSurveyState();
    renderSurveyHistory();
    renderSurveyStats();

    document.getElementById('surveyComment').value = '';
    alert('Đã lưu phiếu khảo sát và cập nhật thống kê kết quả!');
}

function renderSurveyStats() {
    const countEl = document.getElementById('surveyResponseCount');
    const container = document.getElementById('surveyStatsContainer');
    if (countEl) countEl.innerText = `${surveyResponses.length} lượt phản hồi`;
    if (!container) return;

    if (!surveyResponses.length) {
        container.innerHTML = `<div class="p-3 rounded-xl bg-slate-50 text-slate-400">Chưa có phản hồi mới nào được ghi nhận.</div>`;
        return;
    }

    const counts = {};
    const comments = [];
    surveyResponses.forEach(r => {
        counts[r.q1] = (counts[r.q1] || 0) + 1;
        if (r.comment) comments.push(`${r.submittedAt}: ${r.comment}`);
    });

    const summaryHtml = Object.entries(counts).map(([label, num]) => {
        const pct = Math.round((num / surveyResponses.length) * 100);
        return `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span class="font-semibold text-slate-700">Câu 1 — ${label}</span>
                <span class="font-bold text-blue-600">${num} phiếu (${pct}%)</span>
            </div>
        `;
    }).join('');

    const commentsHtml = comments.length
        ? `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
               <div class="font-bold text-slate-700">Câu 2 — Ý kiến đóng góp gần đây:</div>
               ${comments.slice(-3).map(c => `<div class="text-slate-600">• ${c}</div>`).join('')}
           </div>`
        : '';

    container.innerHTML = summaryHtml + commentsHtml;
}
function populatePDCACriterionSelect() {
    const sel = document.getElementById('pdcaCriterionId');
    if (!sel) return;
    const metrics = computeCriteriaMetrics();
    sel.innerHTML = metrics.map(m =>
        `<option value="${m.id}">${m.code} (Gap: ${m.gap}%)</option>`
    ).join('');
}

function handleAddPDCA(e) {
    e.preventDefault();
    const phase = document.getElementById('pdcaPhase').value;
    const criterionId = document.getElementById('pdcaCriterionId').value;
    const title = document.getElementById('pdcaTitle').value.trim();
    const owner = document.getElementById('pdcaOwner').value.trim() || 'Đơn vị phụ trách';
    const dueDate = document.getElementById('pdcaDueDate').value.trim() || 'Đang cập nhật';

    pdcaData.unshift({
        id: 'PDCA-' + Date.now(),
        criterionId,
        phase,
        title,
        owner,
        dueDate,
        status: 'Chưa bắt đầu'
    });

    persistAllState();
    if (typeof addAuditLog === 'function') {
        addAuditLog(`Thêm kế hoạch PDCA (${phase}): ${title}`);
    }
    renderPDCA();
    updateDashboardStats();
    if (typeof renderAuditLogs === 'function') {
        renderAuditLogs();
    }
    e.target.reset();
    populatePDCACriterionSelect();
}

function editPDCAItem(idx) {
    const item = pdcaData[idx];
    if (!item) return;
    const nextTitle = prompt('Cập nhật nội dung cải tiến:', item.title);
    if (nextTitle === null) return;
    const nextOwner = prompt('Cập nhật người/đơn vị phụ trách:', item.owner || '');
    if (nextOwner === null) return;
    const nextDue = prompt('Cập nhật hạn hoàn thành:', item.dueDate || '');
    if (nextDue === null) return;

    item.title = nextTitle.trim() || item.title;
    item.owner = nextOwner.trim() || item.owner;
    item.dueDate = nextDue.trim() || item.dueDate;
    persistAllState();
    renderPDCA();
}

function deletePDCAItem(idx) {
    pdcaData.splice(idx, 1);
    persistAllState();
    renderPDCA();
    updateDashboardStats();
}

function renderPDCA() {
    populatePDCACriterionSelect();
    const container = document.getElementById('pdcaList');
    if (!container) return;
    const metrics = computeCriteriaMetrics();

    container.innerHTML = pdcaData.map((item, idx) => {
        const crit = metrics.find(m => m.id === item.criterionId);
        const gapInfo = crit ? ` • ${crit.code} (Gap: ${crit.gap}%)` : '';
        return `
            <div class="p-4 border border-slate-200 rounded-xl bg-slate-50 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <div>
                    <span class="text-xs font-bold text-indigo-600 uppercase">${item.phase}${gapInfo}</span>
                    <h4 class="font-bold text-sm text-slate-800 mt-1">${item.title}</h4>
                    <p class="text-[11px] text-slate-500 mt-0.5">Phụ trách: ${item.owner || 'Đơn vị'} • Hạn: ${item.dueDate || 'Đang cập nhật'}</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" onclick="cyclePDCAStatus(${idx})" style="width: auto;" class="w-auto px-3 py-1 bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold rounded-lg text-slate-700">${item.status}</button>
                    <button type="button" onclick="editPDCAItem(${idx})" style="width: auto;" class="w-auto px-2.5 py-1 text-blue-600 hover:underline text-xs font-bold">Sửa</button>
                    <button type="button" onclick="deletePDCAItem(${idx})" style="width: auto;" class="w-auto px-2.5 py-1 text-rose-600 hover:underline text-xs font-bold">Xóa</button>
                </div>
            </div>
        `;
    }).join('');
}
const SELF_ASSESSMENT_KEY = 'hpu_qms_self_assessment_v1';

let selfAssessmentList = loadFromStorage(SELF_ASSESSMENT_KEY, []);

function populateSelfAssessmentSelect() {
    const sel = document.getElementById('saCriterionId');
    if (!sel) return;
    sel.innerHTML = standardsData.map(s =>
        `<option value="${s.id}">${s.code}: ${s.name}</option>`
    ).join('');
}

function handleSaveSelfAssessment(e) {
    e.preventDefault();
    const criterionId = document.getElementById('saCriterionId').value;
    const score = Math.max(0, Math.min(100, Number(document.getElementById('saScore').value) || 0));
    const strength = document.getElementById('saStrength').value.trim() || 'Đang cập nhật';
    const weakness = document.getElementById('saWeakness').value.trim() || 'Không có tồn tại lớn';
    const updatedAt = new Date().toLocaleDateString('vi-VN');

    // Cập nhật điểm tự đánh giá vào tiêu chí
    const crit = standardsData.find(s => s.id === criterionId);
    if (crit) crit.selfScore = score;

    const existingIdx = selfAssessmentList.findIndex(item => item.criterionId === criterionId);
    const record = { criterionId, score, strength, weakness, updatedAt };
    if (existingIdx >= 0) {
        selfAssessmentList[existingIdx] = record;
    } else {
        selfAssessmentList.push(record);
    }

    persistAllState();
    saveToStorage(SELF_ASSESSMENT_KEY, selfAssessmentList);
    renderSelfAssessmentTable();
    updateDashboardStats();
    initGapChart();

    e.target.reset();
    populateSelfAssessmentSelect();
    alert('Đã lưu phiếu tự đánh giá và cập nhật chỉ số hệ thống!');
}

function renderSelfAssessmentTable() {
    populateSelfAssessmentSelect();
    const tbody = document.getElementById('selfAssessmentTableBody');
    if (!tbody) return;

    const metrics = computeCriteriaMetrics();
    tbody.innerHTML = metrics.map(m => {
        const sa = selfAssessmentList.find(x => x.criterionId === m.id);
        const scoreVal = sa ? `${sa.score}%` : `${m.selfScore ?? '-'}%`;
        const strengthVal = sa ? sa.strength : 'Chưa ghi nhận';
        const weaknessVal = sa ? sa.weakness : 'Chưa ghi nhận';
        return `
            <tr class="hover:bg-slate-50 transition">
                <td class="p-3 font-bold text-slate-800">${m.code}: ${m.name}</td>
                <td class="p-3 font-bold text-blue-600">${scoreVal}</td>
                <td class="p-3 text-slate-700">${m.actualScore}% (Gap: ${m.gap}%)</td>
                <td class="p-3 text-slate-600">${strengthVal}</td>
                <td class="p-3 text-amber-700">${weaknessVal}</td>
            </tr>
        `;
    }).join('');
}

function buildReportText() {
    const metrics = computeCriteriaMetrics();
    const lines = [
        'BÁO CÁO TỰ ĐÁNH GIÁ & QUẢN LÝ CHẤT LƯỢNG (SMART QMS - ĐH HẢI PHÒNG)',
        `Ngày xuất báo cáo: ${new Date().toLocaleString('vi-VN')}`,
        '====================================================================',
        '',
        '1. TỔNG HỢP TIÊU CHÍ, MỨC ĐÁP ỨNG & KHOẢNG CÁCH (GAP)',
        ...metrics.map(m =>
            `- ${m.code} (${m.name}): Đáp ứng ${m.actualScore}% | Gap ${m.gap}% | Minh chứng duyệt ${m.approvedCount}/${m.requiredEvidence}`
        ),
        '',
        '2. KẾT QUẢ TỰ ĐÁNH GIÁ CHI TIẾT',
        ...(selfAssessmentList.length
            ? selfAssessmentList.map(sa => {
                const c = standardsData.find(s => s.id === sa.criterionId);
                return `- ${c ? c.code : sa.criterionId} | Điểm: ${sa.score}% | Điểm mạnh: ${sa.strength} | Cần cải thiện: ${sa.weakness}`;
            })
            : ['- Chưa có bản ghi tự đánh giá mới.']),
        '',
        '3. KẾ HOẠCH CẢI TIẾN PDCA',
        ...pdcaData.map(p => `- [${p.status}] ${p.phase}: ${p.title} (Phụ trách: ${p.owner}, Hạn: ${p.dueDate})`),
        '',
        '4. TỔNG HỢP KHẢO SÁT',
        `- Tổng số lượt phản hồi đã ghi nhận: ${typeof surveyResponses !== 'undefined' ? surveyResponses.length : 0}`
    ];
    return lines.join('\n');
}

function exportQMSReport(type = 'txt') {
    const stamp = new Date().toISOString().slice(0, 10);
    let content = '';
    let mime = 'text/plain;charset=utf-8';
    let filename = `bao-cao-qms-hpu-${stamp}.txt`;

    if (type === 'json') {
        content = JSON.stringify({
            exportedAt: new Date().toISOString(),
            metrics: computeCriteriaMetrics(),
            selfAssessments: selfAssessmentList,
            evidenceList,
            pdcaData,
            surveyResponses: typeof surveyResponses !== 'undefined' ? surveyResponses : [],
            nlpResults: typeof nlpBenchmarkData !== 'undefined' ? nlpBenchmarkData : null
        }, null, 2);
        mime = 'application/json;charset=utf-8';
        filename = `bao-cao-qms-hpu-${stamp}.json`;
    } else {
        content = buildReportText();
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}
const AUDIT_LOG_KEY = 'hpu_qms_audit_logs_v1';
const PLO_CLO_KEY = 'hpu_qms_plo_clo_v1';

const defaultPloClo = [
    { code: 'PLO1', title: 'Vận dụng kiến thức nền tảng và chuyên ngành CNTT/Kinh tế/Ngôn ngữ', criterionId: 'TC-01', target: 85, current: 88 },
    { code: 'PLO2 - CLO3', title: 'Phân tích, thiết kế và đánh giá giải pháp đáp ứng chuẩn đầu ra học phần', criterionId: 'TC-02', target: 80, current: 82 },
    { code: 'PLO4 - CLO5', title: 'Làm việc nhóm, giao tiếp hiệu quả và cải tiến chất lượng liên tục', criterionId: 'TC-06', target: 80, current: 78 }
];

let auditLogs = loadFromStorage(AUDIT_LOG_KEY, []);
let ploCloData = loadFromStorage(PLO_CLO_KEY, defaultPloClo);

function addAuditLog(action) {
    const roleLabel = currentUserRole || 'Khách';
    const timeStr = new Date().toLocaleString('vi-VN');
    auditLogs.unshift({
        id: 'LOG-' + Date.now(),
        role: roleLabel,
        action,
        time: timeStr
    });
    auditLogs = auditLogs.slice(0, 50);
    saveToStorage(AUDIT_LOG_KEY, auditLogs);
    renderAuditLogs();
}

function renderAuditLogs() {
    const el = document.getElementById('auditLogList');
    if (!el) return;
    if (!auditLogs.length) {
        el.innerHTML = `<div class="p-3 rounded-xl bg-slate-50 text-slate-400">Chưa có nhật ký thao tác nào.</div>`;
        return;
    }
    el.innerHTML = auditLogs.map(log => `
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
            <div>
                <span class="font-bold text-blue-900">[${log.role}]</span>
                <span class="text-slate-700">${log.action}</span>
            </div>
            <span class="text-[11px] text-slate-400 shrink-0">${log.time}</span>
        </div>
    `).join('');
}

function clearAuditLogs() {
    auditLogs = [];
    saveToStorage(AUDIT_LOG_KEY, auditLogs);
    renderAuditLogs();
}

function renderPloClo() {
    const el = document.getElementById('ploCloList');
    if (!el) return;
    const metrics = computeCriteriaMetrics();

    el.innerHTML = ploCloData.map(item => {
        const crit = metrics.find(m => m.id === item.criterionId);
        const achieved = crit ? Math.max(item.current, Math.min(100, Math.round((item.current + crit.actualScore) / 2))) : item.current;
        const ok = achieved >= item.target;
        return `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="flex items-center justify-between font-bold">
                    <span class="text-slate-800">${item.code} (${item.criterionId})</span>
                    <span class="${ok ? 'text-emerald-600' : 'text-amber-600'}">${achieved}% / Mục tiêu ${item.target}%</span>
                </div>
                <p class="text-slate-600 mt-1">${item.title}</p>
            </div>
        `;
    }).join('');
}
document.addEventListener('DOMContentLoaded', () => {
    if (typeof renderPloClo === 'function') renderPloClo();
    if (typeof renderAuditLogs === 'function') renderAuditLogs();
});
document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('evFile');
    const nameInput = document.getElementById('evName');
    if (fileInput && nameInput) {
        fileInput.addEventListener('change', () => {
            const file = fileInput.files && fileInput.files[0];
            if (file && !nameInput.value.trim()) {
                nameInput.value = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
            }
        });
    }
});
function toggleRoleExtraFields() {
    const roleSelect = document.getElementById('newUserRole'); // đổi id nếu select vai trò đang dùng id khác
    const studentBox = document.getElementById('studentExtraFields');
    const lecturerBox = document.getElementById('lecturerExtraFields');
    if (!roleSelect || !studentBox || !lecturerBox) return;

    const val = (roleSelect.value || '').toLowerCase();
    const isStudent = val.includes('sinh') || val === 'sinhvien';
    const isLecturer = val.includes('giảng') || val === 'giangvien';

    studentBox.classList.toggle('hidden', !isStudent);
    lecturerBox.classList.toggle('hidden', !isLecturer);
}

document.addEventListener('DOMContentLoaded', () => {
    const roleSelect = document.getElementById('newUserRole');
    if (roleSelect) {
        roleSelect.addEventListener('change', toggleRoleExtraFields);
        toggleRoleExtraFields();
    }
});
const SURVEY_AUN_TEMPLATES = {
    course_student: [
        { text: 'Mức độ làm rõ chuẩn đầu ra (CLO) và nội dung chương trình học?', type: 'likert5' },
        { text: 'Phương pháp giảng dạy, tài liệu và kiểm tra đánh giá có phù hợp?', type: 'likert5' },
        { text: 'Ý kiến đóng góp cải thiện chất lượng học phần & giảng dạy?', type: 'text' }
    ],
    lecturer_support: [
        { text: 'Mức độ đáp ứng của phòng học, thiết bị, học liệu & hạ tầng số?', type: 'likert5' },
        { text: 'Quy trình hành chính và hỗ trợ chuyên môn có thuận tiện?', type: 'likert5' },
        { text: 'Đề xuất cải tiến môi trường làm việc và đào tạo?', type: 'text' }
    ],
    alumni_employer: [
        { text: 'Mức độ đáp ứng kiến thức, kỹ năng và thái độ của người học với công việc?', type: 'likert5' },
        { text: 'Góp ý cập nhật chương trình đào tạo sát nhu cầu thực tế?', type: 'text' }
    ]
};

function loadSurveyStore() {
    return {
        surveys: JSON.parse(localStorage.getItem('qms_surveys_v2') || 'null'),
        responses: JSON.parse(localStorage.getItem('qms_survey_responses_v2') || '[]')
    };
}

function saveSurveyStore(surveys, responses) {
    localStorage.setItem('qms_surveys_v2', JSON.stringify(surveys));
    localStorage.setItem('qms_survey_responses_v2', JSON.stringify(responses));
}

function toggleSurveyScopeFields() {
    const target = document.getElementById('surveyTargetInput')?.value || '';
    const box = document.getElementById('surveyScopeDetailBox');
    const label = document.getElementById('surveyScopeDetailLabel');
    const facSel = document.getElementById('surveyFacultyScope');
    const clsInp = document.getElementById('surveyClassScope');
    if (!box || !facSel || !clsInp) return;

    if (target === 'Sinh viên theo Khoa') {
        box.classList.remove('hidden');
        if (label) label.textContent = 'Chọn Khoa áp dụng';
        facSel.classList.remove('hidden');
        clsInp.classList.add('hidden');
    } else if (target === 'Sinh viên theo Lớp') {
        box.classList.remove('hidden');
        if (label) label.textContent = 'Nhập Lớp áp dụng';
        facSel.classList.add('hidden');
        clsInp.classList.remove('hidden');
    } else {
        box.classList.add('hidden');
        facSel.classList.add('hidden');
        clsInp.classList.add('hidden');
    }
}

function applySurveyTemplate(key) {
    const list = SURVEY_AUN_TEMPLATES[key];
    const container = document.getElementById('surveyQuestionsContainer');
    if (!list || !container) return;

    container.innerHTML = list.map((q, i) => {
        const isLikert = q.type === 'likert5';
        const badge = isLikert
            ? '<span class="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold">Likert 1–5</span>'
            : '<span class="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-semibold">Tự luận</span>';
        return `<div class="flex items-center justify-between text-xs bg-white p-2 rounded border border-slate-100" data-q-type="${q.type}">
            <span class="font-bold text-slate-700">${i + 1}. ${q.text}</span>${badge}
        </div>`;
    }).join('');
}

function classifySurveyText(txt = '') {
    const s = txt.toLowerCase();
    if (s.includes('phòng') || s.includes('máy') || s.includes('wifi') || s.includes('thiết bị') || s.includes('thư viện')) return 'Cơ sở vật chất';
    if (s.includes('đề cương') || s.includes('giáo trình') || s.includes('thực hành') || s.includes('điểm') || s.includes('chương trình')) return 'Chương trình & Đánh giá';
    if (s.includes('tốt') || s.includes('nhiệt tình') || s.includes('hài lòng') || s.includes('hay')) return 'Phản hồi tích cực';
    return 'Góp ý khác';
}

function isSurveyExpired(deadlineStr) {
    if (!deadlineStr) return false;
    const end = new Date(`${deadlineStr}T23:59:59`);
    return !Number.isNaN(end.getTime()) && Date.now() > end.getTime();
}

function toggleSurveyStatus(surveyId) {
    const store = loadSurveyStore();
    if (!Array.isArray(store.surveys)) return;
    store.surveys = store.surveys.map(sv => {
        if (sv.id !== surveyId) return sv;
        const nextStatus = sv.status === 'Đã đóng' ? 'Đang mở' : 'Đã đóng';
        return { ...sv, status: nextStatus, deadline: nextStatus === 'Đang mở' && isSurveyExpired(sv.deadline) ? '' : sv.deadline };
    });
    saveSurveyStore(store.surveys, store.responses);
    if (typeof renderSurveyHistory === 'function') renderSurveyHistory();
}

function pushSurveyGapToAction(surveyTitle, questionText, avgText) {
    const item = {
        id: `PDCA-KS-${Date.now().toString().slice(-4)}`,
        phase: 'Plan (Lập kế hoạch)',
        title: `Cải tiến từ khảo sát "${surveyTitle}": ${questionText} (${avgText})`,
        owner: 'Đơn vị phụ trách & ĐBCL',
        status: 'Đang thực hiện',
        source: 'Khảo sát chất lượng'
    };
    const pdcaList = JSON.parse(localStorage.getItem('pdcaData') || '[]');
    pdcaList.unshift(item);
    localStorage.setItem('pdcaData', JSON.stringify(pdcaList));
    if (typeof renderPDCA === 'function') renderPDCA();
    alert(`Đã đưa mục cải tiến vào PDCA/Gap: "${item.title}"`);
}

function isSurveyVisibleForUser(survey, user = {}) {
    if (!survey) return false;
    if (survey.status === 'Đã đóng') return false;

    const role = (user.role || '').toLowerCase();
    const target = (survey.target || survey.targetAudience || '').trim();
    const userFaculty = (user.faculty || user.department || '').trim().toLowerCase();
    const userClass = (user.className || '').trim().toLowerCase();

    if (role.includes('sinh')) {
        if (target === 'Sinh viên toàn trường') return true;
        if (target === 'Sinh viên theo Khoa') {
            return Boolean(userFaculty) && (survey.scopeFaculty || '').trim().toLowerCase() === userFaculty;
        }
        if (target === 'Sinh viên theo Lớp') {
            return Boolean(userClass) && (survey.scopeClass || '').trim().toLowerCase() === userClass;
        }
        return false;
    }

    if (role.includes('giảng')) {
        if (target.toLowerCase().includes('sinh viên')) return false;
        return target === 'Giảng viên các Khoa' || target.toLowerCase().includes('giảng viên') || target === '';
    }

    return true;
}

function getActiveSurveysForCurrentUser() {
    const store = typeof loadSurveyStore === 'function'
        ? loadSurveyStore()
        : { surveys: JSON.parse(localStorage.getItem('qms_surveys_v2') || '[]'), responses: [] };

    const surveys = Array.isArray(store.surveys) ? store.surveys : [];
    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');

    return surveys.filter(sv => {
        if (typeof isSurveyVisibleForUser === 'function') {
            return isSurveyVisibleForUser(sv, currentUser);
        }
        const expired = typeof isSurveyExpired === 'function' ? isSurveyExpired(sv.deadline) : false;
        return sv.status !== 'Đã đóng' && !expired;
    });
}

function renderRoleSurveyForm(surveyId, containerId = 'dynamicSurveyFormBox') {
    const box = document.getElementById(containerId);
    const available = getActiveSurveysForCurrentUser();
    if (!box) return;

    if (!available.length) {
        box.innerHTML = `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                Hiện chưa có đợt khảo sát nào đang mở phù hợp với đối tượng của tài khoản này.
            </div>
        `;
        return;
    }

    const activeSurvey = available.find(s => String(s.id) === String(surveyId)) || available[0];
    const questions = Array.isArray(activeSurvey.questions) && activeSurvey.questions.length
        ? activeSurvey.questions
        : [
            { text: 'Mức độ hài lòng về nội dung chương trình / hoạt động?', type: 'likert5' },
            { text: 'Ý kiến đóng góp cải thiện chất lượng?', type: 'text' }
        ];

    const selectorHtml = `
        <div class="mb-3">
            <label class="block text-[11px] font-bold text-slate-600 uppercase mb-1">Chọn đợt khảo sát đang mở</label>
            <select id="activeSurveyPicker" onchange="renderRoleSurveyForm(this.value, '${containerId}')" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none">
                ${available.map(sv => `
                    <option value="${sv.id}" ${String(sv.id) === String(activeSurvey.id) ? 'selected' : ''}>
                        ${sv.title} (${sv.target || 'Toàn trường'}${sv.deadline ? ` • Hạn: ${sv.deadline}` : ''})
                    </option>
                `).join('')}
            </select>
        </div>
    `;

    const questionsHtml = questions.map((q, idx) => {
        if (q.type === 'likert5') {
            const scaleLabels = [
                { v: 1, t: '1 - Rất kém' },
                { v: 2, t: '2 - Kém' },
                { v: 3, t: '3 - Trung bình' },
                { v: 4, t: '4 - Tốt' },
                { v: 5, t: '5 - Rất tốt' }
            ];
            return `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 mb-3">
                    <div class="text-xs font-bold text-slate-800">${idx + 1}. ${q.text}</div>
                    <div class="flex flex-wrap gap-2">
                        ${scaleLabels.map(item => `
                            <label class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs cursor-pointer hover:border-blue-500">
                                <input type="radio" name="role_q_${idx}" value="${item.v}" ${item.v === 4 ? 'checked' : ''}>
                                <span>${item.t}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        return `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 mb-3">
                <label class="block text-xs font-bold text-slate-800">${idx + 1}. ${q.text}</label>
                <textarea id="role_q_text_${idx}" rows="3" placeholder="Nhập ý kiến đóng góp..." class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs focus:outline-none"></textarea>
            </div>
        `;
    }).join('');

    box.innerHTML = `
        <form onsubmit="submitRoleSurveyResponse(event, '${activeSurvey.id}', '${containerId}')">
            ${selectorHtml}
            ${questionsHtml}
            <button type="submit" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow">
                Gửi Đánh Giá Khảo Sát
            </button>
        </form>
    `;
}

function submitRoleSurveyResponse(e, surveyId, containerId = 'dynamicSurveyFormBox') {
    e.preventDefault();
    const store = typeof loadSurveyStore === 'function'
        ? loadSurveyStore()
        : { surveys: JSON.parse(localStorage.getItem('qms_surveys_v2') || '[]'), responses: JSON.parse(localStorage.getItem('qms_survey_responses_v2') || '[]') };

    const surveys = Array.isArray(store.surveys) ? store.surveys : [];
    const responses = Array.isArray(store.responses) ? store.responses : [];
    const survey = surveys.find(s => String(s.id) === String(surveyId));
    if (!survey) return;

    const questions = Array.isArray(survey.questions) ? survey.questions : [];
    const answers = questions.map((q, idx) => {
        if (q.type === 'likert5') {
            const checked = document.querySelector(`input[name="role_q_${idx}"]:checked`);
            return checked ? Number(checked.value) : 3;
        }
        return (document.getElementById(`role_q_text_${idx}`)?.value || '').trim();
    });

    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');
    responses.unshift({
        id: `RSP-${Date.now().toString().slice(-6)}`,
        surveyId: survey.id,
        surveyTitle: survey.title,
        userEmail: currentUser.email || 'anonymous',
        userRole: currentUser.role || 'User',
        submittedAt: new Date().toLocaleDateString('vi-VN'),
        answers
    });

    const updatedSurveys = surveys.map(s => {
        if (String(s.id) !== String(survey.id)) return s;
        return { ...s, responseCount: (Number(s.responseCount) || 0) + 1 };
    });

    if (typeof saveSurveyStore === 'function') {
        saveSurveyStore(updatedSurveys, responses);
    } else {
        localStorage.setItem('qms_surveys_v2', JSON.stringify(updatedSurveys));
        localStorage.setItem('qms_survey_responses_v2', JSON.stringify(responses));
    }

    alert(`Đã gửi khảo sát "${survey.title}" thành công!`);
    renderRoleSurveyForm(surveyId, containerId);
}
function syncAdminSurveysToRoleView() {
    const rawV2 = JSON.parse(localStorage.getItem('qms_surveys_v2') || 'null');
    if (Array.isArray(rawV2) && rawV2.length) return rawV2;

    // Dự phòng nếu danh sách khảo sát của Admin đang lưu ở key khác trong localStorage
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.includes('response') || k.includes('history') || k.includes('user')) continue;
        try {
            const val = JSON.parse(localStorage.getItem(k));
            if (Array.isArray(val) && val.length && val[0] && (val[0].title || val[0].target || val[0].deadline)) {
                return val;
            }
        } catch (_) {}
    }
    return [];
}

const _origGetActiveSurveys = typeof getActiveSurveysForCurrentUser === 'function' ? getActiveSurveysForCurrentUser : null;
getActiveSurveysForCurrentUser = function () {
    const list = syncAdminSurveysToRoleView();
    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');
    return list.filter(sv => {
        if (sv.status === 'Đã đóng') return false;
        if (typeof isSurveyVisibleForUser === 'function') {
            return isSurveyVisibleForUser(sv, currentUser);
        }
        return true;
    });
};

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (document.getElementById('dynamicSurveyFormBox') && typeof renderRoleSurveyForm === 'function') {
            renderRoleSurveyForm(null, 'dynamicSurveyFormBox');
        }
    }, 150);
});
const _origRenderRoleSurveyForm = renderRoleSurveyForm;
renderRoleSurveyForm = function (surveyId = null, containerId = 'dynamicSurveyFormBox') {
    const legacyForm = document.querySelector('#tab-survey form[onsubmit*="handleSurveySubmit"]');
    if (legacyForm) legacyForm.classList.add('hidden');

    const store = typeof loadSurveyStore === 'function'
        ? loadSurveyStore()
        : { surveys: syncAdminSurveysToRoleView(), responses: [] };

    const surveys = Array.isArray(store.surveys) ? store.surveys : [];
    const normalizedSurveys = surveys.map(sv => ({
        ...sv,
        questions: (Array.isArray(sv.questions) && sv.questions.length ? sv.questions : [
            { text: 'Mức độ hài lòng về nội dung chương trình / giảng dạy?', type: 'likert5' },
            { text: 'Ý kiến đóng góp cải thiện chất lượng?', type: 'text' }
        ]).map((q, idx) => {
            const rawType = (q.type || '').toLowerCase();
            if (rawType.includes('text') || rawType.includes('luận') || (idx > 0 && !rawType)) {
                return { ...q, type: 'text' };
            }
            return { ...q, type: 'likert5' };
        })
    }));

    if (typeof saveSurveyStore === 'function') {
        saveSurveyStore(normalizedSurveys, store.responses || []);
    } else {
        localStorage.setItem('qms_surveys_v2', JSON.stringify(normalizedSurveys));
    }

    return _origRenderRoleSurveyForm(surveyId, containerId);
};
function isAdminSurveyTabActive() {
    const activeNav = Array.from(document.querySelectorAll('a, button, li, div')).find(el => {
        const txt = (el.textContent || '').trim();
        const cls = el.className || '';
        return txt.includes('Quản lý Khảo sát') && (cls.includes('bg-purple') || cls.includes('bg-blue') || el.dataset.active === 'true');
    });
    if (activeNav) return true;

    const createBtn = Array.from(document.querySelectorAll('button')).find(btn =>
        (btn.textContent || '').includes('+ Tạo đợt khảo sát mới')
    );
    return Boolean(createBtn && createBtn.offsetParent !== null);
}

function getRealSurveysList() {
    const v2 = JSON.parse(localStorage.getItem('qms_surveys_v2') || '[]');
    const v2List = Array.isArray(v2) ? v2 : [];

    // Tìm tất cả các key mảng khảo sát khác trong localStorage (nếu modal lưu sang key khác)
    const extraLists = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || key === 'qms_surveys_v2' || /response|history|user|account|pdca|gap|evidence/i.test(key)) continue;
        try {
            const parsed = JSON.parse(localStorage.getItem(key));
            if (Array.isArray(parsed) && parsed.length && typeof parsed[0] === 'object') {
                const valid = parsed.filter(s =>
                    s && (s.title || s.name) &&
                    !String(s.name || s.title).toLowerCase().includes('logo') &&
                    (s.target || s.targetAudience || s.deadline || Array.isArray(s.questions))
                );
                if (valid.length) extraLists.push(...valid);
            }
        } catch (_) {}
    }

    const combined = [...v2List, ...extraLists];

    // Đọc trực tiếp các dòng trong bảng Admin đang hiển thị để không bao giờ sót đợt mới tạo
    const createBtn = Array.from(document.querySelectorAll('button')).find(btn =>
        (btn.textContent || '').includes('+ Tạo đợt khảo sát mới')
    );
    const surveyCard = createBtn ? (createBtn.closest('.bg-white.rounded-2xl, .bg-white.rounded-xl') || createBtn.parentElement?.parentElement) : null;
    const rows = surveyCard ? Array.from(surveyCard.querySelectorAll('tbody tr')) : [];

    if (rows.length) {
        const domSurveys = rows.map((tr, idx) => {
            const tds = tr.querySelectorAll('td');
            const rawTitle = (tds[0]?.textContent || '').replace(/\(\d+\s*câu hỏi\)/i, '').trim();
            const target = (tds[1]?.textContent || 'Sinh viên toàn trường').trim();
            const deadline = (tds[2]?.textContent || '').trim();
            const status = (tds[3]?.textContent || 'Đang mở').trim();

            const matched = combined.find(s =>
                (s.title || s.name || '').trim() === rawTitle &&
                (s.target || s.targetAudience || '').trim() === target
            ) || combined.find(s => (s.title || s.name || '').trim() === rawTitle);

            return {
                id: matched?.id || `SV-DOM-${idx + 1}`,
                title: rawTitle || matched?.title || `Đợt khảo sát #${idx + 1}`,
                target: target || matched?.target || 'Sinh viên toàn trường',
                deadline: deadline || matched?.deadline || '',
                status: status || matched?.status || 'Đang mở',
                targetCount: Number(matched?.targetCount) || 50,
                responseCount: Number(matched?.responseCount) || 0,
                questions: Array.isArray(matched?.questions) && matched.questions.length
                    ? matched.questions
                    : [{ text: 'Mức độ hài lòng chung về đợt khảo sát?', type: 'likert5' }]
            };
        });

        localStorage.setItem('qms_surveys_v2', JSON.stringify(domSurveys));
        return domSurveys;
    }

    return combined.filter(s => s && (s.title || s.name));
}

function getAllParticipantsForSurvey(responses = []) {
    const accounts = JSON.parse(localStorage.getItem('qms_accounts') || localStorage.getItem('users') || '[]');
    const accountMap = {};
    if (Array.isArray(accounts)) {
        accounts.forEach(acc => {
            if (acc && acc.email) accountMap[acc.email.toLowerCase()] = acc;
            if (acc && acc.name) accountMap[acc.name.toLowerCase()] = acc;
        });
    }

    return (Array.isArray(responses) ? responses : []).map((r, idx) => {
        const emailKey = (r.userEmail || r.email || '').toLowerCase();
        const nameKey = (r.userName || r.name || '').toLowerCase();
        const matchedAcc = accountMap[emailKey] || accountMap[nameKey] || {};

        const roleRaw = (r.userRole || r.role || matchedAcc.role || '').toString();
        const roleLabel = /giảng|gv|lecturer/i.test(roleRaw) || emailKey.includes('giangvien')
            ? 'Giảng viên'
            : 'Sinh viên';

        const faculty = (
            r.faculty || r.department || r.khoa ||
            matchedAcc.faculty || matchedAcc.department || matchedAcc.khoa ||
            'Chưa cập nhật Khoa'
        ).toString().trim();

        const className = (
            r.className || r.class || r.lop ||
            matchedAcc.className || matchedAcc.class || matchedAcc.lop ||
            (roleLabel === 'Giảng viên' ? 'Bộ môn / Giảng viên' : 'Chưa cập nhật Lớp')
        ).toString().trim();

        return {
            id: r.id || `P-${idx + 1}`,
            surveyId: r.surveyId,
            surveyTitle: r.surveyTitle || 'Đợt khảo sát',
            name: r.userName || matchedAcc.name || r.userEmail || `Người dùng #${idx + 1}`,
            email: r.userEmail || matchedAcc.email || '—',
            role: roleLabel,
            faculty,
            className,
            submittedAt: r.submittedAt || '—'
        };
    });
}

function renderSurveyParticipantsTable(participants = []) {
    const roleFilter = document.getElementById('participantRoleFilter')?.value || 'ALL';
    const facultyFilter = document.getElementById('participantFacultyFilter')?.value || 'ALL';
    const classFilter = (document.getElementById('participantClassFilter')?.value || '').trim().toLowerCase();
    const tbody = document.getElementById('surveyParticipantsTbody');
    const summaryEl = document.getElementById('surveyParticipantsSummary');
    if (!tbody) return;

    const filtered = participants.filter(p => {
        if (roleFilter !== 'ALL' && p.role !== roleFilter) return false;
        if (facultyFilter !== 'ALL' && p.faculty !== facultyFilter) return false;
        if (classFilter && !p.className.toLowerCase().includes(classFilter)) return false;
        return true;
    });

    // Sắp xếp theo Khoa -> Lớp -> Vai trò -> Tên
    filtered.sort((a, b) =>
        a.faculty.localeCompare(b.faculty, 'vi') ||
        a.className.localeCompare(b.className, 'vi') ||
        a.role.localeCompare(b.role, 'vi') ||
        a.name.localeCompare(b.name, 'vi')
    );

    const svCount = filtered.filter(p => p.role === 'Sinh viên').length;
    const gvCount = filtered.filter(p => p.role === 'Giảng viên').length;
    if (summaryEl) {
        summaryEl.textContent = `Hiển thị ${filtered.length} lượt (${svCount} Sinh viên • ${gvCount} Giảng viên)`;
    }

    if (!filtered.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="py-5 px-3 text-center text-xs text-slate-500">
                    Chưa có dữ liệu sinh viên hoặc giảng viên nộp khảo sát khớp bộ lọc.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filtered.map((p, i) => `
        <tr class="border-b border-slate-100 hover:bg-slate-50/80 text-xs">
            <td class="py-2.5 px-3 font-semibold text-slate-500">${i + 1}</td>
            <td class="py-2.5 px-3">
                <div class="font-bold text-slate-800">${p.name}</div>
                <div class="text-[11px] text-slate-400">${p.email}</div>
            </td>
            <td class="py-2.5 px-3">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${p.role === 'Giảng viên' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}">
                    ${p.role}
                </span>
            </td>
            <td class="py-2.5 px-3 font-semibold text-slate-700">${p.faculty}</td>
            <td class="py-2.5 px-3 font-semibold text-blue-700">${p.className}</td>
            <td class="py-2.5 px-3 text-slate-500">${p.surveyTitle} <span class="text-[11px] text-slate-400">(${p.submittedAt})</span></td>
        </tr>
    `).join('');
}

function enhanceAdminSurveyDashboard() {
    const kpiOld = document.getElementById('adminSurveyKpiGrid');
    const detailOld = document.getElementById('adminSurveyAnalyticsPanel');
    const partOld = document.getElementById('adminSurveyParticipantsPanel');

    const createBtn = Array.from(document.querySelectorAll('button')).find(btn =>
        (btn.textContent || '').includes('+ Tạo đợt khảo sát mới')
    );
    const isSurveyTab = Boolean(createBtn && createBtn.offsetParent !== null);

    if (!isSurveyTab) {
        if (kpiOld) kpiOld.remove();
        if (detailOld) detailOld.remove();
        if (partOld) partOld.remove();
        return;
    }

    const surveyCard = createBtn.closest('.bg-white.rounded-2xl, .bg-white.rounded-xl') || createBtn.parentElement?.parentElement;
    if (!surveyCard || !surveyCard.parentElement) return;

    const surveys = typeof getRealSurveysList === 'function' ? getRealSurveysList() : [];
    const responses = JSON.parse(localStorage.getItem('qms_survey_responses_v2') || '[]');

    const openCount = surveys.filter(s => s.status !== 'Đã đóng').length;
    const totalTarget = surveys.reduce((sum, s) => sum + (Number(s.targetCount) || 50), 0);
    const totalResponses = Array.isArray(responses) ? responses.length : 0;
    const avgRate = totalTarget > 0 ? Math.min(100, Math.round((totalResponses / totalTarget) * 100)) : 0;

    const allScores = [];
    (Array.isArray(responses) ? responses : []).forEach(r => {
        (r.answers || []).forEach(val => {
            const num = Number(val);
            if (!Number.isNaN(num) && num >= 1 && num <= 5) allScores.push(num);
        });
    });
    const avgScoreText = allScores.length
        ? `${(allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(2)}/5`
        : 'Chưa có';

    let kpiBox = document.getElementById('adminSurveyKpiGrid');
    if (!kpiBox) {
        kpiBox = document.createElement('div');
        kpiBox.id = 'adminSurveyKpiGrid';
        kpiBox.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 w-full';
        surveyCard.insertAdjacentElement('afterend', kpiBox);
    }

    kpiBox.innerHTML = `
        <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Tổng đợt khảo sát</div>
            <div class="text-lg font-black text-slate-800 mt-1">${surveys.length} đợt</div>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Đợt đang mở</div>
            <div class="text-lg font-black text-blue-600 mt-1">${openCount} đợt</div>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Tỷ lệ phản hồi</div>
            <div class="text-lg font-black text-emerald-600 mt-1">${totalTarget > 0 ? `${totalResponses}/${totalTarget} (${avgRate}%)` : `${totalResponses} phiếu`}</div>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Điểm Likert TB</div>
            <div class="text-lg font-black text-purple-600 mt-1">${avgScoreText}</div>
        </div>
    `;

    let detailBox = document.getElementById('adminSurveyAnalyticsPanel');
    if (!detailBox) {
        detailBox = document.createElement('div');
        detailBox.id = 'adminSurveyAnalyticsPanel';
        detailBox.className = 'grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4 w-full';
        kpiBox.insertAdjacentElement('afterend', detailBox);
    }

    const activeSurvey = surveys[0] || { title: 'Chưa có đợt khảo sát', questions: [] };
    const surveyResps = (Array.isArray(responses) ? responses : []).filter(r => String(r.surveyId) === String(activeSurvey.id));
    const questions = Array.isArray(activeSurvey.questions) ? activeSurvey.questions : [];

    const scoreRowsHtml = questions.filter(q => {
        const t = (q.type || '').toLowerCase();
        return !t.includes('text') && !t.includes('luận');
    }).map((q, idx) => {
        const vals = surveyResps.map(r => Number(r.answers?.[idx])).filter(n => !Number.isNaN(n) && n >= 1 && n <= 5);
        const avg = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
        const lowScore = vals.length > 0 && avg < 3.5;

        return `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                <div>
                    <div class="text-xs font-bold text-slate-800">${idx + 1}. ${q.text}</div>
                    <div class="text-[11px] text-slate-500 mt-0.5">Điểm TB: <span class="font-bold ${lowScore ? 'text-rose-600' : 'text-blue-600'}">${vals.length ? avg.toFixed(2) + '/5' : 'Chưa có phiếu'}</span> (${vals.length} phiếu)</div>
                </div>
                ${lowScore ? `<button type="button" onclick="pushSurveyGapToAction('${(activeSurvey.title || '').replace(/'/g, '')}', '${(q.text || '').replace(/'/g, '')}', '${avg.toFixed(2)}/5')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold border border-rose-200 shrink-0">+ Đưa vào PDCA</button>` : ''}
            </div>
        `;
    }).join('') || '<div class="text-xs text-slate-500">Chưa có dữ liệu điểm Likert 1–5 cho đợt khảo sát này.</div>';

    const comments = [];
    questions.forEach((q, idx) => {
        const t = (q.type || '').toLowerCase();
        if (!t.includes('text') && !t.includes('luận')) return;
        surveyResps.forEach(r => {
            const txt = (r.answers?.[idx] || '').trim();
            if (txt) comments.push({ txt, group: typeof classifySurveyText === 'function' ? classifySurveyText(txt) : 'Góp ý khác' });
        });
    });

    const commentsHtml = comments.length
        ? comments.slice(0, 6).map(c => `
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span class="inline-block px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-[10px] font-bold mb-1">${c.group}</span>
                <div class="text-slate-700">${c.txt}</div>
            </div>
        `).join('')
        : '<div class="text-xs text-slate-500">Chưa có ý kiến tự luận nào được gửi cho đợt khảo sát này.</div>';

    detailBox.innerHTML = `
        <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3">
            <div class="font-black text-slate-800 text-sm">Điểm đánh giá &amp; Cảnh báo PDCA — ${activeSurvey.title || activeSurvey.name || 'Đợt khảo sát'}</div>
            <div class="space-y-2">${scoreRowsHtml}</div>
        </div>
        <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3">
            <div class="font-black text-slate-800 text-sm">Phản hồi Tự luận &amp; Phân nhóm chủ đề</div>
            <div class="space-y-2">${commentsHtml}</div>
        </div>
    `;

    const participants = typeof getAllParticipantsForSurvey === 'function' ? getAllParticipantsForSurvey(responses) : [];
    window._currentSurveyParticipants = participants;

    let partBox = document.getElementById('adminSurveyParticipantsPanel');
    if (!partBox) {
        partBox = document.createElement('div');
        partBox.id = 'adminSurveyParticipantsPanel';
        partBox.className = 'bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3 mt-4 w-full';
        detailBox.insertAdjacentElement('afterend', partBox);

        const faculties = Array.from(new Set(participants.map(p => p.faculty).filter(Boolean)));
        partBox.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div class="font-black text-slate-800 text-sm">Danh sách Sinh viên &amp; Giảng viên tham gia khảo sát (Xếp theo Khoa / Lớp)</div>
                    <div id="surveyParticipantsSummary" class="text-[11px] text-slate-500 mt-0.5"></div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <select id="participantRoleFilter" onchange="renderSurveyParticipantsTable(window._currentSurveyParticipants || [])" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                        <option value="ALL">Tất cả vai trò</option>
                        <option value="Sinh viên">Sinh viên</option>
                        <option value="Giảng viên">Giảng viên</option>
                    </select>
                    <select id="participantFacultyFilter" onchange="renderSurveyParticipantsTable(window._currentSurveyParticipants || [])" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                        <option value="ALL">Tất cả Khoa</option>
                        ${faculties.map(f => `<option value="${f}">${f}</option>`).join('')}
                    </select>
                    <input id="participantClassFilter" type="text" oninput="renderSurveyParticipantsTable(window._currentSurveyParticipants || [])" placeholder="Lọc theo Lớp (VD: CNTT2201)..." class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:outline-none">
                </div>
            </div>
            <div class="overflow-x-auto border border-slate-100 rounded-xl">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase">
                            <th class="py-2.5 px-3">#</th>
                            <th class="py-2.5 px-3">Người tham gia</th>
                            <th class="py-2.5 px-3">Vai trò</th>
                            <th class="py-2.5 px-3">Khoa</th>
                            <th class="py-2.5 px-3">Lớp / Bộ môn</th>
                            <th class="py-2.5 px-3">Đợt khảo sát &amp; Thời gian</th>
                        </tr>
                    </thead>
                    <tbody id="surveyParticipantsTbody"></tbody>
                </table>
            </div>
        `;
    } else {
        const facSelect = document.getElementById('participantFacultyFilter');
        if (facSelect) {
            const currentVal = facSelect.value;
            const faculties = Array.from(new Set(participants.map(p => p.faculty).filter(Boolean)));
            facSelect.innerHTML = `<option value="ALL">Tất cả Khoa</option>` + faculties.map(f => `<option value="${f}">${f}</option>`).join('');
            if (Array.from(facSelect.options).some(o => o.value === currentVal)) {
                facSelect.value = currentVal;
            }
        }
    }

    if (typeof renderSurveyParticipantsTable === 'function') {
        renderSurveyParticipantsTable(participants);
    }
}

document.addEventListener('DOMContentLoaded', () => setTimeout(enhanceAdminSurveyDashboard, 200));
document.addEventListener('click', function (e) {
    const btn = e.target.closest('#dynamicSurveyFormBox button[type="submit"], #tab-survey button[type="submit"]');
    if (!btn) return;

    const form = btn.closest('form');
    if (!form || !form.closest('#dynamicSurveyFormBox')) return;

    e.preventDefault();
    e.stopPropagation();

    const picker = form.querySelector('#activeSurveyPicker');
    const selectedSurveyId = picker ? picker.value : null;

    const surveys = typeof getRealSurveysList === 'function'
        ? getRealSurveysList()
        : JSON.parse(localStorage.getItem('qms_surveys_v2') || '[]');
    const responses = JSON.parse(localStorage.getItem('qms_survey_responses_v2') || '[]');

    const survey = surveys.find(s => String(s.id) === String(selectedSurveyId)) || surveys[0];
    if (!survey) {
        alert('Không tìm thấy đợt khảo sát đang chọn.');
        return;
    }

    const questions = Array.isArray(survey.questions) && survey.questions.length
        ? survey.questions
        : [{ text: '1. Mức độ hài lòng chung về đợt khảo sát?', type: 'text' }];

    const answers = questions.map((q, idx) => {
        const checkedRadio = form.querySelector(`input[name="role_q_${idx}"]:checked`);
        if (checkedRadio) return Number(checkedRadio.value);

        const textareaEl = form.querySelector(`#role_q_text_${idx}`) || form.querySelectorAll('textarea')[idx];
        if (textareaEl) return (textareaEl.value || '').trim();

        return '';
    });

    const hasAnyAnswer = answers.some(v => v !== '' && v !== null && v !== undefined);
    if (!hasAnyAnswer) {
        alert('Vui lòng chọn điểm hoặc nhập ý kiến trước khi gửi.');
        return;
    }

    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');
    const newResponse = {
        id: `RSP-${Date.now().toString().slice(-6)}`,
        surveyId: survey.id,
        surveyTitle: survey.title || survey.name || 'Đợt khảo sát',
        userName: currentUser.name || currentUser.fullName || currentUser.email || 'Người dùng',
        userEmail: currentUser.email || 'user@dhhp.edu.vn',
        userRole: currentUser.role || 'SinhVien',
        faculty: currentUser.faculty || currentUser.department || 'Khoa CNTT',
        className: currentUser.className || currentUser.class || 'Lớp mặc định',
        submittedAt: new Date().toLocaleDateString('vi-VN'),
        answers
    };

    const nextResponses = [newResponse, ...(Array.isArray(responses) ? responses : [])];
    const nextSurveys = (Array.isArray(surveys) ? surveys : []).map(s => {
        if (String(s.id) !== String(survey.id)) return s;
        return { ...s, responseCount: (Number(s.responseCount) || 0) + 1 };
    });

    localStorage.setItem('qms_survey_responses_v2', JSON.stringify(nextResponses));
    localStorage.setItem('qms_surveys_v2', JSON.stringify(nextSurveys));

    alert(`Đã gửi khảo sát "${newResponse.surveyTitle}" thành công!`);

    form.querySelectorAll('textarea').forEach(ta => {
        ta.value = '';
    });

    if (typeof enhanceAdminSurveyDashboard === 'function') {
        enhanceAdminSurveyDashboard();
    }
}, true);
function refreshRoleSurveyHistoryAndStats() {
    const responses = JSON.parse(localStorage.getItem('qms_survey_responses_v2') || '[]');
    if (!Array.isArray(responses) || !responses.length) return;

    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');
    const myEmail = (currentUser.email || '').toLowerCase();

    const userResponses = myEmail
        ? responses.filter(r => !r.userEmail || String(r.userEmail).toLowerCase() === myEmail)
        : responses;
    const listToShow = userResponses.length ? userResponses : responses;

    // 1. Chỉ tìm đúng bảng có tiêu đề/cột "LỊCH SỬ ĐỢT KHẢO SÁT ĐÃ THAM GIA"
    const historyHeading = Array.from(document.querySelectorAll('h1,h2,h3,h4,div,p,span')).find(el =>
        el.children.length === 0 && (el.textContent || '').trim().toUpperCase().includes('LỊCH SỬ ĐỢT KHẢO SÁT ĐÃ THAM GIA')
    );
    const historyCard = historyHeading ? historyHeading.closest('.bg-white, .rounded-2xl, .rounded-xl, section, div') : null;
    const historyTbody = historyCard ? historyCard.querySelector('tbody') : null;

    if (historyTbody && !historyTbody.querySelector('[data-live-history="1"]')) {
        const rowsHtml = listToShow.map(r => {
            const summaryAns = Array.isArray(r.answers) && r.answers.length
                ? ` (${r.answers.filter(Boolean).join(' • ')})`
                : '';
            return `
                <tr data-live-history="1" class="border-b border-slate-100 text-xs">
                    <td class="py-2.5 px-3 text-slate-700 font-medium">${r.surveyTitle || 'Đợt khảo sát'}${summaryAns}</td>
                    <td class="py-2.5 px-3 text-slate-500">${r.submittedAt || new Date().toLocaleDateString('vi-VN')}</td>
                    <td class="py-2.5 px-3">
                        <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">Đã hoàn thành</span>
                    </td>
                </tr>
            `;
        }).join('');
        historyTbody.insertAdjacentHTML('afterbegin', rowsHtml);
    }

    // 2. Chỉ sửa đúng element lá (children.length === 0) có đúng chữ "lượt phản hồi"
    const totalCountLeaf = Array.from(document.querySelectorAll('div,span,p')).find(el =>
        el.children.length === 0 && /^\d+\s*lượt phản hồi$/i.test((el.textContent || '').trim())
    );
    if (totalCountLeaf) {
        totalCountLeaf.textContent = `${responses.length} lượt phản hồi`;
    }
}

document.addEventListener('click', function (e) {
    const btn = e.target.closest('#dynamicSurveyFormBox button[type="submit"], #tab-survey button[type="submit"]');
    if (!btn || !btn.closest('#dynamicSurveyFormBox')) return;
    setTimeout(refreshRoleSurveyHistoryAndStats, 120);
}, true);

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(refreshRoleSurveyHistoryAndStats, 300);
});
function scopeEvidenceBannerOnlyToEvidenceTab() {
    const addEvidenceBtn = Array.from(document.querySelectorAll('button')).find(btn =>
        (btn.textContent || '').includes('+ Thêm minh chứng')
    );
    if (!addEvidenceBtn) return;

    const bannerCard = addEvidenceBtn.closest('.rounded-2xl, .rounded-xl, .bg-gradient-to-r, .bg-blue-900, .bg-blue-800, .bg-indigo-900')
        || addEvidenceBtn.parentElement?.parentElement;
    if (!bannerCard) return;

    // Kiểm tra xem đang ở tab "Kho Minh Chứng & AI" hay không
    const evidenceTabPanel = document.getElementById('tab-evidence')
        || document.getElementById('tab-minh-chung')
        || Array.from(document.querySelectorAll('[id*="evidence"], [id*="minhchung"], [id*="minh-chung"]'))
            .find(el => el.offsetParent !== null);

    const activeMenu = Array.from(document.querySelectorAll('a, button, li, div')).find(el => {
        const txt = (el.textContent || '').trim();
        const cls = el.className || '';
        return txt.includes('Kho Minh Chứng') && (cls.includes('bg-blue') || cls.includes('bg-purple') || el.dataset.active === 'true');
    });

    const isEvidenceTabActive = Boolean(evidenceTabPanel && evidenceTabPanel.offsetParent !== null) || Boolean(activeMenu);

    bannerCard.classList.toggle('hidden', !isEvidenceTabActive);
}

document.addEventListener('click', () => setTimeout(scopeEvidenceBannerOnlyToEvidenceTab, 80));
document.addEventListener('DOMContentLoaded', () => setTimeout(scopeEvidenceBannerOnlyToEvidenceTab, 200));
document.addEventListener('click', function (e) {
    // Nếu đang bấm bên trong bảng lọc người tham gia thì không render lại để dropdown đứng yên
    if (e.target.closest('#adminSurveyParticipantsPanel')) return;

    // Nếu bấm vào menu/tab hoặc nút điều hướng thì gọi lại sau 150ms
    if (e.target.closest('a, button, li, [onclick]')) {
        setTimeout(() => {
            if (typeof enhanceAdminSurveyDashboard === 'function') {
                enhanceAdminSurveyDashboard();
            }
        }, 150);
    }
});

window.addEventListener('hashchange', () => {
    setTimeout(() => {
        if (typeof enhanceAdminSurveyDashboard === 'function') {
            enhanceAdminSurveyDashboard();
        }
    }, 150);
});
function scopeEvidenceUploadForAdmin() {
    const uploadBtn = Array.from(document.querySelectorAll('button')).find(btn =>
        (btn.textContent || '').includes('Tải lên & Chạy AI NLP Engine')
    );
    if (!uploadBtn) return;

    const uploadCard = uploadBtn.closest('.bg-white.rounded-2xl, .bg-white.rounded-xl, section, div')
        || uploadBtn.parentElement?.parentElement;
    if (!uploadCard) return;

    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');
    const roleText = `${currentUser.role || ''} ${currentUser.email || ''} ${document.body.innerText || ''}`.toLowerCase();
    const isAdmin = /vai trò:\s*admin|admin@dhhp\.edu\.vn|\badmin\b/.test(roleText);

    uploadCard.classList.toggle('hidden', isAdmin);
}

document.addEventListener('DOMContentLoaded', () => setTimeout(scopeEvidenceUploadForAdmin, 200));
document.addEventListener('click', function (e) {
    if (e.target.closest('a, button, li, [onclick]')) {
        setTimeout(scopeEvidenceUploadForAdmin, 150);
    }
});
(function initStudentExtendedModules() {
    const DEFAULT_COURSES = [
        { code: 'COMP2041', name: 'Công nghệ phần mềm', credits: 3, semester: 'HK1 (2026-2027)', clo: 'CLO1, CLO2, CLO4', enrolled: true },
        { code: 'COMP3015', name: 'Trí tuệ nhân tạo & NLP', credits: 3, semester: 'HK1 (2026-2027)', clo: 'CLO2, CLO3', enrolled: true },
        { code: 'QMS1012', name: 'Đảm bảo chất lượng & Kiểm định AUN-QA', credits: 2, semester: 'HK1 (2026-2027)', clo: 'CLO1, CLO5', enrolled: false },
        { code: 'DATA2020', name: 'Cơ sở dữ liệu & Khai phá dữ liệu', credits: 3, semester: 'HK1 (2026-2027)', clo: 'CLO2, CLO3', enrolled: false }
    ];

    const DEFAULT_PLOS = [
        { code: 'PLO1', title: 'Kiến thức nền tảng & chuyên sâu ngành đào tạo', target: 80, achieved: 86, courses: 'COMP2041, DATA2020' },
        { code: 'PLO2', title: 'Kỹ năng phân tích, thiết kế & giải quyết vấn đề', target: 80, achieved: 82, courses: 'COMP2041, COMP3015' },
        { code: 'PLO3', title: 'Khả năng nghiên cứu, ứng dụng công nghệ mới', target: 75, achieved: 71, courses: 'COMP3015' },
        { code: 'PLO4', title: 'Kỹ năng làm việc nhóm, giao tiếp & đạo đức nghề nghiệp', target: 80, achieved: 88, courses: 'QMS1012, COMP2041' }
    ];

    function safeReadArray(key) {
        try {
            const val = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(val) ? val : [];
        } catch (_) {
            return [];
        }
    }

    function isStudentRoleActive() {
    const currentUser = window.currentUser
        || JSON.parse(localStorage.getItem('currentUser') || localStorage.getItem('qms_current_user') || '{}');
    const uRole = String(currentUser.role || '').toLowerCase();
    const uEmail = String(currentUser.email || '').toLowerCase();

    if (uRole.includes('admin') || uRole.includes('giangvien') || uRole.includes('giảng viên') || uRole.includes('lecturer')) {
        return false;
    }
    if (uEmail.includes('admin@') || uEmail.includes('giangvien@')) {
        return false;
    }
    if (uRole.includes('sinhvien') || uRole.includes('sinh viên') || uEmail.includes('sinhvien@')) {
        return true;
    }

    // Kiểm tra chữ trên header (ví dụ: "Vai trò: SinhVien (sinhvien@dhhp.edu.vn)")
    const headerText = (document.querySelector('header')?.innerText || '').toLowerCase();
    if (/vai trò:\s*sinh\s*viên|vai trò:\s*sinhvien|sinhvien@dhhp\.edu\.vn/.test(headerText)) {
        return true;
    }
    if (/vai trò:\s*admin|vai trò:\s*giangvien|vai trò:\s*giảng viên/.test(headerText)) {
        return false;
    }

    return false;
}

    function getStudentCourses() {
        const raw = JSON.parse(localStorage.getItem('qms_student_courses_v1') || 'null');
        if (Array.isArray(raw) && raw.length) return raw;
        localStorage.setItem('qms_student_courses_v1', JSON.stringify(DEFAULT_COURSES));
        return DEFAULT_COURSES;
    }

    function saveStudentCourses(list) {
        localStorage.setItem('qms_student_courses_v1', JSON.stringify(list));
    }

    function getStudentPLOs() {
        const raw = JSON.parse(localStorage.getItem('qms_student_plo_v1') || 'null');
        if (Array.isArray(raw) && raw.length) return raw;
        localStorage.setItem('qms_student_plo_v1', JSON.stringify(DEFAULT_PLOS));
        return DEFAULT_PLOS;
    }

    function getMainContentContainer() {
        const surveyBtn = Array.from(document.querySelectorAll('button')).find(btn =>
            (btn.textContent || '').includes('Gửi Đánh Giá Khảo Sát')
        );
        if (surveyBtn) {
            const form = surveyBtn.closest('form');
            const card = form ? form.closest('.bg-white.rounded-2xl, .bg-white.rounded-xl') : null;
            if (card && card.parentElement) return card.parentElement;
        }
        return document.querySelector('main') || document.body;
    }

    function restoreHiddenChildren() {
        const host = getMainContentContainer();
        if (!host) return;
        Array.from(host.children).forEach(child => {
            if (child.id === 'studentCustomModulePanel') return;
            if (child.dataset.hiddenByStudentExt === '1') {
                child.style.display = child.dataset.prevDisplay || '';
                delete child.dataset.hiddenByStudentExt;
                delete child.dataset.prevDisplay;
            }
        });
    }

    function cleanupStudentExt() {
        restoreHiddenChildren();
        const panel = document.getElementById('studentCustomModulePanel');
        if (panel) panel.remove();
        const navGroup = document.getElementById('studentExtraNavGroup');
        if (navGroup) navGroup.remove();
    }

    window.switchBackToStudentSurveyTab = function () {
        restoreHiddenChildren();
        const panel = document.getElementById('studentCustomModulePanel');
        if (panel) panel.remove();
    };

    window.toggleStudentCourseEnrollment = function (code) {
        if (!isStudentRoleActive()) return;
        const list = getStudentCourses().map(c =>
            c.code === code ? { ...c, enrolled: !c.enrolled } : c
        );
        saveStudentCourses(list);
        renderStudentCustomTab('courses');
    };

    window.updateStudentPloSelfScore = function (code, val) {
        if (!isStudentRoleActive()) return;
        const num = Math.max(0, Math.min(100, Number(val) || 0));
        const list = getStudentPLOs().map(p =>
            p.code === code ? { ...p, achieved: num } : p
        );
        localStorage.setItem('qms_student_plo_v1', JSON.stringify(list));
        renderStudentCustomTab('plo');
    };

    function renderStudentCustomTab(tabName) {
        if (!isStudentRoleActive()) {
            cleanupStudentExt();
            return;
        }

        const host = getMainContentContainer();
        if (!host) return;

        Array.from(host.children).forEach(child => {
            if (child.id === 'studentCustomModulePanel') return;
            const isBanner = child.classList.contains('bg-gradient-to-r')
                || child.classList.contains('bg-blue-900')
                || child.classList.contains('bg-blue-800');
            if (!isBanner && child.style.display !== 'none') {
                child.dataset.prevDisplay = child.style.display || '';
                child.dataset.hiddenByStudentExt = '1';
                child.style.display = 'none';
            }
        });

        let panel = document.getElementById('studentCustomModulePanel');
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'studentCustomModulePanel';
            panel.className = 'mt-4 space-y-4 w-full';
            host.appendChild(panel);
        }

        if (tabName === 'courses') {
            const courses = getStudentCourses();
            const totalCredits = courses.filter(c => c.enrolled).reduce((s, c) => s + Number(c.credits || 0), 0);

            panel.innerHTML = `
                <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <div class="font-black text-slate-800 text-sm">Đăng ký học phần &amp; Liên kết Chuẩn đầu ra (CLO)</div>
                            <div class="text-xs text-slate-500 mt-0.5">Tổng tín chỉ đang đăng ký: <span class="font-bold text-blue-600">${totalCredits} tín chỉ</span></div>
                        </div>
                        <button type="button" onclick="window.switchBackToStudentSurveyTab()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
                            Quay lại Khảo sát
                        </button>
                    </div>
                    <div class="overflow-x-auto border border-slate-100 rounded-xl">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase">
                                    <th class="py-2.5 px-3">Mã HP</th>
                                    <th class="py-2.5 px-3">Tên học phần</th>
                                    <th class="py-2.5 px-3">TC</th>
                                    <th class="py-2.5 px-3">CLO liên kết</th>
                                    <th class="py-2.5 px-3">Trạng thái</th>
                                    <th class="py-2.5 px-3">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${courses.map(c => `
                                    <tr class="border-b border-slate-100 text-xs">
                                        <td class="py-2.5 px-3 font-bold text-slate-700">${c.code}</td>
                                        <td class="py-2.5 px-3 font-semibold text-slate-800">${c.name} <span class="text-[11px] text-slate-400">(${c.semester})</span></td>
                                        <td class="py-2.5 px-3 text-slate-600">${c.credits}</td>
                                        <td class="py-2.5 px-3 text-blue-700 font-semibold">${c.clo}</td>
                                        <td class="py-2.5 px-3">
                                            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${c.enrolled ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}">
                                                ${c.enrolled ? 'Đã đăng ký' : 'Chưa đăng ký'}
                                            </span>
                                        </td>
                                        <td class="py-2.5 px-3">
                                            <button type="button" onclick="window.toggleStudentCourseEnrollment('${c.code}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${c.enrolled ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100' : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'}">
                                                ${c.enrolled ? 'Hủy đăng ký' : 'Đăng ký học'}
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        } else if (tabName === 'plo') {
            const plos = getStudentPLOs();
            const avgPlo = Math.round(plos.reduce((s, p) => s + Number(p.achieved || 0), 0) / (plos.length || 1));

            panel.innerHTML = `
                <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <div class="font-black text-slate-800 text-sm">Theo dõi Chuẩn đầu ra Chương trình (PLO) — Chế độ xem</div>
                            <div class="text-xs text-slate-500 mt-0.5">Mức đáp ứng trung bình hiện tại: <span class="font-bold text-purple-600">${avgPlo}%</span></div>
                        </div>
                        <button type="button" onclick="window.switchBackToStudentSurveyTab()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
                            Quay lại Khảo sát
                        </button>
                    </div>
                    <div class="space-y-3">
                        ${plos.map(p => {
                            const gap = Number(p.achieved) - Number(p.target);
                            const isBelow = gap < 0;
                            return `
                                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <span class="font-black text-xs text-slate-800">${p.code}: ${p.title}</span>
                                            <div class="text-[11px] text-slate-500">Học phần liên kết: ${p.courses} • Mục tiêu chuẩn: ${p.target}%</div>
                                        </div>
                                        <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${isBelow ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
                                            Đạt: ${p.achieved}% (${gap >= 0 ? '+' + gap : gap}%)
                                        </span>
                                    </div>
                                    <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                                        <div class="h-full ${isBelow ? 'bg-rose-500' : 'bg-blue-600'}" style="width: ${Math.min(100, Math.max(0, Number(p.achieved)))}%"></div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
    }

    function syncStudentSidebarItems() {
    if (!isStudentRoleActive()) {
        cleanupStudentExt();
        return;
    }

    // Tìm phần tử chứa chữ "Khảo sát chất lượng" ở sidebar trái
    const sidebar = document.querySelector('aside, nav, [class*="sidebar"]') || document.body;
    const candidates = Array.from(sidebar.querySelectorAll('a, button, li, div'));
    const surveyItem = candidates.find(el => {
        const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        return txt === 'Khảo sát chất lượng' && el.children.length <= 4;
    });

    if (!surveyItem) return;

    // Lấy đúng dòng mục menu (nếu surveyItem nằm trong li/a/button thì chèn ngay sau dòng đó)
    const menuRow = surveyItem.closest('li, a, button') || surveyItem;
    const insertTarget = menuRow.parentElement && ['UL', 'NAV'].includes(menuRow.parentElement.tagName)
        ? menuRow
        : menuRow;

    if (!document.getElementById('studentExtraNavGroup')) {
        const extraGroup = document.createElement('div');
        extraGroup.id = 'studentExtraNavGroup';
        extraGroup.className = 'mt-1 mb-1 pl-1 space-y-1';

        const mkBtn = (id, label, tabKey) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.id = id;
            b.className = 'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white text-left transition cursor-pointer';
            b.textContent = `• ${label}`;
            b.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                renderStudentCustomTab(tabKey);
            });
            return b;
        };

        extraGroup.appendChild(mkBtn('navStudentCourses', 'Đăng ký học', 'courses'));
        extraGroup.appendChild(mkBtn('navStudentPlo', 'Chuẩn đầu ra (PLO/CLO)', 'plo'));
        insertTarget.insertAdjacentElement('afterend', extraGroup);
    }

    if (!menuRow.dataset.studentResetBound) {
        menuRow.dataset.studentResetBound = '1';
        menuRow.addEventListener('click', () => {
            setTimeout(() => window.switchBackToStudentSurveyTab(), 50);
        });
    }


    }

    // Nối dữ liệu sang khảo sát & Admin
    document.addEventListener('click', function (e) {
        const btn = e.target.closest('#dynamicSurveyFormBox button[type="submit"], #tab-survey button[type="submit"]');
        if (btn && btn.closest('#dynamicSurveyFormBox')) {
            setTimeout(() => {
                const responses = safeReadArray('qms_survey_responses_v2');
                if (!responses.length) retdurn;
                const enrolledCodes = getStudentCourses().filter(c => c && c.enrolled).map(c => c.code);
                const plos = getStudentPLOs();
                const avgPlo = plos.length
                    ? Math.round(plos.reduce((s, p) => s + Number(p.achieved || 0), 0) / plos.length)
                    : null;
                const latest = responses[0];
                if (latest && !latest.linkedStudentData) {
                    latest.enrolledCourses = enrolledCodes;
                    latest.avgPloAchieved = avgPlo;
                    latest.linkedStudentData = true;
                    localStorage.setItem('qms_survey_responses_v2', JSON.stringify(responses));
                }
            }, 50);
        }

        if (e.target.closest('#studentCustomModulePanel, #studentExtraNavGroup')) return;

        setTimeout(() => {
            if (!isStudentRoleActive()) {
                cleanupStudentExt();
            } else {
                if (e.target.closest('aside a, aside button, nav a, nav button')) {
                    window.switchBackToStudentSurveyTab();
                }
                syncStudentSidebarItems();
            }
            renderAdminPloBridgePanel();
        }, 150);
    });

    window.pushPloGapToPdca = function (ploCode, ploTitle, achieved, target) {
        const gap = Number(target) - Number(achieved);
        const item = {
            id: `PLO-GAP-${Date.now().toString().slice(-5)}`,
            source: 'Chuẩn đầu ra (PLO/CLO)',
            title: `Cải thiện ${ploCode}: ${ploTitle}`,
            metric: `Đạt ${achieved}% / Mục tiêu ${target}% (Thiếu ${gap}%)`,
            status: 'Cần cải tiến (PDCA)',
            createdAt: new Date().toLocaleDateString('vi-VN')
        };

        const candidateKeys = ['qms_pdca_v1', 'qms_gap_v1', 'pdcaPlans', 'gapAnalysisList'];
        let savedToKey = 'qms_plo_gap_queue_v1';

        for (const k of candidateKeys) {
            const existing = safeReadArray(k);
            if (existing.length > 0 || localStorage.getItem(k) !== null) {
                existing.unshift(item);
                localStorage.setItem(k, JSON.stringify(existing));
                savedToKey = k;
                break;
            }
        }

        if (savedToKey === 'qms_plo_gap_queue_v1') {
            const q = safeReadArray(savedToKey);
            q.unshift(item);
            localStorage.setItem(savedToKey, JSON.stringify(q));
        }

        if (typeof pushSurveyGapToAction === 'function') {
            try {
                pushSurveyGapToAction(`${ploCode} - ${ploTitle}`, `Mức đạt ${achieved}% < Mục tiêu ${target}%`, `${achieved}%`);
            } catch (_) {}
        }

        alert(`Đã đưa khoảng cách ${ploCode} (thiếu ${gap}%) vào kế hoạch cải tiến PDCA!`);
    };

    function renderAdminPloBridgePanel() {
        const oldPanel = document.getElementById('adminStudentPloBridgePanel');
        const createBtn = Array.from(document.querySelectorAll('button')).find(btn =>
            (btn.textContent || '').includes('+ Tạo đợt khảo sát mới')
        );
        const isSurveyTab = Boolean(createBtn && createBtn.offsetParent !== null);

        if (!isSurveyTab) {
            if (oldPanel) oldPanel.remove();
            return;
        }

        const anchor = document.getElementById('adminSurveyParticipantsPanel')
            || document.getElementById('adminSurveyAnalyticsPanel')
            || document.getElementById('adminSurveyKpiGrid');
        if (!anchor || !anchor.parentElement) return;

        const plos = getStudentPLOs();
        const courses = getStudentCourses();
        const enrolledCount = courses.filter(c => c && c.enrolled).length;

        let panel = document.getElementById('adminStudentPloBridgePanel');
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'adminStudentPloBridgePanel';
            panel.className = 'bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3 mt-4 w-full';
            anchor.insertAdjacentElement('afterend', panel);
        }

        const avgPlo = plos.length
            ? Math.round(plos.reduce((s, p) => s + Number(p.achieved || 0), 0) / plos.length)
            : 0;

        const rowsHtml = plos.map(p => {
            const achieved = Number(p.achieved || 0);
            const target = Number(p.target || 80);
            const gap = achieved - target;
            const below = gap < 0;

            return `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <div class="text-xs font-black text-slate-800">${p.code}: ${p.title}</div>
                        <div class="text-[11px] text-slate-500 mt-0.5">
                            HP liên kết: <span class="font-semibold text-slate-700">${p.courses || '—'}</span> •
                            Mục tiêu: <span class="font-semibold">${target}%</span> •
                            Thực tế: <span class="font-bold ${below ? 'text-rose-600' : 'text-emerald-600'}">${achieved}% (${gap >= 0 ? '+' + gap : gap}%)</span>
                        </div>
                    </div>
                    ${below ? `
                        <button type="button" onclick="window.pushPloGapToPdca('${p.code}', '${String(p.title || '').replace(/'/g, '')}', ${achieved}, ${target})" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold border border-rose-200 shrink-0">
                            + Đưa vào PDCA
                        </button>
                    ` : `
                        <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">
                            Đạt chuẩn
                        </span>
                    `}
                </div>
            `;
        }).join('');

        panel.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div class="font-black text-slate-800 text-sm">Dữ liệu Chuẩn đầu ra (PLO) &amp; Học phần liên kết từ Sinh viên</div>
                    <div class="text-[11px] text-slate-500 mt-0.5">
                        TB đáp ứng PLO: <span class="font-bold text-purple-600">${avgPlo}%</span> •
                        Học phần sinh viên đang đăng ký: <span class="font-bold text-blue-600">${enrolledCount}/${courses.length} môn</span>
                    </div>
                </div>
            </div>
            <div class="space-y-2">${rowsHtml}</div>
        `;
    }

    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            syncStudentSidebarItems();
            renderAdminPloBridgePanel();
        }, 250);
    });
})();
(function bridgeCourseEnrollmentsToAdminSidebar() {
    let selectedCourseFilter = 'ALL';
    let isEnrollmentViewActive = false;
    let isRendering = false;
    let syncTimer = null;

    const FALLBACK_COURSES = [
        { code: 'COMP2041', name: 'Công nghệ phần mềm', credits: 3, semester: 'HK1 (2026-2027)', clo: 'CLO1, CLO2, CLO4', enrolled: true },
        { code: 'COMP3015', name: 'Trí tuệ nhân tạo & NLP', credits: 3, semester: 'HK1 (2026-2027)', clo: 'CLO2, CLO3', enrolled: true },
        { code: 'QMS1012', name: 'Đảm bảo chất lượng & Kiểm định AUN-QA', credits: 2, semester: 'HK1 (2026-2027)', clo: 'CLO1, CLO5', enrolled: false },
        { code: 'DATA2020', name: 'Cơ sở dữ liệu & Khai phá dữ liệu', credits: 3, semester: 'HK1 (2026-2027)', clo: 'CLO2, CLO3', enrolled: false }
    ];

    function readJson(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed ?? fallback;
        } catch (_) {
            return fallback;
        }
    }

    function isAdminRoleActive() {
        const currentUser = window.currentUser
            || readJson('currentUser', null)
            || readJson('qms_current_user', null)
            || {};
        const role = String(currentUser.role || '').toLowerCase();
        const email = String(currentUser.email || '').toLowerCase();
        const headerText = (document.querySelector('header')?.innerText || '').toLowerCase();

        if (role.includes('giangvien') || role.includes('giảng viên') || role.includes('lecturer')) return false;
        if (role.includes('sinhvien') || role.includes('sinh viên') || role.includes('student')) return false;
        if (email.includes('giangvien@') || email.includes('sinhvien@')) return false;

        return role.includes('admin') || email.includes('admin@') || /vai trò:\s*admin/.test(headerText);
    }

    function getCoursesForAdmin() {
        const stored = readJson('qms_student_courses_v1', null);
        if (Array.isArray(stored) && stored.length) return stored;
        return FALLBACK_COURSES;
    }

    function getStudentProfile() {
        const currentUser = window.currentUser
            || readJson('currentUser', null)
            || readJson('qms_current_user', null)
            || {};
        return {
            name: currentUser.name || currentUser.fullName || 'Lê Văn C (sinhvien@dhhp.edu.vn)',
            className: currentUser.className || currentUser.cohort || 'K65-CNTT'
        };
    }

    function hasCourseSurveyResponse(courseCode, responses) {
        if (!Array.isArray(responses) || !responses.length) return false;
        return responses.some(r => {
            if (!r || typeof r !== 'object') return false;
            const list = Array.isArray(r.enrolledCourses) ? r.enrolledCourses : [];
            if (list.includes(courseCode)) return true;
            const raw = JSON.stringify(r).toLowerCase();
            return raw.includes(String(courseCode || '').toLowerCase());
        });
    }

    function getContentArea() {
        const existing = document.getElementById('adminStandaloneEnrollmentView');
        if (existing && existing.parentElement) return existing.parentElement;

        const sampleBtn = Array.from(document.querySelectorAll('button')).find(b =>
            b.offsetParent !== null &&
            ((b.textContent || '').includes('+ Cấp tài khoản mới') || (b.textContent || '').includes('+ Tạo đợt khảo sát mới'))
        );
        if (sampleBtn) {
            let el = sampleBtn.parentElement;
            while (el && el !== document.body) {
                const rect = el.getBoundingClientRect();
                if (rect.width > 500 && rect.left > 150 && !el.closest('aside, nav, header')) {
                    const cls = el.className || '';
                    if (!/gradient|bg-blue-[789]|bg-indigo-[789]/.test(cls)) {
                        return el;
                    }
                }
                el = el.parentElement;
            }
        }
        return document.querySelector('main') || document.body;
    }

    function hideOtherTabBlocks(host) {
        Array.from(host.children).forEach(child => {
            if (child.id === 'adminStandaloneEnrollmentView' || child.tagName === 'HEADER') return;
            if (child.style.display !== 'none') {
                child.dataset.prevDisplay = child.style.display || '';
                child.dataset.hiddenForEnrollmentTab = '1';
                child.style.display = 'none';
            }
        });
    }

    function restoreOtherTabBlocks() {
        const host = getContentArea();
        if (!host) return;
        Array.from(host.children).forEach(child => {
            if (child.dataset.hiddenForEnrollmentTab === '1') {
                child.style.display = child.dataset.prevDisplay || '';
                delete child.dataset.hiddenForEnrollmentTab;
                delete child.dataset.prevDisplay;
            }
        });
    }

    function setSidebarHighlight(active) {
        const navBtn = document.getElementById('navAdminEnrollmentByCourse');
        if (!navBtn) return;

        const sidebar = navBtn.closest('aside, nav, [class*="sidebar"]') || navBtn.parentElement;
        if (active) {
            navBtn.className = 'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white text-left transition cursor-pointer mt-1';
            if (sidebar) {
                Array.from(sidebar.querySelectorAll('a, button')).forEach(el => {
                    if (el.id === 'navAdminEnrollmentByCourse') return;
                    if (el.className && el.className.includes('bg-purple-600')) {
                        el.dataset.origSidebarCls = el.className;
                        el.className = el.className.replace(/bg-purple-600/g, 'bg-white/5 text-slate-200');
                    }
                });
            }
        } else {
            navBtn.className = 'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white text-left transition cursor-pointer mt-1';
            if (sidebar) {
                Array.from(sidebar.querySelectorAll('[data-orig-sidebar-cls]')).forEach(el => {
                    el.className = el.dataset.origSidebarCls;
                    delete el.dataset.origSidebarCls;
                });
            }
        }
    }

    function buildViewHtml() {
        const courses = getCoursesForAdmin();
        const responses = readJson('qms_survey_responses_v2', []);
        const student = getStudentProfile();

        const visibleCourses = selectedCourseFilter === 'ALL'
            ? courses
            : courses.filter(c => c.code === selectedCourseFilter);

        const filterBtnsHtml = [
            `<button type="button" onclick="window.setAdminCourseSubjectFilter('ALL')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${selectedCourseFilter === 'ALL' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">Tất cả môn (${courses.length})</button>`,
            ...courses.map(c => `
                <button type="button" onclick="window.setAdminCourseSubjectFilter('${c.code}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${selectedCourseFilter === c.code ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                    ${c.code}
                </button>
            `)
        ].join('');

        const blocksHtml = visibleCourses.map(c => {
            const isEnrolled = Boolean(c.enrolled);
            const enrolledCount = isEnrolled ? 1 : 0;
            const hasCourseSurvey = isEnrolled && hasCourseSurveyResponse(c.code, responses);

            return `
                <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <div class="text-xs font-black text-slate-800">${c.code} — ${c.name}</div>
                            <div class="text-[11px] text-slate-500 mt-0.5">
                                ${c.credits} TC • ${c.semester || 'HK1'} • CLO liên kết: <span class="font-semibold text-blue-700">${c.clo || '—'}</span>
                            </div>
                        </div>
                        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${enrolledCount > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200/70 text-slate-600'}">
                            ${enrolledCount} sinh viên đăng ký
                        </span>
                    </div>

                    <div class="overflow-x-auto bg-white border border-slate-200/80 rounded-lg">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase">
                                    <th class="py-2 px-3">Sinh viên</th>
                                    <th class="py-2 px-3">Lớp</th>
                                    <th class="py-2 px-3">Trạng thái đăng ký</th>
                                    <th class="py-2 px-3">Khảo sát</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${isEnrolled ? `
                                    <tr class="text-xs">
                                        <td class="py-2 px-3 font-semibold text-slate-800">${student.name}</td>
                                        <td class="py-2 px-3 text-slate-600">${student.className}</td>
                                        <td class="py-2 px-3"><span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">Đã đăng ký</span></td>
                                        <td class="py-2 px-3 text-[11px] font-semibold ${hasCourseSurvey ? 'text-blue-600' : 'text-slate-400'}">${hasCourseSurvey ? 'Đã phản hồi theo môn' : 'Chưa có khảo sát môn'}</td>
                                    </tr>
                                ` : `
                                    <tr class="text-xs">
                                        <td colspan="4" class="py-2.5 px-3 text-slate-400 italic">Chưa có sinh viên đăng ký học phần ${c.code}.</td>
                                    </tr>
                                `}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="min-w-[220px]">
                    <div class="font-black text-slate-800 text-sm">Danh sách sinh viên đăng ký môn học theo từng môn</div>
                    <div class="text-[11px] text-slate-500 mt-0.5">Xem chi tiết sinh viên đã đăng ký theo từng học phần để đối chiếu khảo sát và kế hoạch đào tạo</div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">${filterBtnsHtml}</div>
            </div>
            <div class="space-y-3">${blocksHtml}</div>
        `;
    }

    function renderStandaloneView() {
        if (isRendering) return;
        isRendering = true;
        try {
            if (!isAdminRoleActive() || !isEnrollmentViewActive) {
                restoreOtherTabBlocks();
                const el = document.getElementById('adminStandaloneEnrollmentView');
                if (el) el.remove();
                setSidebarHighlight(false);
                return;
            }

            const host = getContentArea();
            if (!host) return;

            hideOtherTabBlocks(host);

            let view = document.getElementById('adminStandaloneEnrollmentView');
            if (!view) {
                view = document.createElement('div');
                view.id = 'adminStandaloneEnrollmentView';
                view.className = 'bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4 w-full block';
                host.appendChild(view);
            } else if (view.parentElement !== host) {
                host.appendChild(view);
            }

            view.style.display = 'block';
            view.innerHTML = buildViewHtml();
            setSidebarHighlight(true);
        } finally {
            isRendering = false;
        }
    }

    window.setAdminCourseSubjectFilter = function (code) {
        selectedCourseFilter = code;
        if (isEnrollmentViewActive) {
            renderStandaloneView();
        }
    };

    window.openAdminStandaloneEnrollmentTab = function () {
        if (!isAdminRoleActive()) return;
        isEnrollmentViewActive = true;
        renderStandaloneView();
    };

    window.closeAdminStandaloneEnrollmentTab = function () {
        isEnrollmentViewActive = false;
        renderStandaloneView();
    };

    function ensureAdminSidebarButton() {
        if (!isAdminRoleActive()) {
            const oldBtn = document.getElementById('navAdminEnrollmentByCourse');
            if (oldBtn) oldBtn.remove();
            if (isEnrollmentViewActive) {
                isEnrollmentViewActive = false;
                renderStandaloneView();
            }
            return;
        }

        if (document.getElementById('navAdminEnrollmentByCourse')) return;

        const sidebar = document.querySelector('aside, nav, [class*="sidebar"]');
        if (!sidebar) return;

        const targetItem = Array.from(sidebar.querySelectorAll('a, button, li, div')).find(el => {
            const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
            return (t === 'Quản lý Tài khoản' || t === 'Quản lý Khảo sát') && el.children.length <= 4;
        });

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'navAdminEnrollmentByCourse';
        btn.className = 'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white text-left transition cursor-pointer mt-1';
        btn.textContent = 'DS đăng ký theo môn';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            window.openAdminStandaloneEnrollmentTab();
        });

        const anchorRow = targetItem ? (targetItem.closest('li, a, button') || targetItem) : null;
        if (anchorRow && anchorRow.parentElement) {
            anchorRow.insertAdjacentElement('afterend', btn);
        } else {
            sidebar.appendChild(btn);
        }

        if (isEnrollmentViewActive) {
            setSidebarHighlight(true);
        }
    }

    function scheduleSync() {
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(() => {
            ensureAdminSidebarButton();
            if (isEnrollmentViewActive) {
                renderStandaloneView();
            }
        }, 120);
    }

    document.addEventListener('DOMContentLoaded', scheduleSync);
    window.addEventListener('load', scheduleSync);
    window.addEventListener('hashchange', scheduleSync);
    window.addEventListener('storage', scheduleSync);

    document.addEventListener('click', (e) => {
        if (e.target.closest('#navAdminEnrollmentByCourse')) return;
        if (e.target.closest('#adminStandaloneEnrollmentView')) return;

        if (isEnrollmentViewActive && e.target.closest('aside a, aside button, nav a, nav button')) {
            isEnrollmentViewActive = false;
            renderStandaloneView();
        }
        scheduleSync();
    });

    scheduleSync();
})();