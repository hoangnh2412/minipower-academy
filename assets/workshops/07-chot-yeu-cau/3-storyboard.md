# Giai đoạn 3 — Storyboard (Bảng phân cảnh)

> Bản đồ **29 slide** của deck `docs/workshops/07-chot-yeu-cau/index.html`.
> **18 sơ đồ SVG · 1 lưới làn đặc tả · 1 khối trích dẫn · 0 hộp rủi ro**
>
> **Lối vào bài tập — ba chỗ:** nút 📝 trên **thanh điều hướng** *(mọi slide)* ·
> nút lớn trên **slide 28** · thẻ buổi 07 trên **trang chủ**.

## Trục của buổi *(chốt 2026-12-12)*

Mở bằng **phản biện của học viên**, rồi trả lời bằng **luồng tài liệu**:

| Phần | Slide | Nội dung |
|---|---|---|
| Mở | 1–3 | Bìa + **lộ trình 10 buổi** *(đồng bộ deck 05 · 06)* + **tổng kết 6 buổi đã qua** |
| 1 | 4–5 | **Câu hỏi mở màn** + bằng chứng cả ngành đặc tả trước |
| 2 | 6–11 | **mở chương** · ba DOC · BRD gồm gì · chẻ ba · **bộ câu hỏi phỏng vấn** |
| 3 | 12–20 | **Ví dụ trên dự án thật** — mở chương · chốt module `INV` · **luồng xuyên module** · `BRD→BR` · cấu trúc **quy tắc** · cấu trúc **kịch bản** · cấu trúc **chức năng** · ba lớp trên một màn hình |
| Chốt | 21–22 | **mở chương** · **trả lời câu hỏi mở màn** |
| Thực hành | 23–27 | **mở chương** · **hai cặp câu hỏi + đáp án** |
| Giao việc | 28–29 | **mở chương** · **bài tập về nhà** |

> **⚠️ CẮT MẠNH 12/12 — còn 14 slide.** Đã bỏ **ba slide định nghĩa `BR`/`UC`/`FR`**
> *(định nghĩa giờ nằm trong sơ đồ slide 7 và 9 — không còn slide chữ)*,
> cùng: bảng ba khái niệm · *BR hay FR?* ·
> bảng nối BR → màn hình · *đứt mắt nào → rủi ro* · **ba slide điểm sai + tổng kết** · **slide chốt**.
> Deck **kết thúc ở slide 17**, chưa có phần đóng buổi.
> Bản 26 slide lưu ở scratchpad (`index.26slide.bak.html`).
>
> **Cỡ hình:** mọi sơ đồ chạy gần full màn hình — `.figwide` 1480px, `.figwide.big` 1760px,
> slide `figslide` thu padding ngang còn ~1.8vw, SVG giới hạn `max-height: calc(100vh - 9rem)`.

> **Vì sao điểm sai để cuối.** Bản trước mở bằng bốn slide điểm sai. Giờ lớp phải **biết chuỗi
> trước** thì mới nhìn ra chỗ đứt. Slide [2] treo câu hỏi; [3] trả lời bằng **bằng chứng ngoài**
> — bốn bộ công cụ cùng luật *đặc tả trước, code sau*; tới [22]–[27] câu hỏi mới có đáp án đầy đủ.

> **Bỏ 4 slide (12/12):** *Ba tài liệu đầu mang gì xuống* · *Bốn thành tám* · *Ba nguồn BA bổ sung* ·
> *Sáu thứ đó để làm gì*. Ba cái sau là **bản chữ của sơ đồ liền trước** — giữ sơ đồ, bỏ bản chữ.
> **Mất theo:** hai trích dẫn quy ước mã `BR-{MOD}` vs `{MOD}-BR`, con số `UC` và tiêu chí nghiệm thu 0 lần trong BRD,
> và ba trích dẫn bằng chứng cho ba nguồn BA bổ sung *(tóm tắt vẫn còn trên sơ đồ slide 5)*.

**Đã bỏ:** danh sách kiểm 10 điều · ba nhịp tự soi/soi chéo · bằng chứng ngoài
(Spec Kit · Kiro · Anthropic · EARS) · ký cổng · TC.
*(Bản 44 slide đầy đủ lưu ở scratchpad.)*

## Ba luật dựng

### 1. Mọi điểm sai phải có trích dẫn
Không nhận xét *"tài liệu này lệch"*. Chiếu **nguyên văn file** kèm **đường dẫn + số dòng**
(`.cite-src`), ô sai tô `<mark>` đỏ, ô đúng tô `<mark class="ok">` xanh.
Khối sai dùng `.cite.bad` *(viền đỏ)*, khối đúng dùng `.cite` *(viền xanh dương)*.

