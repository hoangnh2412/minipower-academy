# Giai đoạn 1 — Ý tưởng & mục tiêu (Concept)

> **Buổi 07 — Chốt yêu cầu cùng Minipower** · slug `07-chot-yeu-cau`
> Chốt bản này **2026-12-12**. Deck thực tế: **29 slide · 18 sơ đồ**.
> Mỏ neo: Minipower **v1.0.0** · dự án `minipower-work/einvoice-sample`.

---

## 1. Thông điệp chính

> **Tài liệu không giết sáng tạo — nó khoanh chỗ không được phép sáng tạo.**

Học viên ra khỏi buổi phải trả lời được hai câu:

1. **Ba thứ `BR` · `UC` · `FR` là gì**, và nhìn trên một màn hình thật thì chúng nằm ở đâu.
2. **Chúng nối với nhau thế nào** — và vì sao thiếu mối nối thì prototype hỏng.

---

## 2. Bối cảnh trong lộ trình

| Buổi | Việc | Quan hệ với buổi 07 |
|---|---|---|
| 04 | Khám phá — soi `DOC-01` · `DOC-02` · `DOC-03` | Ba tài liệu mở đầu, buổi 07 nhắc lại ở slide 6 |
| 05 | Chuẩn bị môi trường | — |
| 06 | Từ tài liệu đến prototype | Học viên **đọc** tài liệu người khác viết |
| **07** | **Chốt yêu cầu** | Học viên hiểu **người ta viết nó ra sao**, rồi tự viết |
| 08 | Thiết kế giải pháp | Lấy `BR`/`UC`/`FR` buổi 07 làm đầu vào → `AC` · `TC` · `Plan` |

**Buổi 06 đọc — buổi 07 viết.** Đó là bước nhảy của buổi này.

---

## 3. Đối tượng

Người đã dựng được prototype ở buổi 06 **bằng cảm giác**, chưa gọi tên được thứ mình đang dựng.
Không yêu cầu biết nghiệp vụ hoá đơn điện tử — mọi ví dụ đều mở file ra đối chiếu được.

---

## 4. Phạm vi

### Có dạy

- **`BR` — quy tắc nghiệp vụ**: cấu trúc sáu phần, lấy mẫu `INV-BR-01`.
- **`UC` — kịch bản sử dụng**: cấu trúc sáu phần, lấy mẫu `INV-UC-002`.
- **`FR` — chức năng hệ thống**: cấu trúc sáu phần, lấy mẫu `INV-FR-05`.
- **Quan hệ giữa ba thứ**: ma trận `BR ↔ UC` (nhiều–nhiều), `UC → FR`, `FR → BR`.
- **Luồng xuyên module**: `BRD §7.1` — một hoá đơn cần bốn module cùng chạy.
- **Bộ câu hỏi khai thác**: mỗi loại ba câu mang đi phỏng vấn.

### Không dạy — có lý do

| Bỏ | Vì sao |
|---|---|
| `AC` — tiêu chí nghiệm thu | Chuyển hẳn sang **buổi 08**. Nếu lớp hỏi: trả lời một câu *"tuần sau"* rồi đi tiếp |
| `TC` — ca kiểm thử | Buổi 08 |
| Ký số, cổng ký, `gate` | Version mới của Minipower **đã bỏ** cơ chế này |
| `DOC-13` | Khoá dạy **MVP**; `project_mode: mvp` không kỳ vọng `DOC-13` |
| Bốn điểm sai tài liệu *(bản cũ)* | Cắt để deck còn chỗ cho phần cấu trúc và thực hành |
| Danh sách kiểm 10 điều *(bản cũ)* | Như trên |

---

## 5. Trục của buổi — sáu chương

Mỗi chương mở bằng một slide số lớn viền rỗng, nên lớp nhận ra nhịp mới ngay.

```
00  Lộ trình + tổng kết sáu buổi đã qua                               slide 1–3
01  "Làm prototype cứ thoải mái sáng tạo, sao phải nhiều tài liệu?"   slide 4–5
02  "Đặc tả trước" — với Minipower là những tài liệu nào?             slide 6–11
03  Dự án thật khai thác BR · UC · FR thế nào?                        slide 12–20
04  Vậy có được thoải mái sáng tạo không?                             slide 21–22
05  Đến lượt các bạn — UC hay FR?                                     slide 23–27
06  Bài tập về nhà                                                    slide 28–29
```

**Câu hỏi chương 01 treo suốt buổi**, tới chương 04 mới trả lời — và trả lời bằng đúng cụm từ
của nó: *"được sáng tạo, nhưng trong phạm vi yêu cầu; không thừa, không thiếu; phải đúng và đủ."*

### Mạch Phần 3 cố ý đối xứng

```
mổ BR [14] → nối BR→UC [15] → mổ UC [17] → nối UC→FR [18] → mổ FR [19] → gộp cả ba [20]
```

