# Bản đồ tài liệu — 19 DOC chuẩn Minipower × 10 buổi

> **Neo cứng:** Minipower **v1.0.0** (tag `v1.0.0`, 2026-10-03) · dự án mẫu
> `minipower-work/einvoice-sample`. Mọi phân phase, phạm vi, tiền đề trong file này lấy từ
> `src/router/hooks/lib/rules.json` và `contracts/trace-spine.md` của v1.0.0 — **không suy diễn**.
>
> Lập 2026-12-09 · cập nhật 2026-12-10. Thay cho bảng tài liệu rải rác trong `curriculum.md`.
>
> **⚠️ Quyết định 2026-12-10 — BỎ TOÀN BỘ BƯỚC KÝ CỔNG.** Anh Hoàng chốt bỏ bước ký ở version
> Minipower mới. Không `DEC-REQ-*`, không `baseline/manifest.yaml`, không "bảy cổng".
> *"Con người chốt"* giờ hiện ra ở **`git diff`** (sửa gì) và **`memory/doc-debt.md`**
> (cố ý không làm gì, vì sao).

---

## 1. Bốn luật của v1.0.0 mà bản đồ này phải tuân

### 1.1 Phase sở hữu DOC nào — `phase_by_doc`

| Phase | DOC |
|---|---|
| `discovery` | 01 · 02 · 03 |
| `requirements` | **04 · 05 · 06 · 07 · 13 · 19** |
| `architecture` | 08 · 09 · 10 · 11 · 12 |
| `planning` | 14 · 15 |
| `delivery` | 16 · 17 |
| `change-control` | 18 |

### 1.2 Xương sống trace — `contracts/trace-spine.md`

```
Goal → Stakeholder → BR → UC → FR → AC ─┬→ Design → Code → Test → Deploy
DOC-01   DOC-02      04   05   06   07   │  09/11/12  CMP   TEST   17
                                          └→ NFR(13) ──────────→ Test
```

**Luật chung:** *mọi artifact trace được về một FR/AC.*

### 1.3 Phạm vi mỗi DOC — `doc_scope`

| Phạm vi | DOC | Nghĩa là |
|---|---|---|
| **module** | 04 · 05 · 06 · 07 · 16 · 19 | **Mỗi module một file** |
| **project** | 01 · 02 · 03 · 08 · 09 · 10 · 11 · 12 · 13 · 14 · 15 · 17 · 18 | Một file cho cả dự án |

> Hay nhầm nhất: **DOC-16 (ca kiểm thử) là theo module**, không phải một file chung.

### 1.4 Tiền đề theo ý định — `prereq_by_intent`

Hook `prereq-gate` nhận diện tài liệu **bằng tên file**, không đọc nội dung:

```js
const re = new RegExp(`^DOC-${doc}[-.]`, "i")   // khớp "DOC-06-srs.md" lẫn "DOC-06.md"
```

| Ý định (gõ gì thì kích hoạt) | Đòi DOC |
|---|---|
| `write-requirements` — *phân tích yêu cầu, viết SRS, use case* | 03 |
| `prototype` — *prototype, wireframe, phác giao diện* | 04 |
| `design-architecture` — *thiết kế kiến trúc / giải pháp / module* | 03 · 06 · **13** |
| `test` — *viết test, test case, kiểm thử* | 06 · **07** · 16 |
| `implement` — *viết code, hiện thực, build module* | 06 · **07** · 08 · 11 · 12 · 19 |
| `deploy` — *triển khai, go-live, release* | 15 · 17 |

**Hệ quả quan trọng:** AC viết lồng trong `DOC-06 §3` thì hook vẫn kết luận **thiếu DOC-07**, vì
không có file tên `DOC-07-*`. Đây đúng là tình trạng hiện tại của `einvoice-sample`.

---

## 2. Khuyến nghị đầu tiên — đổi `project_mode` sang `mvp`

`memory/profile.json` của `einvoice-sample` đang khai `project_mode: "standard"`.

| | `standard` *(đang dùng)* | `mvp` *(khuyến nghị)* |
|---|---|---|
| `gates.prereq` | **`block`** — thiếu DOC là chặn | `warn` — chỉ nhắc |
| `implement` đòi | 06 · 07 · 08 · 11 · 12 · 19 | **03 · 06 · 07** |
| Kỳ vọng | *"đủ 19 DOC, có baseline, sau baseline đổi gì cũng qua CR"* | Làm phần lõi trước, nợ ghi sổ |