### 2. Mỗi điểm sai phải kèm rủi ro
Hộp `.risk` viền đỏ, nhãn **RỦI RO** — trả lời *"sai thế thì hỏng cái gì"*.
Không có hộp này thì điểm sai chỉ là chuyện sạch sẽ, lớp không nhớ.

### 3. Lập luận trừu tượng phải có sơ đồ
Quan hệ giữa bốn khái niệm và chuyện *"đứt thì sao"* là phần dễ nói suông nhất — nên mỗi chỗ
một sơ đồ, dựng theo lối **hai nửa sai / đúng** hoặc **chuỗi có nhãn**.

## Ngôn ngữ hình ảnh

| Thiết bị | Dùng làm gì | Số |
|---|---|---|
| **`.cite` / `.cite.bad`** | Trích dẫn nguyên văn + số dòng · `mark.uc` xanh = từ UC, `mark.br` vàng = từ BR | 12 |
| **`.risk`** | Hộp rủi ro viền đỏ — **riêng buổi 07** | 5 |
| **`.figwide` + `svg`** | Sơ đồ rộng nền `#0b0f16` | 7 |
| **`.cover-bg`** | Nền SVG mờ bìa — bốn hộp nối nhau | 1 |
| **`.toc`** | Lưới 2×2 bốn việc của buổi — **riêng buổi 07** | 1 |
| **`.defbox`** | Hộp định nghĩa viền trái — **riêng buổi 07** | 4 |
| **`table.cmp`** | Bảng; `tr.hi` xanh dương, `tr.key` tím | 9 |
| **`.chot`** | Câu chốt | 1 |
| **`.big-q`** | Câu chốt chữ lớn | 2 |
| **`.afternote`** | Ghi chú viền trái | 9 |

**Màu có nghĩa cố định:** 🟡 vàng `#f5a623` = BR · 🔵 xanh dương `#3b82f6` = UC · FR ·
🟢 xanh lá `#34d399` = đúng, hợp lệ · 🔴 đỏ `#f87171` = sai, vắng mặt, rủi ro ·
🟣 tím `#a78bfa` = prototype, hàng chí mạng.

## Tám sơ đồ — làm gì

| Slide | Sơ đồ | Ý đồ |
|---|---|---|
| 1 | Bốn hộp nối nhau *(nền bìa)* | Chuỗi bốn mắt, hộp cuối xanh lá |
| **8** | **Sơ đồ hai tầng — bảy tài liệu** | **Tầng trên cấp dự án**: `DOC-01` `OBJ` · `DOC-02` `STK` · `DOC-03 BRD` *(viền tím, là hub)* → **cầu nối `BRD §8 Module index · 9 module`** → **tầng dưới cấp module**: `BR →(chi phối)→ UC →(đẻ ra)→ FR` → `PROTOTYPE` |
| **10** | **Bản đồ 4 → 8** | Hai cột: trái **4 quy tắc BRD**, phải **8 quy tắc DOC-04**. Đường nối có màu nghĩa: ⚪ xám **1:1** · 🟡 **tách đôi** · 🟢 gạch đứt = **BA bổ sung, ba nguồn — mỗi nguồn kèm một con số kiểm được** (bảng trạng thái đã có · 5 cột → 12 cột · CTS 0 lần). Hai đường xám **bắt chéo** = số hai dải không song song — **số học, không phải lỗi**. Vạch đỏ bên trái `INV-BR-07/08` = **vắng trong bảng truy vết** (slide 3) |
| **13** | **Ví dụ BRD → BR** | Ba tầng: **một dòng BRD §5.3** → **sáu ô bổ sung** *(mã · loại · trỏ về · phạm vi trạng thái · mã lỗi · điều kiện `IF…THEN`)* → **hành vi màn hình** *(nút Sửa disabled)*. Ô thứ 6 viền xanh lá — nó là đầu vào của ca kiểm thử buổi 08 |
| **12** | **Đứt mắt nào → rủi ro gì** | Bốn hộp gạch đứt đỏ · dưới mỗi hộp: hậu quả + mức dễ phát hiện · trục *"càng về phải càng khó thấy"* |
| **17** | `[Điều kiện]` → `[Hành động]` | Dạng viết của một BR |
| **19** | **FR trỏ về đâu** | Hai mũi tên xanh trỏ ngược về UC/BR · gạch đứt đỏ *"= chức năng mồ côi"* |
| **20** | **Chẻ đôi Happy / Negative** | `Given·When` chẻ hai nhánh xanh / đỏ |
| **21** | **BR sinh ra FR** | Hộp vàng `INV-BR-01` → *"sinh ra"* → hộp xanh dương `FR` |
| **22** | **Khái niệm → màn hình** | Bốn nhãn trái nối sang **một màn hình mẫu** phải (toolbar · bộ lọc · bảng · badge) |

