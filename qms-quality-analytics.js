(function () {
    'use strict';

    // =========================================================================
    // 1. CẤU HÌNH KHÓA DỮ LIỆU & TỪ ĐIỂN PHÂN LOẠI MINH CHỨNG (AUN-QA)
    // =========================================================================
    const STORAGE_KEYS = {
        COURSES: 'qms_student_courses_v1',
        SURVEYS: 'qms_survey_responses_v2',
        CURRENT_USER: 'qms_current_user',
        EVIDENCES: 'qms_evidences_v1',
        CAPA_PLANS: 'qms_capa_plans_v1'
    };

    const AUN_CRITERIA_RULES = [
        {
            standard: 'Tiêu chuẩn 1: Chuẩn đầu ra (PLO/CLO)',
            code: 'TC1.1',
            targetEvidences: 4,
            keywords: ['chuẩn đầu ra', 'plo', 'clo', 'mục tiêu đào tạo', 'ma trận', 'đề cương']
        },
        {
            standard: 'Tiêu chuẩn 2: Cấu trúc & Nội dung CTĐT',
            code: 'TC2.2',
            targetEvidences: 3,
            keywords: ['chương trình đào tạo', 'ctđt', 'tín chỉ', 'học phần', 'khung chương trình', 'kế hoạch giảng dạy']
        },
        {
            standard: 'Tiêu chuẩn 4: Đánh giá người học',
            code: 'TC4.1',
            targetEvidences: 4,
            keywords: ['đánh giá', 'rubric', 'đề thi', 'bài tập lớn', 'điểm', 'kết quả học tập', 'kiểm tra']
        },
        {
            standard: 'Tiêu chuẩn 8: Kết quả đầu ra & Phản hồi',
            code: 'TC8.3',
            targetEvidences: 4,
            keywords: ['khảo sát', 'phản hồi', 'hài lòng', 'cải tiến', 'pdca', 'tỷ lệ', 'việc làm']
        }
    ];

    // =========================================================================
    // 2. HÀM TIỆN ÍCH ĐỌC/GHI LOCALSTORAGE AN TOÀN & KIỂM TRA VAI TRÒ
    // =========================================================================
    function readStorage(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
            console.warn('[QMS Analytics] Lỗi đọc localStorage:', key, err);
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            window.dispatchEvent(new Event('qms-data-updated'));
        } catch (err) {
            console.error('[QMS Analytics] Lỗi ghi localStorage:', key, err);
        }
    }

    function getCurrentRole() {
        const user = readStorage(STORAGE_KEYS.CURRENT_USER, null) || readStorage('currentUser', null);
        if (!user) return 'admin'; // Mặc định phục vụ demo nếu chưa đăng nhập
        const role = String(user.role || '').toLowerCase();
        const email = String(user.email || '').toLowerCase();
        if (role.includes('admin') || email.includes('admin@')) return 'admin';
        if (role.includes('lecturer') || role.includes('giang') || email.includes('giangvien@')) return 'lecturer';
        return 'student';
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // =========================================================================
    // 3. KHỞI TẠO DỮ LIỆU MẪU MINH CHỨNG & KẾ HOẠCH CẢI TIẾN (NẾU CHƯA CÓ)
    // =========================================================================
    function ensureSeedData() {
        const existingEvidences = readStorage(STORAGE_KEYS.EVIDENCES, null);
        if (!Array.isArray(existingEvidences)) {
            writeStorage(STORAGE_KEYS.EVIDENCES, [
                {
                    id: 'MC-001',
                    title: 'Đề cương chi tiết và ma trận CLO học phần COMP2041',
                    courseCode: 'COMP2041',
                    criterionCode: 'TC1.1',
                    status: 'APPROVED',
                    confidence: 94,
                    uploadedBy: 'giangvien@dhhp.edu.vn',
                    createdAt: '2026-11-12'
                },
                {
                    id: 'MC-002',
                    title: 'Bộ tiêu chí đánh giá Rubric đồ án môn COMP3015',
                    courseCode: 'COMP3015',
                    criterionCode: 'TC4.1',
                    status: 'APPROVED',
                    confidence: 89,
                    uploadedBy: 'giangvien@dhhp.edu.vn',
                    createdAt: '2026-11-18'
                },
                {
                    id: 'MC-003',
                    title: 'Báo cáo tổng hợp khảo sát mức độ hài lòng học phần QMS1012',
                    courseCode: 'QMS1012',
                    criterionCode: 'TC8.3',
                    status: 'PENDING',
                    confidence: 92,
                    uploadedBy: 'giangvien@dhhp.edu.vn',
                    createdAt: '2026-12-01'
                }
            ]);
        }

        const existingCapa = readStorage(STORAGE_KEYS.CAPA_PLANS, null);
        if (!Array.isArray(existingCapa)) {
            writeStorage(STORAGE_KEYS.CAPA_PLANS, [
                {
                    id: 'CAPA-01',
                    criterionCode: 'TC1.1',
                    issue: 'Thiếu 03 minh chứng đối sánh CLO cho nhóm học phần DATA2020 và QMS1012',
                    action: 'Yêu cầu bộ môn rà soát, bổ sung đề cương chi tiết và tải lên kho minh chứng số',
                    owner: 'Trưởng Bộ môn CNTT',
                    deadline: '2026-12-20',
                    status: 'IN_PROGRESS'
                },
                {
                    id: 'CAPA-02',
                    criterionCode: 'TC8.3',
                    issue: 'Tỷ lệ sinh viên phản hồi khảo sát cuối kỳ chưa đạt ngưỡng 80%',
                    action: 'Gửi thông báo nhắc tự động tới sinh viên đã đăng ký học phần nhưng chưa nộp khảo sát',
                    owner: 'Cán bộ QLCL & Cố vấn học tập',
                    deadline: '2026-12-15',
                    status: 'OPEN'
                }
            ]);
        }
    }

    // =========================================================================
    // 4. THUẬT TOÁN PHÂN LOẠI MINH CHỨNG TỰ ĐỘNG & PHÂN TÍCH KHOẢNG CÁCH (GAP)
    // =========================================================================
    function classifyEvidenceText(title, description = '') {
        const text = `${title} ${description}`.toLowerCase();
        let bestMatch = AUN_CRITERIA_RULES[0];
        let maxScore = 0;

        AUN_CRITERIA_RULES.forEach(rule => {
            let hits = 0;
            rule.keywords.forEach(kw => {
                if (text.includes(kw)) hits += 1;
            });
            if (hits > maxScore) {
                maxScore = hits;
                bestMatch = rule;
            }
        });

        const confidence = maxScore === 0 ? 62 : Math.min(98, 74 + maxScore * 8);
        return {
            criterionCode: bestMatch.code,
            standardName: bestMatch.standard,
            confidence,
            matchedKeywords: maxScore
        };
    }

    function computeGapAnalysis() {
        const courses = readStorage(STORAGE_KEYS.COURSES, []);
        const surveys = readStorage(STORAGE_KEYS.SURVEYS, []);
        const evidences = readStorage(STORAGE_KEYS.EVIDENCES, []);

        // 1. Phân tích khoảng cách đáp ứng minh chứng theo từng tiêu chí AUN-QA
        const criteriaGaps = AUN_CRITERIA_RULES.map(rule => {
            const matched = evidences.filter(ev => ev.criterionCode === rule.code);
            const approvedCount = matched.filter(ev => ev.status === 'APPROVED').length;
            const totalCount = matched.length;
            const gapCount = Math.max(0, rule.targetEvidences - approvedCount);
            const fulfillmentRate = Math.min(100, Math.round((approvedCount / rule.targetEvidences) * 100));

            return {
                code: rule.code,
                standard: rule.standard,
                target: rule.targetEvidences,
                uploaded: totalCount,
                approved: approvedCount,
                gap: gapCount,
                rate: fulfillmentRate,
                severity: fulfillmentRate >= 75 ? 'LOW' : fulfillmentRate >= 40 ? 'MEDIUM' : 'HIGH'
            };
        });

        // 2. Phân tích khoảng cách phản hồi khảo sát theo từng mã học phần
        const fallbackCourses = [
            { code: 'COMP2041', name: 'Lập trình Web nâng cao', enrolled: true },
            { code: 'COMP3015', name: 'Công nghệ phần mềm', enrolled: false },
            { code: 'QMS1012', name: 'Đảm bảo chất lượng phần mềm', enrolled: false },
            { code: 'DATA2020', name: 'Cơ sở dữ liệu phân tán', enrolled: false }
        ];
        const activeCourses = Array.isArray(courses) && courses.length ? courses : fallbackCourses;

        const courseSurveyGaps = activeCourses.map(c => {
            const code = String(c.code || '').toUpperCase();
            const enrolledCount = c.enrolled ? 1 : 0;
            const respondedCount = surveys.filter(s => {
                const list = Array.isArray(s.enrolledCourses)
                    ? s.enrolledCourses.map(x => String(x).toUpperCase())
                    : [];
                return list.includes(code);
            }).length;

            const responseRate = enrolledCount === 0
                ? 0
                : Math.min(100, Math.round((respondedCount / enrolledCount) * 100));

            return {
                code,
                name: c.name || code,
                enrolledCount,
                respondedCount,
                responseRate,
                needsAction: enrolledCount > 0 && respondedCount === 0
            };
        });

        const avgFulfillment = Math.round(
            criteriaGaps.reduce((acc, item) => acc + item.rate, 0) / criteriaGaps.length
        );

        return { criteriaGaps, courseSurveyGaps, avgFulfillment };
    }

    // =========================================================================
    // 5. ĐIỀU PHỐI HIỂN THỊ ĐỘC LẬP (VIEW ISOLATION & KHÓA CHỐNG RE-RENDER)
    // =========================================================================
    let isAnalyticsViewActive = false;
    let isRendering = false;
    const hiddenSiblingsCache = [];

    function getMainContentContainer() {
        return (
            document.querySelector('main') ||
            document.querySelector('#mainContent') ||
            document.querySelector('.main-content')
        );
    }

    function hideOtherTabBlocks(host) {
        if (!host) return;
        Array.from(host.children).forEach(child => {
            if (child.id === 'qmsQualityAnalyticsView') return;
            if (child.style.display !== 'none') {
                hiddenSiblingsCache.push({ el: child, prevDisplay: child.style.display });
                child.style.display = 'none';
            }
        });
    }

    function restoreOtherTabBlocks() {
        while (hiddenSiblingsCache.length > 0) {
            const item = hiddenSiblingsCache.pop();
            if (item && item.el) {
                item.el.style.display = item.prevDisplay || '';
            }
        }
    }

    function injectSidebarMenuItem() {
        const role = getCurrentRole();
        const existingBtn = document.getElementById('navQualityGapAnalytics');

        // Ẩn phân hệ phân tích tổng hợp nếu là Sinh viên
        if (role === 'student') {
            if (existingBtn) existingBtn.remove();
            return;
        }

        if (existingBtn) return;

        const sidebarNav =
            document.querySelector('aside nav') ||
            document.querySelector('aside ul') ||
            document.querySelector('aside');

        if (!sidebarNav) return;

        const btn = document.createElement('button');
        btn.id = 'navQualityGapAnalytics';
        btn.type = 'button';
        btn.className =
            'w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors mt-1';
        btn.innerHTML = `
            <span class="inline-block w-2 h-2 rounded-full bg-purple-600"></span>
            <span>Phân tích Khoảng cách & PDCA</span>
        `;

        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            isAnalyticsViewActive = true;
            renderAnalyticsView();
        });

        sidebarNav.appendChild(btn);
    }

    function setSidebarActiveState(active) {
        const btn = document.getElementById('navQualityGapAnalytics');
        if (!btn) return;
        if (active) {
            btn.classList.add('bg-purple-100', 'text-purple-800', 'font-semibold');
        } else {
            btn.classList.remove('bg-purple-100', 'text-purple-800', 'font-semibold');
        }
    }

    function buildAnalyticsHtml() {
        const { criteriaGaps, courseSurveyGaps, avgFulfillment } = computeGapAnalysis();
        const evidences = readStorage(STORAGE_KEYS.EVIDENCES, []);
        const capaPlans = readStorage(STORAGE_KEYS.CAPA_PLANS, []);
        const isAdmin = getCurrentRole() === 'admin';

        const criteriaRows = criteriaGaps
            .map(item => {
                const badgeClass =
                    item.severity === 'LOW'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : item.severity === 'MEDIUM'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200';
                const severityLabel =
                    item.severity === 'LOW'
                        ? 'Đạt ngưỡng'
                        : item.severity === 'MEDIUM'
                        ? 'Cần bổ sung'
                        : 'Thiếu hụt cao';

                return `
                    <tr class="border-b border-slate-100 hover:bg-slate-50/80">
                        <td class="py-2.5 px-3 font-semibold text-slate-800">${escapeHtml(item.code)}</td>
                        <td class="py-2.5 px-3 text-slate-700">${escapeHtml(item.standard)}</td>
                        <td class="py-2.5 px-3 text-center">${item.approved}/${item.target}</td>
                        <td class="py-2.5 px-3 text-center font-semibold text-rose-600">-${item.gap} MC</td>
                        <td class="py-2.5 px-3">
                            <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                <div class="bg-blue-600 h-2 rounded-full" style="width: ${item.rate}%"></div>
                            </div>
                            <span class="text-xs text-slate-500">${item.rate}% đáp ứng</span>
                        </td>
                        <td class="py-2.5 px-3 text-center">
                            <span class="px-2.5 py-1 text-xs font-medium rounded-full border ${badgeClass}">
                                ${severityLabel}
                            </span>
                        </td>
                    </tr>
                `;
            })
            .join('');

        const courseRows = courseSurveyGaps
            .map(c => {
                const statusBadge =
                    c.enrolledCount === 0
                        ? '<span class="px-2.5 py-1 text-xs rounded-full bg-slate-100 text-slate-600">Chưa mở lớp / 0 SV</span>'
                        : c.respondedCount > 0
                        ? '<span class="px-2.5 py-1 text-xs rounded-full bg-blue-50 text-blue-700 border border-blue-200">Đã phản hồi theo môn</span>'
                        : '<span class="px-2.5 py-1 text-xs rounded-full bg-amber-50 text-amber-700 border border-amber-200">Chưa có phản hồi</span>';

                return `
                    <tr class="border-b border-slate-100">
                        <td class="py-2 px-3 font-semibold text-slate-800">${escapeHtml(c.code)}</td>
                        <td class="py-2 px-3 text-slate-700">${escapeHtml(c.name)}</td>
                        <td class="py-2 px-3 text-center">${c.enrolledCount} SV</td>
                        <td class="py-2 px-3 text-center">${c.respondedCount} phiếu (${c.responseRate}%)</td>
                        <td class="py-2 px-3 text-center">${statusBadge}</td>
                    </tr>
                `;
            })
            .join('');

        const capaRows = capaPlans
            .map(plan => {
                const statusMap = {
                    OPEN: { text: 'Mới đề xuất (Plan)', cls: 'bg-slate-100 text-slate-700' },
                    IN_PROGRESS: { text: 'Đang triển khai (Do)', cls: 'bg-blue-50 text-blue-700' },
                    DONE: { text: 'Đã khắc phục (Act)', cls: 'bg-emerald-50 text-emerald-700' }
                };
                const st = statusMap[plan.status] || statusMap.OPEN;
                return `
                    <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div class="space-y-1">
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">${escapeHtml(plan.id)} • ${escapeHtml(plan.criterionCode)}</span>
                                <span class="text-xs px-2.5 py-0.5 rounded-full font-medium ${st.cls}">${st.text}</span>
                            </div>
                            <p class="text-sm font-semibold text-slate-800">${escapeHtml(plan.issue)}</p>
                            <p class="text-xs text-slate-600">Hành động cải tiến: ${escapeHtml(plan.action)} • Phụ trách: <b>${escapeHtml(plan.owner)}</b> (Hạn: ${escapeHtml(plan.deadline)})</p>
                        </div>
                        ${
                            isAdmin
                                ? `<button type="button" data-advance-capa="${escapeHtml(plan.id)}" class="px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-slate-300 hover:bg-purple-50 hover:text-purple-700 shrink-0">
                                    Cập nhật vòng lặp PDCA
                                   </button>`
                                : ''
                        }
                    </div>
                `;
            })
            .join('');

        return `
            <div class="space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                        <h2 class="text-lg font-bold text-slate-900">Phân tích Khoảng cách Tiêu chuẩn (Gap Analysis) & Giám sát PDCA</h2>
                        <p class="text-xs text-slate-500 mt-0.5">Tự động phân loại minh chứng theo từ khóa AUN-QA và đối chiếu dữ liệu khảo sát học phần</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-100 text-right">
                            <div class="text-[11px] text-blue-600 font-medium">Mức đáp ứng tiêu chuẩn</div>
                            <div class="text-base font-bold text-blue-900">${avgFulfillment}%</div>
                        </div>
                        <div class="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-100 text-right">
                            <div class="text-[11px] text-emerald-600 font-medium">Tổng minh chứng số</div>
                            <div class="text-base font-bold text-emerald-900">${evidences.length} tệp</div>
                        </div>
                    </div>
                </div>

                <!-- KHỐI 1: PHÂN LOẠI MINH CHỨNG TỰ ĐỘNG -->
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                    <h3 class="text-sm font-bold text-slate-800">1. Tự động phân loại minh chứng theo tiêu chuẩn AUN-QA</h3>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                        <input id="qmsEvidenceTitleInput" type="text" placeholder="Nhập tên minh chứng (VD: Ma trận CLO học phần COMP2041...)" class="md:col-span-2 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-purple-500" />
                        <select id="qmsEvidenceCourseSelect" class="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white">
                            <option value="COMP2041">Học phần: COMP2041</option>
                            <option value="COMP3015">Học phần: COMP3015</option>
                            <option value="QMS1012">Học phần: QMS1012</option>
                            <option value="DATA2020">Học phần: DATA2020</option>
                        </select>
                        <button id="qmsAutoClassifyBtn" type="button" class="px-4 py-2 text-sm font-semibold rounded-lg bg-purple-600 text-white hover:bg-purple-700">
                            Phân loại & Lưu MC
                        </button>
                    </div>
                    <div id="qmsClassifyPreview" class="text-xs text-slate-600">
                        Gợi ý tự động: Nhập tiêu đề minh chứng để hệ thống nhận diện tiêu chuẩn và độ tin cậy phân loại.
                    </div>
                </div>

                <!-- KHỐI 2: BẢNG PHÂN TÍCH KHOẢNG CÁCH ĐÁP ỨNG TIÊU CHUẨN -->
                <div class="space-y-2">
                    <h3 class="text-sm font-bold text-slate-800">2. Bảng phân tích khoảng cách đáp ứng minh chứng theo tiêu chí</h3>
                    <div class="overflow-x-auto rounded-xl border border-slate-200">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-slate-100 text-slate-700 text-xs uppercase">
                                <tr>
                                    <th class="py-2.5 px-3">Mã TC</th>
                                    <th class="py-2.5 px-3">Tiêu chuẩn đánh giá AUN-QA</th>
                                    <th class="py-2.5 px-3 text-center">Đạt / Mục tiêu</th>
                                    <th class="py-2.5 px-3 text-center">Khoảng cách</th>
                                    <th class="py-2.5 px-3">Tiến độ đáp ứng</th>
                                    <th class="py-2.5 px-3 text-center">Cảnh báo</th>
                                </tr>
                            </thead>
                            <tbody>${criteriaRows}</tbody>
                        </table>
                    </div>
                </div>

                <!-- KHỐI 3: ĐỐI CHIẾU TỶ LỆ PHẢN HỒI KHẢO SÁT THEO HỌC PHẦN -->
                <div class="space-y-2">
                    <h3 class="text-sm font-bold text-slate-800">3. Đối chiếu khoảng cách phản hồi khảo sát theo từng học phần</h3>
                    <div class="overflow-x-auto rounded-xl border border-slate-200">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-slate-100 text-slate-700 text-xs uppercase">
                                <tr>
                                    <th class="py-2 px-3">Mã HP</th>
                                    <th class="py-2 px-3">Tên học phần</th>
                                    <th class="py-2 px-3 text-center">SV đăng ký</th>
                                    <th class="py-2 px-3 text-center">Tỷ lệ khảo sát</th>
                                    <th class="py-2 px-3 text-center">Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>${courseRows}</tbody>
                        </table>
                    </div>
                </div>

                <!-- KHỐI 4: GIÁM SÁT KẾ HOẠCH CẢI TIẾN CHẤT LƯỢNG LIÊN TỤC (PDCA) -->
                <div class="space-y-2.5">
                    <h3 class="text-sm font-bold text-slate-800">4. Giám sát kế hoạch cải tiến chất lượng liên tục (CAPA / PDCA)</h3>
                    <div class="space-y-2.5">${capaRows}</div>
                </div>
            </div>
        `;
    }

    function renderAnalyticsView() {
        if (isRendering) return;
        isRendering = true;
        try {
            const role = getCurrentRole();
            if (role === 'student' || !isAnalyticsViewActive) {
                restoreOtherTabBlocks();
                const existing = document.getElementById('qmsQualityAnalyticsView');
                if (existing) existing.remove();
                setSidebarActiveState(false);
                return;
            }

            const host = getMainContentContainer();
            if (!host) return;
            hideOtherTabBlocks(host);

            let view = document.getElementById('qmsQualityAnalyticsView');
            if (!view) {
                view = document.createElement('div');
                view.id = 'qmsQualityAnalyticsView';
                view.className = 'bg-white rounded-2xl p-5 border border-slate-100 shadow-sm w-full';
                host.appendChild(view);
            }
            view.innerHTML = buildAnalyticsHtml();
            setSidebarActiveState(true);
        } finally {
            isRendering = false;
        }
    }

    // =========================================================================
    // 6. ỦY QUYỀN SỰ KIỆN (EVENT DELEGATION) & ĐỒNG BỘ LIÊN TAB
    // =========================================================================
    document.addEventListener('input', function (e) {
        if (e.target && e.target.id === 'qmsEvidenceTitleInput') {
            const preview = document.getElementById('qmsClassifyPreview');
            if (!preview) return;
            const val = e.target.value.trim();
            if (!val) {
                preview.textContent = 'Gợi ý tự động: Nhập tiêu đề minh chứng để hệ thống nhận diện tiêu chuẩn.';
                return;
            }
            const res = classifyEvidenceText(val);
            preview.innerHTML = `Phân loại tự động: <b class="text-purple-700">${escapeHtml(res.criterionCode)} – ${escapeHtml(res.standardName)}</b> (Độ tin cậy: <b>${res.confidence}%</b>)`;
        }
    });

    document.addEventListener('click', function (e) {
        // 1. Lưu minh chứng mới với nhãn phân loại tự động
        if (e.target && e.target.id === 'qmsAutoClassifyBtn') {
            const titleEl = document.getElementById('qmsEvidenceTitleInput');
            const courseEl = document.getElementById('qmsEvidenceCourseSelect');
            const title = titleEl ? titleEl.value.trim() : '';
            if (!title) {
                alert('Vui lòng nhập tên minh chứng trước khi lưu.');
                return;
            }

            const classification = classifyEvidenceText(title);
            const evidences = readStorage(STORAGE_KEYS.EVIDENCES, []);
            evidences.unshift({
                id: 'MC-' + String(evidences.length + 1).padStart(3, '0'),
                title,
                courseCode: courseEl ? courseEl.value : 'COMP2041',
                criterionCode: classification.criterionCode,
                status: getCurrentRole() === 'admin' ? 'APPROVED' : 'PENDING',
                confidence: classification.confidence,
                uploadedBy: getCurrentRole() === 'admin' ? 'admin@dhhp.edu.vn' : 'giangvien@dhhp.edu.vn',
                createdAt: new Date().toISOString().slice(0, 10)
            });

            writeStorage(STORAGE_KEYS.EVIDENCES, evidences);
            renderAnalyticsView();
            return;
        }

        // 2. Cập nhật trạng thái vòng lặp PDCA / CAPA
        const advanceId = e.target && e.target.getAttribute('data-advance-capa');
        if (advanceId) {
            const plans = readStorage(STORAGE_KEYS.CAPA_PLANS, []);
            const nextStatusMap = { OPEN: 'IN_PROGRESS', IN_PROGRESS: 'DONE', DONE: 'OPEN' };
            const updated = plans.map(p =>
                p.id === advanceId ? { ...p, status: nextStatusMap[p.status] || 'IN_PROGRESS' } : p
            );
            writeStorage(STORAGE_KEYS.CAPA_PLANS, updated);
            renderAnalyticsView();
            return;
        }

        // 3. Nếu người dùng nhấn vào các mục điều hướng khác trên Sidebar -> thoát view này sạch sẽ
        const clickedNavBtn = e.target.closest('aside button, aside a');
        if (clickedNavBtn && clickedNavBtn.id !== 'navQualityGapAnalytics') {
            isAnalyticsViewActive = false;
            renderAnalyticsView();
        }
    });

    window.addEventListener('storage', function () {
        injectSidebarMenuItem();
        if (isAnalyticsViewActive) renderAnalyticsView();
    });

    window.addEventListener('DOMContentLoaded', function () {
        ensureSeedData();
        injectSidebarMenuItem();
    });
})();