Dự án đang chạy **MVP slice 31/80 FR**, bốn module để lại phase sau. Khai `standard` là **khai sai
thực tế**, và cái giá phải trả nằm ở buổi 10: bảo AI viết code sẽ bị chặn vì thiếu `DOC-08/11/12`.

> Đổi chế độ **không phải di trú gì** — v1.0.0 dùng chung một cấu trúc thư mục cho cả ba chế độ.
> Sửa một dòng trong `memory/profile.json`.

`mvp` có `docs_focus: ["01","03","06","07","09","17"]` — **không kỳ vọng `DOC-13`**. Khoá dạy MVP
nên **bỏ `DOC-13`** (quyết định 2026-12-09).

Hệ quả đã kiểm bằng code `requiresForIntent()`: `mvp` chỉ ghi đè tiền đề cho **`implement`** và
**`deploy`**; ý định `design-architecture` rơi về mặc định `03 · 06 · 13`. Nên ở buổi 08 khi viết
ADR, hook **nhắc một dòng** thiếu `DOC-13` — mức `warn`, **không chặn**.

> **Để nguyên cảnh báo đó, đừng tắt.** Nó cho lớp thấy **nợ hiện hình** đúng lúc cần dùng.
> Kèm theo: ghi một dòng vào `memory/doc-debt.md` — *thiếu `DOC-13` · cả dự án · vì chạy MVP ·
> cần trước khi lên `standard`*.

Lưu ý ngược lại: **`mvp` bỏ `DOC-13` nhưng vẫn giữ `DOC-07`.** Ý định `implement` ở `mvp` đòi đúng
`03 · 06 · 07`. Bỏ 13 thì không sao; **bỏ 07 thì buổi 10 kẹt**.

---

## 3. Bảng tổng — DOC nào làm ở buổi nào

| DOC | Tên | Phạm vi | Phase | Buổi **sinh ra** | Buổi **soi & sửa** | Trạng thái ở `einvoice-sample` |
|---|---|---|---|---|---|---|
| 01 | Vision / Business Case | project | discovery | **03** | 04 | ✅ có |
| 02 | Stakeholder Analysis | project | discovery | **03** | 04 | ✅ có |
| 03 | BRD | project | discovery | **03** | **04** | ✅ có |
| 04 | Business Rules | module | requirements | soạn sẵn → đọc ở **06** | **07** | ✅ 9 module |
| 05 | Use Cases | module | requirements | soạn sẵn → đọc ở **06** | **07** | ✅ 9 module |
| 06 | SRS | module | requirements | soạn sẵn → đọc ở **06** | **07** | ✅ 9 module |
| **07** | **Acceptance Criteria** | **module** | requirements | **07 — tách ra từ `DOC-06 §3`** | **07** | ❌ **thiếu file** |
| 08 | SAD | project | architecture | — *(nợ có chủ ý)* | — | ✅ có sẵn |
| **09** | **ADR** | project | architecture | **08** | **09** | ❌ thư mục rỗng |
| 10 | Integration Spec | project | architecture | — *(nợ)* | — | ✅ có (ERD) |
| 11 | Data Model | project | architecture | — *(nợ)* | — | ❌ |
| 12 | API Spec | project | architecture | — *(nợ)* | — | ❌ |
| 13 | NFR | project | requirements | — *(nợ có chủ ý — khoá dạy MVP)* | — | ❌ |
| **14** | **WBS / Estimate** | project | planning | **08** | **09** | ❌ |
| 15 | Project Plan | project | planning | soi lại ở **08** | **09** | ✅ có |
| **16** | **Test Strategy** | **module** | delivery | **08** | **09** | ❌ |
| 17 | Deployment Guide | project | delivery | — *(nợ — chạy trên máy học viên)* | — | ❌ |
| 18 | Change Request Register | project | change-control | — *(nợ — không dạy)* | — | ✅ có |
| 19 | Prototype / Wireframe | module | requirements | **06** | **07** | ⚠️ 5/9 module |

**Khoá dạy 11 DOC · nợ có chủ ý 7 DOC** (08 · 10 · 11 · 12 · **13** · 17 · 18) — mọi món nợ phải ghi vào
`memory/doc-debt.md`, cột *Vì sao chấp nhận thiếu* · *Cần trước khi*.

