// =========================================================================
// NÂNG CẤP ĐĂNG KÝ HỌC PHẦN: LỚP HỌC PHẦN, GIẢNG VIÊN, LỊCH HỌC & ĐỊA ĐIỂM
// =========================================================================

(function () {
  const STORAGE_KEY = "qms_dhhp_registered_classes_v1";

  // Dữ liệu học phần kèm danh sách lớp học phần, thầy/cô, lịch học và địa điểm
  const COURSES_DATA = [
    {
      maHP: "COMP2041",
      tenHP: "Công nghệ phần mềm",
      hocKy: "HK1 (2026-2027)",
      tc: 3,
      clo: "CLO1, CLO2, CLO4",
      classes: [
        {
          maLop: "COMP2041.01",
          giangVien: "TS. Nguyễn Văn An",
          thu: "Thứ 2",
          tiet: "Tiết 1-3",
          phong: "Phòng B203 - Khu B"
        },
        {
          maLop: "COMP2041.02",
          giangVien: "ThS. Lê Thu Hà",
          thu: "Thứ 4",
          tiet: "Tiết 7-9",
          phong: "Phòng C105 - Khu C"
        }
      ]
    },
    {
      maHP: "COMP3015",
      tenHP: "Trí tuệ nhân tạo & NLP",
      hocKy: "HK1 (2026-2027)",
      tc: 3,
      clo: "CLO2, CLO3",
      classes: [
        {
          maLop: "COMP3015.01",
          giangVien: "ThS. Trần Thị Bình",
          thu: "Thứ 4",
          tiet: "Tiết 1-3",
          phong: "Phòng C301 - Khu C"
        },
        {
          maLop: "COMP3015.02",
          giangVien: "TS. Vũ Minh Đức",
          thu: "Thứ 6",
          tiet: "Tiết 1-3",
          phong: "Phòng Lab 1 - Khu B"
        }
      ]
    },
    {
      maHP: "QMS1012",
      tenHP: "Đảm bảo chất lượng & Kiểm định AUN-QA",
      hocKy: "HK1 (2026-2027)",
      tc: 2,
      clo: "CLO1, CLO5",
      classes: [
        {
          maLop: "QMS1012.01",
          giangVien: "PGS.TS. Lê Minh Tâm",
          thu: "Thứ 5",
          tiet: "Tiết 7-9",
          phong: "Phòng A105 - Khu A"
        },
        {
          maLop: "QMS1012.02",
          giangVien: "TS. Đặng Thị Mai",
          thu: "Thứ 3",
          tiet: "Tiết 4-6",
          phong: "Phòng A202 - Khu A"
        }
      ]
    },
    {
      maHP: "DATA2020",
      tenHP: "Cơ sở dữ liệu & Khai phá dữ liệu",
      hocKy: "HK1 (2026-2027)",
      tc: 3,
      clo: "CLO2, CLO3",
      classes: [
        {
          maLop: "DATA2020.01",
          giangVien: "TS. Phạm Hoàng Nam",
          thu: "Thứ 6",
          tiet: "Tiết 4-6",
          phong: "Phòng Lab 2 - Khu B"
        },
        {
          maLop: "DATA2020.02",
          giangVien: "ThS. Hoàng Quốc Việt",
          thu: "Thứ 2",
          tiet: "Tiết 1-3",
          phong: "Phòng B304 - Khu B"
        }
      ]
    }
  ];

  // Đọc dữ liệu đã đăng ký từ localStorage (mặc định đã đăng ký COMP2041.01)
  function getRegisteredMap() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return { COMP2041: "COMP2041.01" };
  }

  function saveRegisteredMap(map) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  // Lưu lớp đang chọn tạm trên dropdown của từng môn
  const selectedClassTemp = {};
  COURSES_DATA.forEach((c) => {
    const regMap = getRegisteredMap();
    selectedClassTemp[c.maHP] = regMap[c.maHP] || c.classes[0].maLop;
  });

  // Kiểm tra trùng lịch (cùng Thứ và Tiết với môn đã đăng ký khác)
  function checkScheduleConflict(targetCourse, targetClassObj, regMap) {
    for (const course of COURSES_DATA) {
      if (course.maHP === targetCourse.maHP) continue;
      const regClassCode = regMap[course.maHP];
      if (!regClassCode) continue;
      const regClass = course.classes.find((cl) => cl.maLop === regClassCode);
      if (
        regClass &&
        regClass.thu === targetClassObj.thu &&
        regClass.tiet === targetClassObj.tiet
      ) {
        return {
          conflictCourse: course.tenHP,
          conflictClass: regClass.maLop,
          time: `${regClass.thu} (${regClass.tiet})`
        };
      }
    }
    return null;
  }

  // Tìm bảng Đăng ký học phần hiện tại trên giao diện để nâng cấp
  function enhanceRegistrationTable() {
    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, div, span"));
    const targetHeading = headings.find(
      (el) =>
        el.children.length === 0 &&
        el.textContent &&
        el.textContent.includes("Đăng ký học phần & Liên kết Chuẩn đầu ra")
    );

    if (!targetHeading) return;

    const cardContainer = targetHeading.closest(".bg-white, section, div.rounded-2xl, div.rounded-xl") || targetHeading.parentElement.parentElement;
    if (!cardContainer) return;

    const table = cardContainer.querySelector("table");
    if (!table) return;

    const regMap = getRegisteredMap();

    // Tính tổng tín chỉ đã đăng ký
    let totalCredits = 0;
    COURSES_DATA.forEach((c) => {
      if (regMap[c.maHP]) totalCredits += c.tc;
    });

    // Cập nhật dòng "Tổng tín chỉ đang đăng ký: X tín chỉ"
    const allSpans = cardContainer.querySelectorAll("p, span, div");
    allSpans.forEach((el) => {
      if (
        el.children.length <= 1 &&
        el.textContent.includes("Tổng tín chỉ đang đăng ký:")
      ) {
        el.innerHTML = `Tổng tín chỉ đang đăng ký: <strong class="text-blue-600 font-bold">${totalCredits} tín chỉ</strong>`;
      }
    });

    // Cập nhật Header của bảng thêm cột LỚP & GIẢNG VIÊN, LỊCH HỌC & ĐỊA ĐIỂM
    const thead = table.querySelector("thead");
    if (thead) {
      thead.innerHTML = `
        <tr class="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
          <th class="py-3 px-3">MÃ HP</th>
          <th class="py-3 px-3">TÊN HỌC PHẦN &amp; LỚP</th>
          <th class="py-3 px-3">GIẢNG VIÊN</th>
          <th class="py-3 px-3">LỊCH HỌC &amp; ĐỊA ĐIỂM</th>
          <th class="py-3 px-2 text-center">TC</th>
          <th class="py-3 px-3">CLO LIÊN KẾT</th>
          <th class="py-3 px-3 text-center">TRẠNG THÁI</th>
          <th class="py-3 px-3 text-right">THAO TÁC</th>
        </tr>
      `;
    }

    // Render lại từng dòng học phần
    const tbody = table.querySelector("tbody");
    if (!tbody) return;

    tbody.innerHTML = COURSES_DATA.map((course) => {
      const registeredClassCode = regMap[course.maHP];
      const isRegistered = Boolean(registeredClassCode);
      const activeClassCode = registeredClassCode || selectedClassTemp[course.maHP] || course.classes[0].maLop;
      const activeClass =
        course.classes.find((cl) => cl.maLop === activeClassCode) || course.classes[0];

      const classSelectorHtml = isRegistered
        ? `<div class="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
             <span>Lớp: ${activeClass.maLop}</span>
           </div>`
        : `<div class="mt-1.5">
             <select data-course-select="${course.maHP}"
               class="text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 cursor-pointer">
               ${course.classes
                 .map(
                   (cl) =>
                     `<option value="${cl.maLop}" ${
                       cl.maLop === activeClass.maLop ? "selected" : ""
                     }>${cl.maLop} (${cl.thu}, ${cl.tiet})</option>`
                 )
                 .join("")}
             </select>
           </div>`;

      const statusBadge = isRegistered
        ? `<span class="inline-block px-2.5 py-1 text-[11px] font-semibold rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">Đã đăng ký</span>`
        : `<span class="inline-block px-2.5 py-1 text-[11px] font-medium rounded-full bg-slate-100 text-slate-500">Chưa đăng ký</span>`;

      const actionButton = isRegistered
        ? `<button type="button" data-action="unregister" data-course="${course.maHP}"
             class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 transition cursor-pointer">
             Hủy đăng ký
           </button>`
        : `<button type="button" data-action="register" data-course="${course.maHP}"
             class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-600 hover:text-white transition cursor-pointer">
             Đăng ký học
           </button>`;

      return `
        <tr class="border-b border-slate-50 hover:bg-slate-50/70 transition text-xs">
          <td class="py-3.5 px-3 font-bold text-slate-800 align-top">${course.maHP}</td>
          <td class="py-3.5 px-3 align-top">
            <div class="font-semibold text-slate-800">${course.tenHP} <span class="text-slate-400 font-normal">(${course.hocKy})</span></div>
            ${classSelectorHtml}
          </td>
          <td class="py-3.5 px-3 align-top">
            <div class="font-medium text-slate-700">${activeClass.giangVien}</div>
            <div class="text-[11px] text-slate-400">Giảng viên phụ trách</div>
          </td>
          <td class="py-3.5 px-3 align-top">
            <div class="font-semibold text-slate-700">${activeClass.thu} (${activeClass.tiet})</div>
            <div class="text-[11px] text-blue-600 font-medium">${activeClass.phong}</div>
          </td>
          <td class="py-3.5 px-2 text-center font-semibold text-slate-700 align-top">${course.tc}</td>
          <td class="py-3.5 px-3 text-blue-600 font-semibold align-top">${course.clo}</td>
          <td class="py-3.5 px-3 text-center align-top">${statusBadge}</td>
          <td class="py-3.5 px-3 text-right align-top">${actionButton}</td>
        </tr>
      `;
    }).join("");

    // Gắn sự kiện đổi lớp học phần trong dropdown
    tbody.querySelectorAll("select[data-course-select]").forEach((selectEl) => {
      selectEl.addEventListener("change", function () {
        const maHP = this.getAttribute("data-course-select");
        selectedClassTemp[maHP] = this.value;
        enhanceRegistrationTable();
      });
    });

    // Gắn sự kiện nút Đăng ký học / Hủy đăng ký
    tbody.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const action = this.getAttribute("data-action");
        const maHP = this.getAttribute("data-course");
        const currentMap = getRegisteredMap();
        const courseObj = COURSES_DATA.find((c) => c.maHP === maHP);

        if (action === "register" && courseObj) {
          const chosenClassCode = selectedClassTemp[maHP] || courseObj.classes[0].maLop;
          const chosenClassObj = courseObj.classes.find((cl) => cl.maLop === chosenClassCode);

          // Kiểm tra trùng lịch học
          const conflict = checkScheduleConflict(courseObj, chosenClassObj, currentMap);
          if (conflict) {
            alert(
              `Cảnh báo trùng lịch học!\n\nLớp ${chosenClassObj.maLop} (${conflict.time}) bị trùng giờ với học phần "${conflict.conflictCourse}" (${conflict.conflictClass}) bạn đã đăng ký.\nVui lòng chọn lớp học phần khác!`
            );
            return;
          }

          currentMap[maHP] = chosenClassCode;
          saveRegisteredMap(currentMap);
          enhanceRegistrationTable();
        } else if (action === "unregister") {
          delete currentMap[maHP];
          saveRegisteredMap(currentMap);
          enhanceRegistrationTable();
        }
      });
    });
  }

  // Theo dõi khi giao diện chuyển sang tab "Đăng ký học" để tự động nâng cấp bảng
  function initObserver() {
    enhanceRegistrationTable();
    const observer = new MutationObserver(() => {
      const table = document.querySelector("table");
      if (table && !table.dataset.upgradedSchedule) {
        const hasTarget = Array.from(document.querySelectorAll("h1, h2, h3, h4, div, span")).some(
          (el) => el.children.length === 0 && el.textContent.includes("Đăng ký học phần & Liên kết Chuẩn đầu ra")
        );
        if (hasTarget) {
          enhanceRegistrationTable();
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initObserver);
  } else {
    initObserver();
  }
})();