Sơ đồ **20** là sơ đồ quan trọng nhất của phần 4 — nó biến câu *"prototype là tài liệu đọc thành
hình"* thành thứ nhìn thấy được.

## Danh sách slide

| # | Slide | Thiết bị | Nội dung chính |
|---|---|---|---|
| 1 | **Bìa** | cover-bg · grad | *"BR · UC · FR"* |
| 2 | **Lộ trình 10 buổi** | `.roadmap` 10 thẻ | 01–06 ✓ xanh · **07 current nhấp nháy** · 08 next vàng · 09–10 mờ |
| 3 | **Tổng kết 6 buổi** 🔑 | **sơ đồ 6 dòng tích xanh** + 2 hộp | mỗi buổi *đã có gì* · 🟢 **đã có prototype bấm được** · 🟡 **còn thiếu: ai viết tài liệu đó** |
| 4 | **Câu hỏi mở màn** 🔑 | `.chapter` **mở chương 01** — số viền rỗng cỡ đại *(cùng style slide 5)* | *"Làm prototype cứ sáng tạo, sao phải nhiều tài liệu?"* |
| 5 | **Bốn bộ công cụ — cùng một luật** 🔑 | `.specgrid` **4 làn thẻ gần full màn hình** *(bỏ SVG — dựng bằng thẻ như deck 05 · 06)* · slide `.wideslide` · quote + bản dịch | Spec Kit · Kiro · BMAD · Minipower |
| 6 | **Mở chương 02** | `.chapter` — số viền rỗng cỡ đại, **chỉ câu hỏi** | *"đặc tả trước gồm những tài liệu nào?"* |
| 7 | **Ba tài liệu mở đầu** | **sơ đồ hội tụ** | `DOC-01` + `DOC-02` → **`DOC-03`** · hộp BRD nay là **ba câu hỏi khai thác**, bỏ đếm dòng |
| 8 | **BRD gồm những gì?** | **sơ đồ 12 mục** | §5 là nửa dày nhất — **con số nói miệng, không in** |
| 9 | **Từ tài liệu yêu cầu đến màn hình** 🔑 | **sơ đồ chẻ–chụm, không chữ chú thích** · mã + tên đủ · **hộp PROTOTYPE phát sáng** (`feDropShadow`) | mỗi hộp: *trả lời gì · ví dụ hoá đơn · thiếu thì hỏng kiểu nào* |
| 10 | **Bộ câu hỏi khai thác** 🔑 | **sơ đồ 3 hộp câu hỏi**, đầu hộp mã + tên, **không nhãn** | **ba câu phỏng vấn cho mỗi loại** · mũi tên *ràng buộc* / *rút ra* · vòng gạch đứt *thực thi* trỏ ngược |
| 11 | **Mở chương 03** | `.chapter` — số viền rỗng cỡ đại | *"Dự án thật khai thác BR · UC · FR thế nào?"* |
| 12 | **BRD chia chín module** | **sơ đồ 9 thẻ, không chú giải** | `INV` **20 FR** · **76 FR → MVP nhận 31** |
| 13 | **Quy trình đăng ký &amp; phát hành** 🔑 | **sơ đồ làn** `SYS`·`REG`·`INV`·`TXN` + nhánh lỗi gạch đứt | BRD §7.1 — chứng thư số · tờ khai · lập · ký gửi · ghi log |
| 14 | **Bản đồ 4 → 8** 🔑 | **sơ đồ hai cột**, mỗi quy tắc **2 dòng**: mã + tên, rồi **nội dung thật** | 1:1 · tách đôi · 3 cái BA bổ sung · nhấn `BR-02` xóa tuần tự · `BR-06` Lưu → **Chờ ký** |
| 15 | **Cấu trúc một quy tắc** 🔑 | **sơ đồ 4 thẻ + 2 hộp** *(cặp với slide 17)* | `INV-BR-01`: mã·tên · loại·ưu tiên · trỏ về đâu · phạm vi · **hành vi + IF/THEN** · **báo lỗi + ngoại lệ** |
| 16 | **Quy tắc dùng cho kịch bản nào** 🔑 | **ma trận 8×5 chấm tròn** *(thay sơ đồ mũi tên rối)* | đọc **cột** = 1 kịch bản nhiều luật · đọc **hàng** = 1 luật nhiều kịch bản · hàng trống `BR-05` ngoài MVP |
| 17 | **Cấu trúc một kịch bản (UC)** 🔑 | **sơ đồ 4 thẻ + 2 hộp** | `INV-UC-002`: tác nhân · kích hoạt · tiền/hậu điều kiện · **8 bước** · **4 nhánh thay thế** |
| 18 | **Kịch bản dùng chức năng nào** 🔑 | **sơ đồ hai cột** | 8 bước → **5 chức năng** · 3 FR mang theo luật |
| 19 | **Cấu trúc một chức năng** 🔑 | **sơ đồ 4 thẻ + 2 hộp** *(cặp với 14 · 16)* | `INV-FR-05`: mã · ưu tiên · thuộc `UC` · chịu `BR` · **câu phát biểu “phải”** · **mã ô nhập `UI-INV-FRM-*`** |
| 20 | **BR · UC · FR trên giao diện** 🔑 | **sơ đồ 3 mô phỏng** · đầu cột **hai dòng**: mã + tên, rồi mô tả | nút sáng/mờ · ba màn nối nhau · ba vùng viền màu |
| 21 | **Mở chương 04** | `.chapter` — số viền rỗng cỡ đại | *"Vậy có được thoải mái sáng tạo không?"* |
| 22 | **Được — nhưng đúng và đủ** 🔑 | **sơ đồ ba cột + hai thẻ** | 🔴 THIẾU · 🟢 TRONG PHẠM VI *(cách thể hiện — tự do)* · 🔴 THỪA · thẻ **ĐÚNG** + **ĐỦ** |
| 23 | **Mở chương 05** | `.chapter` — số viền rỗng cỡ đại | *"Đến lượt các bạn — UC hay FR?"* |
| 24 | **Thực hành 1** 🔑 | `.qslide` — **chỉ câu hỏi** + hai ô chọn | *Tạo hoá đơn qua API là `UC` hay `FR`?* |
| 25 | **Trả lời 1** 🔑 | **sơ đồ cây quyết định**, trần | nhánh rẽ **"có tác nhân mới không?"** · KHÔNG → `FR` · CÓ → `UC` mới · *kiểm Actor Catalog + `Q-02` nói miệng* |
| 26 | **Thực hành 2** 🔑 | `.qslide wide` — **chỉ câu hỏi** + hai ô chọn | *Admin ký / User ký — **hai UC hay hai FR**?* |
| 27 | **Trả lời 2** 🔑 | **sơ đồ chụm** + hai thẻ + dải cảnh báo | **cả hai đều sai** → một `INV-UC-007` · khác ở **tiền điều kiện** · ngoại lệ `INV-UC-009` · 5×15 = **75 bản sao** |
| 28 | **Mở chương 06** | `.chapter` — số viền rỗng cỡ đại | **"Bài tập về nhà"** |
| 29 | **Phân tích module `REG`** | **4 thẻ ngang bằng** (3 tài liệu + 1 tím prototype) · **2 ô nộp bài** · **nút sang `homework.html`** *(không nhãn — slide 27 đã nói)* | **Cả lớp cùng module `REG`** · mỗi bước trỏ về slide mẫu **14 · 16 · 18** · bước 4 **dựng màn hình** · nộp **① danh sách + mối liên quan ② ảnh chụp prototype** · dẫn sang buổi 08: `AC` · `TC` · `Plan` |