> `DOC-20` (UI Design Principles) của `einvoice-sample` **không thuộc 19 DOC chuẩn**. Đó là tài liệu
> quy ước riêng dự án, đặt đúng chỗ ở `docs/00-governance/`. Giữ nguyên, không đánh số vào chuẩn.

---

## 4. Chi tiết theo buổi

### Buổi 01 · 02 — không sinh tài liệu
Buổi nhận thức. 12 nỗi đau · vòng đời dự án · Minipower là ai.

### Buổi 03 — `discovery` · sinh DOC-01 · 02 · 03
Học viên làm bài tập ra ba tài liệu tổng quát. **Một file mỗi thứ** (project scope).

### Buổi 04 — `discovery` · soi & chốt BRD
Không sinh DOC mới. Soi lại ba tài liệu, học hai luật gõ prompt và ba nhóm câu hỏi.

> ⚠️ Buổi này **đã chạy 28/08** với cách gọi `/minipower` + khai `Phase:` và khái niệm *"Cổng 1"*.
> Cả hai đều lệch bản hiện tại (v1.0.0 không khai `Phase:`; bước ký đã bỏ). Cần nhắc miệng ở buổi 07.

> Câu *"BRQ đã có FR chưa?"* trả lời **"chưa có"** — đúng, vì `DOC-06` thuộc phase sau.

### Buổi 05 — không sinh tài liệu
Dựng nền: .NET 9 · ReactJS · SQLite · autotest · Jarvis. Tiền đề kỹ thuật cho buổi 06 và 10.

### Buổi 06 — `requirements` · sinh DOC-19
Học viên **đọc** `DOC-04 · 05 · 06` giảng viên soạn sẵn, rồi vibe code ra prototype.

Đúng chuỗi trace: `BR(04) → UC(05) → FR(06)` đã tồn tại **trước** khi dựng prototype — và cũng
thoả `prereq_by_intent.prototype` (đòi `DOC-04`).

**Ra nháp — buổi 07 mới soi và sửa.**

### Buổi 07 — `requirements` · **đóng trọn phase**

Ba việc sinh tài liệu:

| # | Việc | Ra cái gì |
|---|---|---|
| 1 | Hoàn thiện `DOC-04 · 05 · 06 · 19` | sửa theo danh sách kiểm 11 điều |
| 2 | **Tách AC ra file riêng** | `DOC-07-acceptance-criteria.md` × **5 module MVP** |

> **Thứ tự bắt buộc — việc 1 xong mới tới việc 2.** Xương sống trace xếp
> `BR(04) → UC(05) → FR(06) → AC(07)`; khuôn `DOC-07` mục 2 là bảng `AC ID | FR ID | UC ID` và
> mục 6 trace `AC → FR → UC → TC`, nên **mã FR và UC phải tồn tại trước**.
>
> Phân biệt cho lớp: **nghĩ** ra tiêu chí thì có thể nghĩ cùng lúc với FR *(viết thử AC là cách tốt
> nhất để lộ ra FR còn mơ hồ)*; nhưng **đánh mã và ra file** thì bắt buộc sau FR.
>
> Ở `einvoice-sample`, AC vốn đã viết cùng FR, nằm chung trong `DOC-06 §3`. Việc buổi 07
> **không đổi thứ tự sáng tác** — chỉ **tách bố cục** và bung thành Gherkin kèm `Negative path`.

Phase xong khi — **không ký, dùng tiêu chí đo được**:

```
1. Mười điều danh sách kiểm đã sửa hết
2. `npm run trace:check` chạy sạch
3. Món nợ đã ghi memory/doc-debt.md, có lý do
```

Ghi nợ `DOC-13` vào `doc-debt.md` — khoá dạy MVP, không sinh NFR.

> **Vì sao việc tách `DOC-07` đáng giá:** nó gỡ chốt chặn cho **ba buổi sau** cùng lúc —
> `test` (buổi 08–09) và `implement` (buổi 10) đều đòi `DOC-07`.

### Buổi 08 — `architecture` + `planning` + `delivery` · sinh DOC-09 · 14 · 16

| DOC | Phạm vi | Ra bao nhiêu file |
|---|---|---|
| **09** ADR | project | 6 ADR trong `docs/04-platform/DOC-09-adr/` |
| **14** WBS / Estimate | project | 1 file — Epic · Story · Task, có cột *trỏ về FR* và cột *Epic* |
| 15 Project Plan | project | soi lại bản đã có |
| **16** Test Strategy | **module** | **5 file** — mỗi module MVP một bộ `{MOD}-TC-NNN` |

