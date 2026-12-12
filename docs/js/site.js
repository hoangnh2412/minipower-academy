/**
 * Danh sách workshop — thêm mục mới khi tạo buổi học.
 * path: đường dẫn tương đối từ thư mục docs/
 */
const WORKSHOPS = [
  {
    id: "01-gioi-thieu",
    title: "Buổi 01 — Workshop Minipower",
    description: "Chia sẻ về quản lý dự án và cách AI Minipower thay đổi cuộc chơi.",
    date: "2026-07-04",
    path: "workshops/01-gioi-thieu/index.html",
    homework: "workshops/01-gioi-thieu/homework.html",
  },
  {
    id: "02-minipower-la-ai",
    title: "Buổi 02 — Minipower là ai?",
    description:
      "Đi hết 17 chặng vòng đời một dự án để nhận ra Minipower là ai — đồng nghiệp AI nhớ và hỗ trợ ở mọi chặng.",
    date: "2026-07-25",
    path: "workshops/02-minipower-la-ai/index.html",
    homework: "workshops/02-minipower-la-ai/homework.html",
  },
  {
    id: "03-ai-foundation",
    title: "Buổi 03 — AI Foundation",
    description:
      "LLM, Prompt & Context Engineering — vì sao AI lúc trả lời cực hay, lúc bịa chuyện, và cách cho đủ ngữ cảnh để nó thành trợ lý đáng tin.",
    date: "2026-08-15",
    path: "workshops/03-ai-foundation/index.html",
    homework: "workshops/03-ai-foundation/homework.html",
  },
  {
    id: "04-discovery",
    title: "Buổi 04 — Khám phá cùng Minipower",
    description:
      "Soi lại ba tài liệu buổi 03 bằng chính Minipower: hai luật gõ prompt và ba nhóm câu hỏi để tự biết mình đang ở đâu, tài liệu có khớp nhau không, tiếp theo làm gì.",
    date: "2026-08-28",
    path: "workshops/04-discovery/index.html",
    homework: "workshops/04-discovery/homework.html",
  },
  {
    id: "05-chuan-bi-moi-truong",
    title: "Buổi 05 — Chuẩn bị môi trường",
    description:
      "Dựng nền trước khi xây: .NET 9, Node, Jarvis framework, SQLite. Ba prompt để cài công cụ, tạo không gian làm việc và tạo dự án — cả buổi không gõ dòng code nào.",
    date: "2026-09-05",
    path: "workshops/05-chuan-bi-moi-truong/index.html",
    homework: "workshops/05-chuan-bi-moi-truong/homework.html",
  },
  {
    id: "06-phan-tich-yeu-cau",
    title: "Buổi 06 — Từ tài liệu đến prototype",
    description:
      "Buổi thực hành trên dự án Hoá đơn điện tử: đọc tài liệu yêu cầu có sẵn theo trục UC → FR → BR, rồi vibe code ra prototype bấm được bằng kit Jarvis. Cách cũ mất vài tuần, nay còn vài tiếng.",
    status: "Sắp diễn ra",
    path: "workshops/06-phan-tich-yeu-cau/index.html",
    homework: "workshops/06-phan-tich-yeu-cau/homework.html",
  },
  {
    id: "07-chot-yeu-cau",
    title: "Buổi 07 — Chốt yêu cầu cùng Minipower",
    description:
      "Vì sao làm prototype vẫn phải có tài liệu: luồng BRD → BR · UC · FR, sơ đồ hoá quan hệ ba khái niệm và chỗ chúng chạm vào từng màn hình.",
    status: "Sắp diễn ra",
    path: "workshops/07-chot-yeu-cau/index.html",
    homework: "workshops/07-chot-yeu-cau/homework.html",
  },
  {
    id: "08-ke-hoach-thuc-thi",
    title: "Buổi 08 — Thiết kế giải pháp",
    description:
      "Kiến trúc (ADR), kế hoạch (Epic/Story/Task có XONG KHI) và bộ ca kiểm thử sinh từ tiêu chí nghiệm thu — ba đề bài cho máy.",
    status: "Sắp diễn ra",
    path: "workshops/08-ke-hoach-thuc-thi/index.html",
  },
  {
    id: "09-chot-ke-hoach",
    title: "Buổi 09 — Xây dựng kế hoạch",
    description:
      "Chữa bài ADR, kế hoạch và ca kiểm thử; phân biệt ca âm kỹ thuật với ca âm nghiệp vụ; tự ký hai cổng cuối trước khi máy viết code.",
    status: "Sắp diễn ra",
    path: "workshops/09-chot-ke-hoach/index.html",
  },
  {
    id: "10-vibe-code-demo",
    title: "Buổi 10 — Vibe code & Demo",
    description:
      "Bấm nút: AI viết code theo vòng lặp ba tầng Story → Epic → toàn bộ, có bốn điều kiện dừng; nghiệm thu không mở code và demo sản phẩm vừa sinh ra.",
    status: "Sắp diễn ra",
    path: "workshops/10-vibe-code-demo/index.html",
  },
];