Ba slide mổ dùng **chung một khuôn**: bốn thẻ trên, hai hộp dưới. Nói rõ điều đó ở slide 14 thì
hai slide sau lớp đọc rất nhanh.

---

## 6. Nguyên tắc thiết kế nội dung

1. **Không có con số nào không tra được.** Mọi mã và mọi dòng trích đều chỉ ra file trong
   `einvoice-sample`. Lớp mở ra đối chiếu, không phải tin lời giảng.
2. **Hình thay chữ.** 17 sơ đồ, gần như không có slide chỉ-chữ. Mọi định nghĩa đều được
   diễn đạt bằng sơ đồ hoặc mô phỏng màn hình.
3. **Không viết tắt trần.** Luôn là `BR — QUY TẮC NGHIỆP VỤ`, không bao giờ chỉ `BR`.
4. **Không thuật ngữ nặng.** `SHALL` → **phải** *(giữ một dòng chú thích mờ vì tài liệu
   gốc viết tiếng Anh)*. Không `EARS`, không `swimlane`, không `traceability` trên slide.
5. **Không phím tắt.** `F3` · `F4` · `F8` là chi tiết prototype, đã gỡ sạch khỏi deck.
6. **Lý do quan trọng hơn đáp án.** Hai câu thực hành đều hỏi *"Vì sao"*, và slide đáp án
   trình bày **cây quyết định** chứ không chỉ kết luận.

---

## 7. Dự án mẫu và module bài tập

| Vai trò | Module | Lý do |
|---|---|---|
| **Mẫu giảng tại lớp** | `invoice` (INV) | Module lõi, 20 chức năng, 8 quy tắc — tài liệu dày nhất |
| **Bài tập về nhà** | `register` (REG) | Đang **mỏng thật**: `DOC-04` 15 dòng · `DOC-05` 80 dòng, trong khi `invoice` là 185 / 311 dòng. Có chỗ trống cho học viên làm, và chấm được bằng cách đối chiếu |

Cả lớp cùng một module để **chấm chung và so bài của nhau**.

---

## 8. Bài tập về nhà

Trang riêng: `docs/workshops/07-chot-yeu-cau/homework.html`. **Ba lối vào:**
nút 📝 trên thanh điều hướng của deck *(bấm được từ bất kỳ slide nào)* ·
nút lớn ở slide 28 · thẻ buổi 07 trên trang chủ.

**Bốn bước** — ba bước tài liệu + một bước prototype:

1. `DOC-04` — mỗi `REG-BR` viết đủ sáu phần *(mẫu slide 14)*
2. `DOC-05` — mỗi `REG-UC` điền đủ sáu phần *(mẫu slide 17)*
3. `DOC-06` — mỗi `REG-FR` kiểm đủ sáu phần *(mẫu slide 19)*
4. **Dựng màn hình** cho ba kịch bản `REG-UC-001…003` *(soi lại theo slide 20)*

**Nộp hai phần:** ① ba file tài liệu kèm **bảng mối liên quan** · ② ảnh chụp prototype,
đặt tên theo mã kịch bản.

> **Phần nối ba danh sách lại mới là phần tính điểm** — ba danh sách rời thì ai cũng làm được.

---

## 9. Ngân sách

| Phần | Slide | Phút |
|---|---|---|
| Mở — lộ trình & tổng kết 6 buổi | 1–3 | 6 |
| 1 — câu hỏi mở màn | 4–5 | 8 |
| 2 — luồng tài liệu | 6–11 | 28 |
| 3 — ví dụ trên dự án thật | 12–20 | 38 |
| Chốt | 21–22 | 10 |
| Thực hành | 23–27 | 16 |
| Giao việc | 28–29 | 6 |
| | **29 slide** | **112** |

Còn ~8 phút đệm trong khung hai tiếng.

## 10. Bám triết lý khoá học

```
AI = trợ lý ra quyết định   ·   Con người = người quyết định cuối cùng
```

Buổi này là **buổi con người quyết định nhiều nhất**: `BR` nào là luật, `UC` nào tách đôi,
`FR` nào thừa — AI không quyết hộ được, vì nó không biết nghiệp vụ và không chịu trách nhiệm pháp lý.
Hai câu thực hành chọn đúng vào chỗ đó: cả hai đều **không có đáp án máy móc**, phải lập luận.

---

## 11. Tài sản

| File | Vai trò |
|---|---|
| `2-script-final.md` | Lời giảng 29 khối, khớp số slide |
| `3-storyboard.md` | Bản đồ 29 slide, thiết bị từng slide |
| `docs/workshops/07-chot-yeu-cau/index.html` | Deck |
| `docs/workshops/07-chot-yeu-cau/homework.html` | Trang bài tập |
| `2-script-raw.md` | **Bản nháp đầu — đã lạc hậu**, giữ làm lịch sử |
| `4-prompts.md` | Chưa dùng *(deck không có ảnh sinh)* |