**Ra nháp, chưa ký.**

> Tiền đề `design-architecture` đòi `03 · 06 · 13`. `DOC-13` **cố ý không làm** → hook nhắc một
> dòng ở mức `warn`, không chặn. Dùng đúng khoảnh khắc đó để chỉ vào `doc-debt.md`.

### Buổi 09 — soi & sửa lần hai

Không sinh DOC mới. Soi `DOC-09 · 14 · 15 · 16` theo ba danh sách kiểm, sửa.

Xong khi: ADR có bảng phương án **và cái đã loại** · mỗi Story trỏ FR + thuộc Epic + có *XONG KHI* ·
mỗi AC có ≥1 TC · mỗi Story có ≥1 ca `Unhappy` · **tổng số ca đã ghi lại**.

Con số tổng ca là **mốc cho buổi 10** — để phát hiện AI xoá bớt ca rồi báo "tất cả đều đạt".

### Buổi 10 — `delivery` · sinh code + kết quả test
Không sinh DOC mới. Nghiệm thu bằng ba cách: bấm theo AC · đọc kết quả test · đối chiếu ADR.

Với `project_mode: mvp`, `implement` chỉ đòi `03 · 06 · 07` — **đủ cả ba**, không bị chặn.

---

## 5. Phase xong khi nào — tiêu chí thay cho chữ ký

Bỏ chữ ký thì phải có thứ khác đánh dấu "xong". Dùng tiêu chí **đo được**:

| Phase | Xong khi |
|---|---|
| `requirements` *(buổi 07)* | 10 điều danh sách kiểm đã sửa · `npm run trace:check` sạch · nợ đã ghi `doc-debt.md` |
| `architecture` + `planning` *(buổi 09)* | ADR có bảng phương án và cái đã loại · mỗi Story trỏ FR + thuộc Epic + có *XONG KHI* · nợ đã ghi |
| `delivery` *(buổi 09)* | mỗi AC có ≥1 TC · mỗi Story có ≥1 ca `Unhappy` · tổng số ca đã ghi lại |

Hai trong ba dòng đầu **máy kiểm được**. Mạnh hơn một chữ ký không ai xác thực — và đúng với chính
tài liệu v1.0.0: `pipeline.md` ghi *"không hook nào chặn trên chữ ký"*.

> **Triết lý không được bỏ.** `CLAUDE.md` ghi *"AI chuẩn bị · Con người chốt"* là điều không buổi nào
> được phá. Bỏ nghi lễ ký thì quyết định của người phải hiện ở chỗ khác:
> **`git diff`** = sửa gì · **`doc-debt.md`** = cố ý không làm gì và vì sao. Chọn không làm cũng là
> một quyết định — và AI không điền hộ được, vì nó không biết dự án chịu được rủi ro nào.

---

## 6. Việc phải làm trên `einvoice-sample` trước khi dạy tiếp

| # | Việc | Vì sao |
|---|---|---|
| 1 | `memory/profile.json` → `project_mode: "mvp"` | Gỡ chặn `prereq-gate` ở buổi 10 |
| 2 | `memory/profile.json` → `current_phase` khớp thực tế *(đang ghi `discovery`)* | Tài liệu đã tới DOC-19 |
| 3 | Tách `DOC-07` cho 5 module MVP | Gỡ chặn `test` và `implement` |
| 4 | Ghi nợ `DOC-13` vào `doc-debt.md` | Khoá dạy MVP — không sinh NFR |
| 5 | Đồng bộ `trace-matrix.md` — thiếu `INV-BR-07/08`, `INV-AC-015…018`, `AUTH-BR-03/04` | Vật liệu chữa bài buổi 07 — sửa **sau khi** đã dạy |
| 6 | Ghi 4 module Out MVP vào `memory/doc-debt.md` | Nợ phải hiện hình |
| 7 | Ghi quyết định cắt phạm vi vào `memory/doc-debt.md` | 4 module Out MVP chưa ghi lý do |

> **Thứ tự quan trọng:** việc 5 là **ca chữa bài số 1 của buổi 07**. Sửa trước khi dạy thì mất
> vật liệu. Để nguyên, dạy xong rồi sửa cùng lớp.