## Slide cần chậm lại

**3 · 4 · 5 · 9 · 10 · 14 · 15 · 17 · 19 · 22 · 25 · 27**

- **2** — câu hỏi mở màn. **Đừng trả lời ngay.** Để nó treo suốt buổi
- **3** — bốn bộ công cụ. Chỉ vào **vạch đứt dọc**: ô cuối hàng nào cũng là code.
 Chốt: *không phải quy trình bắt thế — ai làm việc với AI nghiêm túc cũng đi đường này*
- **8** — sơ đồ xương sống của cả buổi. Nhấn **hai tầng**: ba tài liệu đầu *đặt khung* cho cả dự án,
 bốn mắt mới là thứ *chẻ nhỏ theo module*. Cầu nối là `BRD §8 Module index`
- **5** — BRD gồm gì. Chỉ vào **§5 = 185/397 dòng**, gần một nửa. Nhắc §10 *Câu hỏi mở*:
 BRD **không giấu chỗ chưa biết**
- **4** — ba DOC mở đầu. Chốt: **chỉ BRD đi tiếp xuống module**; `DOC-01`/`DOC-02` đặt khung
- **6** — chín module. Chỉ `INV` **20 FR** *(module bám suốt buổi)* và **76 → 31**:
 cắt gần 60% phạm vi, cuối buổi quay lại xem quyết định đó ghi ở đâu