/**
 * Danh sách bài chia sẻ nhỏ (ngoài chuỗi workshop chính).
 * path: đường dẫn tương đối từ thư mục docs/
 */
const SHARES = [
  {
    id: "claude-code-session-context",
    title: "Claude Code — Quản lý Session & Context",
    description:
      "5 lệnh nhỏ để kiểm soát trí nhớ của Claude Code: /clear, /compact, /resume, /memory, /cost.",
    path: "shares/claude-code/session-context/index.html",
  },
  {
    id: "teamwork-thuc-chien",
    title: "Teamwork trong thực chiến dự án",
    description:
      "Workshop 120 phút: niềm tin, giao tiếp, trách nhiệm, cùng thực thi và phát triển; hai hoạt động nhóm, cam kết của đội.",
    path: "shares/teamwork/index.html",
  },
  {
    id: "teamwork-retro",
    title: "Khách phàn nàn, đội họp lại thế nào?",
    description:
      "Bảy bước họp rút kinh nghiệm không đổ lỗi, kể lại từ một buổi retro thật: nêu vấn đề, lắng nghe, gom ý, tìm gốc rễ, chốt giải pháp, cam kết, phân công.",
    path: "shares/teamwork/retro.html",
  },
  {
    id: "teamwork-retro-mo-phong",
    title: "Mô phỏng một buổi retro",
    description:
      "Bản rút gọn chỉ có khung và chỗ trống: bảy bước họp rút kinh nghiệm vận hành thế nào, từ bảng vấn đề đến bảng phân công.",
    path: "shares/teamwork/retro-mo-phong.html",
  },
];

function renderWorkshops() {
  const list = document.getElementById("workshop-list");
  if (!list) return;

  if (WORKSHOPS.length === 0) {
    list.innerHTML = `
      <li class="empty-state">
        Chưa có workshop nào. Sao chép thư mục
        <code>workshops/_template</code> và cập nhật
        <code>docs/js/site.js</code>.
      </li>`;
    return;
  }

  list.innerHTML = WORKSHOPS.map((w) => {
    const statusBadge = w.status
      ? `<span class="badge">${w.status}</span>`
      : "";

    const homeworkLink = w.homework
      ? `<a class="meta-link" href="${w.homework}">📝 Bài tập về nhà</a>`
      : "";

    return `
      <li>
        <article class="workshop-card">
          <a class="workshop-card-link" href="${w.path}">
            <h2>${w.title} ${statusBadge}</h2>
            <p>${w.description}</p>
          </a>
          <div class="meta">
            ${w.date ? `<span>📅 ${w.date}</span>` : ""}
            <a class="meta-link" href="${w.path}">→ Xem slide</a>
            ${homeworkLink}
          </div>
        </article>
      </li>`;
  }).join("");
}

function renderShares() {
  const list = document.getElementById("share-list");
  if (!list) return;

  if (SHARES.length === 0) {
    list.innerHTML = `
      <li class="empty-state">Chưa có bài chia sẻ nào.</li>`;
    return;
  }

  list.innerHTML = SHARES.map((s) => {
    return `
      <li>
        <article class="workshop-card">
          <a class="workshop-card-link" href="${s.path}">
            <h2>${s.title}</h2>
            <p>${s.description}</p>
          </a>
          <div class="meta">
            <a class="meta-link" href="${s.path}">→ Xem slide</a>
          </div>
        </article>
      </li>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderWorkshops();
  renderShares();
});