- **7** — chẻ ba ra prototype. **Bản đồ cho cả phần còn lại.** Nhấn ba dòng đỏ: thiếu `BR` →
 *cư xử sai*; thiếu `UC` → *không nối được*; thiếu `FR` → **thừa chứ không thiếu** *(kiểu hỏng
 khó nhận ra nhất)*. Nếu lớp hỏi *"thế nào là xong"* — trả lời một câu: **buổi 08**
- **8** — thứ tự viết. Trả lời thẳng câu lớp hay hỏi *"làm cái nào trước?"*:
 `BR` và `UC` song song được, `FR` phải sau.
 **Ví dụ xương sống:** `INV-FR-07` = *"sửa HĐ Chờ ký"* (xanh, từ `UC-003`) + *"SHALL NOT sửa HĐ
 đã ký"* (vàng, từ `BR-01`) — một câu hai nửa, hai cột trace khớp.
 Chốt **bằng lời**: *bắt đầu có thứ tự, hoàn thành cùng lúc* — dẫn chứng `INV-BR-07/08` sinh ra
 muộn. **Slide chỉ còn sơ đồ + ví dụ**, phần bảng trace và câu chốt nằm ở kịch bản
- **9** — bản đồ 4 → 8. Để lớp đọc hết tám hàng bên phải rồi mới nói đường nối.
 **Phải nói rõ hai đường xám bắt chéo là số học, không phải lỗi** — nếu không lớp hiểu sai
- ~~ba nguồn~~ *(slide đã bỏ — tóm tắt nằm trong khối xanh lá của slide 5)* · trước đây có **ba trích dẫn**: bảng trạng thái nằm ngay trên mục Quy tắc nhưng
 không trong danh sách · BRD 5 cột vs wireframe 12 cột *(4 cột phải tính)* · `CTS` 0 lần.
 Chốt: *bổ sung là việc của BA; bổ sung mà không nối vào bảng truy vết mới là lỗi*
- **10** — ví dụ xương sống: *một dòng BRD → sáu thứ → một nút bị làm mờ*.
 Slide biến cả bài giảng thành thứ sờ được


 thứ `BR` không diễn tả được




## Ngân sách

| Phần | Slide | Số slide | Phút |
|---|---|---|---|
| Mở — lộ trình & tổng kết | 1–3 | 3 | 6 |
| 1 — câu hỏi mở màn | 4–5 | 2 | 8 |
| 2 — luồng tài liệu | 6–11 | 6 | 28 |
| 3 — ví dụ dự án thật | 12–20 | 9 | 38 |
| Chốt | 21–22 | 2 | 10 |
| Thực hành | 23–27 | 5 | 16 |
| Giao việc | 28–29 | 2 | 6 |
| | | **29** | **112** |

Còn **~8 phút đệm** trong khung 2 tiếng — đủ cho hỏi đáp phát sinh.

**Nếu cháy giờ, cắt theo thứ tự này:** slide 12 *(chín module)* → slide 5 *(bốn bộ công cụ)*
→ slide 15 *(ma trận quy tắc ↔ kịch bản)*. Không cắt ba slide cấu trúc 14 · 17 · 19
và hai cặp thực hành — đó là lõi của buổi.

## Việc còn lại

- **Chưa có `homework.html`** — bản ngắn chưa có slide bài tập. Nếu cần giao bài thì thêm slide 28
 *(nội dung lấy từ bản 44 slide ở scratchpad: sửa lỗi · `trace:check` sạch · tách `DOC-07` ·
 ghi `doc-debt`)*
- **Chưa soi tràn slide** ở 1024×640 · 1280×720. Nghi nhất: **4 · 5 · 9** *(hai khối trích dẫn)* · **12** *(bảng 3 hàng + ba trích dẫn trong reveal)* ·
 **8** *(cao 460px)* · **10** *(cao 510px — cao nhất deck)* · **13** *(cao 440px)* · **22** *(sơ đồ lớn + bảng)*
- **Số dòng trong 10 khối trích dẫn phải kiểm lại** nếu `einvoice-sample` được sửa.
 `trace-matrix.md` **cố ý để nguyên** chỗ lệch — đó là vật liệu phần 1
