# Giai đoạn 2b — Kịch bản biên tập (Final script)

> Lời giảng cho **deck 29 slide** — `docs/workshops/07-chot-yeu-cau/index.html`.
> Số slide `[n]` phải **khớp deck**.
>
> **Trục của buổi — chốt 2026-12-12.** Mở bằng **phản biện của học viên**, rồi trả lời bằng
> **luồng tài liệu**, rồi mổ trên dự án thật, rồi cho lớp tự phân loại.
>
> **Sáu chương:**
> `01` câu hỏi mở màn · `02` ba tài liệu đầu dự án và cách chẻ ba ·
> `03` ví dụ trên `einvoice-sample` — cấu trúc `BR` / `UC` / `FR` và quan hệ giữa chúng ·
> `04` trả lời câu hỏi mở màn · `05` hai câu thực hành · `06` giao bài.
>
> **Đã bỏ khỏi bản này:** `AC` *(chuyển buổi 08)* · `TC` · ký số và cổng ký ·
> danh sách kiểm 10 điều · bốn điểm sai tài liệu · hộp rủi ro.
> *(Bản 44 slide và 26 slide còn ở scratchpad nếu cần lấy lại.)*
>
> **Mỏ neo:** Minipower **v1.0.0** · tài liệu thật trên `minipower-work/einvoice-sample`,
> module mẫu `invoice`, module bài tập `register`. Mọi mã và số dòng đều đối chiếu được.
>
> **18 sơ đồ · 1 khối trích dẫn (Anthropic, kèm bản dịch) · 0 hộp rủi ro**
>
> **Ngân sách:** Mở 6' · P1 8' · P2 28' · P3 38' · Chốt 10' · Thực hành 16' · Giao việc 6'
> = **112 phút** — còn ~8' đệm trong khung 2 tiếng.

---

### [1] Bìa

Chào mọi người. Hôm nay mình gọi tên **ba thứ** đã dùng suốt từ buổi 06 mà chưa ai định nghĩa rõ:
**quy tắc nghiệp vụ `BR`** · **kịch bản sử dụng `UC`** · **chức năng hệ thống `FR`**.


---

## Mở đầu — lộ trình và tổng kết *(≈6 phút · 3 slide)*

### [2] Lộ trình khoá học — chúng ta đang ở đâu?

*(Lưới 10 thẻ. Sáu thẻ xanh đã xong, thẻ buổi 07 sáng và nhấp nháy, buổi 08 viền vàng, 09–10 mờ.)*

Nhìn nhanh bản đồ một cái rồi vào việc.

Sáu buổi xanh phía sau các bạn đi hết rồi. Buổi 06 vừa xong — **từ tài liệu ra prototype**,
cả lớp đã dựng được màn hình bấm được từ bộ tài liệu có sẵn.

Hôm nay là **buổi 07 — chốt yêu cầu**. Buổi 06 các bạn *đọc* tài liệu người khác viết.
Hôm nay các bạn *viết* nó.

Thẻ vàng bên cạnh là buổi 08 — **thiết kế giải pháp**. Nó ăn thẳng sản phẩm của hôm nay làm đầu vào.
Nên buổi này làm ẩu thì buổi sau phải quay lại sửa.


### [3] Sáu buổi vừa rồi, **chúng ta đã có gì**

*(Sáu dòng xanh có dấu tích, mỗi dòng một buổi. Dưới là hai hộp: xanh — đã có trong tay,
vàng gạch đứt — còn thiếu.)*

Trước khi vào bài, điểm lại **sáu buổi đã đi qua** — không phải để ôn, mà để thấy
**hôm nay nối vào đâu**.

| Buổi | Đã có gì | Loại |
|---|---|---|
| 01 | Hiểu AI đổi cuộc chơi quản lý dự án thế nào | nhận thức |
| 02 | Đi hết 17 chặng vòng đời một dự án | nhận thức |
| 03 | Biết vì sao AI bịa, và cách cho đủ ngữ cảnh | kỹ năng |
| 04 | Soi ba tài liệu đầu dự án bằng chính Minipower | kỹ năng |
| 05 | Dựng nền — không gõ dòng code nào | công cụ |
| 06 | Đọc tài liệu có sẵn → **prototype bấm được** | **sản phẩm** |

*(Chỉ hộp xanh.)* **Thành quả cụ thể nhất là buổi 06.** Cả lớp có **một prototype bấm được**,
dựng từ tài liệu có sẵn, trong **vài tiếng** — cách cũ mất vài tuần. Đó là thứ mang đi khoe được.

*(Chỉ hộp vàng.)* **Nhưng có một chỗ trống.** Buổi 06 tài liệu đã nằm sẵn đó — các bạn **đọc**
rồi dựng. Chưa ai hỏi: **tài liệu đó ai viết, viết ra sao?** Và câu quan trọng hơn:
**nếu tới lượt mình viết thì bắt đầu từ đâu?**

Đúng chỗ trống đó là việc của hôm nay.

> Để ý cột bên phải: sáu buổi đi từ **nhận thức** → **kỹ năng** → **công cụ** → **sản phẩm**.
> Hôm nay quay lại một bậc — về **kỹ năng**, nhưng là kỹ năng để **tự tạo ra đầu vào**
> cho sản phẩm, thay vì nhận sẵn.

---

## Phần 1 — Câu hỏi mở màn *(≈8 phút · 2 slide)*

### [4] Câu hỏi mở màn

*(Slide mở chương — cùng style với slide 6: số **01** viền rỗng cỡ đại, dưới là câu hỏi. Không còn gì khác.)*

> **"Tôi làm prototype cứ thoải mái sáng tạo, tại sao phải làm nhiều tài liệu vậy?"**

*(Chờ. Ai từng nghĩ câu này thì giơ tay.)*

Tôi cũng từng nghĩ. Và hôm nay cả buổi là để trả lời đúng câu đó.

### [5] Bốn bộ công cụ — cùng một luật *(slide không có tiêu đề)*

*(Sơ đồ: bốn bộ công cụ, bốn hàng. Vạch đứt dọc chia "tài liệu" bên trái, "code" bên phải.)*

Câu hỏi vừa rồi **đúng** — và không phải chỉ mình các bạn hỏi. Cả ngành đang trả lời nó.

Nhìn bốn bộ công cụ, bốn nơi làm ra, cùng một năm:

| Bộ | Luồng |
|---|---|
| **GitHub Spec Kit** *(MIT, 9/2025)* | `constitution` → `specify` → `plan` → `tasks` → **`implement`** |
| **AWS Kiro** *(IDE, 7/2025)* | `requirements.md` *(EARS)* → `design.md` → `tasks.md` → **code** |
| **BMAD-METHOD** *(cộng đồng)* | Analysis *(PRD: FR · NFR)* → Planning *(story + tiêu chí)* → Solutioning *(architecture)* → **Implementation** |
| **Minipower** *(khoá này)* | `DOC-03 BRD` → `BR · UC · FR` → `ADR · kế hoạch` → **vibe code** |

*(Chỉ vào vạch đứt dọc.)*

Để ý: **ô cuối của cả bốn hàng đều là code.** Mọi thứ bên trái vạch là **tài liệu**.

Bốn bộ công cụ khác nhau, tên gọi khác nhau — **cùng một luật: đặc tả trước, code sau.**

Và Anthropic nói thẳng trong tài liệu hướng dẫn Claude Code:

> *"Ask Claude to make a plan before coding. **Explicitly tell it not to code until you've confirmed
> its plan looks good.**"*

*"Nói rõ với nó: chưa được viết code cho tới khi mình duyệt xong kế hoạch."*

> Nên câu trả lời cho slide trước không phải *"vì quy trình bắt thế"*.
> Mà là: **ai làm việc với AI nghiêm túc cũng đi đường này.**
> Hôm nay mình đi hết hàng cuối — hàng của Minipower.


---

## Phần 2 — Luồng tài liệu ra prototype *(≈28 phút · 6 slide)*

### [6] Mở chương — &ldquo;đặc tả trước&rdquo; là những tài liệu nào?

*(Slide mở chương: số **02** viền rỗng cỡ đại, dưới là một câu hỏi. Không có gì khác.)*

Vừa thấy bốn bộ công cụ đều bắt đầu bằng đặc tả. Nhưng *"đặc tả"* là một từ chung chung.

**Với Minipower nó là những tài liệu nào?**

**NÓI MIỆNG — slide chỉ có câu hỏi.** Sáu slide tới trả lời đúng câu đó: từ chỗ khách hàng
kể chuyện, đi qua những giấy tờ gì để ra được màn hình bấm được. Không có gì bí hiểm —
chỉ là **biết tờ nào đẻ ra tờ nào**.

---

### [7] Ba tài liệu mở đầu một dự án

*(Sơ đồ: `DOC-01` và `DOC-02` bên trái, mũi tên hội tụ vào `DOC-03 BRD` bên phải — hộp to nhất.)*

Hàng cuối ở slide trước bắt đầu bằng `DOC-03 BRD`. Nhưng trước BRD còn hai tài liệu nữa.
**Ba tài liệu này làm một lần cho cả dự án**, trước khi chạm vào module nào.

Mỗi cái trả lời **đúng một câu hỏi**:

| Tài liệu | Trả lời | Chứa gì | Quy mô |
|---|---|---|---|
| `DOC-01` **Tầm nhìn** | *"Vì sao làm dự án này?"* | `OBJ-01…05` mục tiêu · `C-01…04` ràng buộc · `A-01…04` giả định | 159 dòng · 11 mục |
| `DOC-02` **Stakeholder** | *"Ai liên quan? Ai quyết?"* | `STK-01…12` · ma trận ảnh hưởng · RACI · `Q-01…05` | 149 dòng · 9 mục |
| `DOC-03` **BRD** | *"Khách cần gì?"* | gom cả hai, rồi thêm phạm vi · `{MOD}-FR` · `NFR` | §2 → §12 |

*(Chỉ hai mũi tên hội tụ.)*

`DOC-01` đưa xuống **mục tiêu và ràng buộc**. `DOC-02` đưa xuống **tác nhân và người duyệt**.
BRD là **nơi hội tụ** — và mối nối này không phải tôi suy ra, nó ghi trong mục **Traceability**
ở cuối mỗi file.

*(Chỉ vào ba câu hỏi trong hộp BRD.)*

Slide không đếm số dòng, vì con số không giúp các bạn đọc. Thứ giúp là **ba câu hỏi
cầm theo khi mở BRD ra**:

- **Phạm vi tới đâu — cái gì dự án *không* làm?** Phần "out of scope" là chỗ hay bị bỏ qua nhất,
 và là chỗ cãi nhau nhiều nhất về sau.
- **Chức năng nào bắt buộc, cái nào để phase sau?** Không hỏi câu này thì làm hết 76 chức năng.
- **Chỗ nào khách chưa chốt — ai là người chốt?** BRD tử tế sẽ ghi thẳng ra, ở mục câu hỏi mở.

Ba câu đó trả lời được thì các bạn **đọc BRD xong**. Không trả lời được thì mới chỉ *lướt qua*.

> Và đây là điểm phải nhớ: trong ba cái, **chỉ BRD đi tiếp xuống chín module.**
> `DOC-01` và `DOC-02` dừng ở cấp dự án — chúng **đặt khung**, không chẻ nhỏ.

Giờ mở BRD ra xem nó có gì.

### [8] BRD gồm những gì?

*(Sơ đồ: 12 mục của BRD, mục đi tiếp xuống tô xanh, mục bối cảnh tô xám.)*

Trước khi đi xuống, mở BRD của dự án này ra xem nó có gì. **397 dòng, 12 mục.**

Không phải mục nào cũng đi tiếp xuống. Chia làm hai nhóm:

**Đi tiếp xuống cấp module** *(tô xanh)*

| Mục | Chứa gì | Thành gì |
|---|---|---|
| §2 Mục tiêu kinh doanh | `OBJ-01…05` | Vì sao làm dự án |
| §3 Stakeholder | `STK-01…12` | **Tác nhân** của `UC` |
| §4 Phạm vi sản phẩm | 9 module · in/out scope | Làm gì, không làm gì |
| **§5 Yêu cầu chức năng theo module** | **185 dòng** · `{MOD}-FR` · `BR-{MOD}` | **`DOC-04` · `05` · `06`** |
| §6 Yêu cầu phi chức năng | `NFR-01…08` | Ràng buộc chất lượng |
| §8 Module index | 9 dòng `MOD → folder` | **Cây `docs/03-modules/`** |

**Chỉ là bối cảnh** *(tô xám)* — §1 tóm tắt · §7 luồng nghiệp vụ *(sơ đồ)* · §9 giả định ·
§10 câu hỏi mở `Q-01…05` · §11 nguồn discovery · §12 phụ lục cây menu khảo sát.

*(Chỉ vào §5.)*

**NÓI MIỆNG — slide đã gỡ dòng này.** §5 chiếm 185 trên 397 dòng, **gần một nửa cả BRD**;
mười một mục còn lại chia nhau nửa kia.

Đó là chỗ đáng đọc nhất — và là chỗ cả buổi hôm nay xoay quanh.

> Để ý §10 **Câu hỏi mở** — `Q-01` đến `Q-05`, những thứ khảo sát xong vẫn chưa rõ.
> BRD **không giấu chỗ chưa biết**, nó ghi ra. Đó là cách làm đúng.

### [9] Từ tài liệu yêu cầu đến **màn hình**, phải đi qua ba thứ

*(Sơ đồ: `DOC-03 BRD` trên cùng → chẻ thành `BR` · `UC` · `FR` → chụm lại thành `PROTOTYPE`.)*

Vừa xem BRD có những gì. Giờ câu hỏi: **từ đó ra màn hình bằng cách nào?**

`DOC-03 §5` chẻ thành **ba thứ**, mỗi thứ trả lời một câu khác nhau:

| Tên đầy đủ | Trả lời câu gì | Ví dụ — quản lý hoá đơn |
|---|---|---|
| `BR` — **Quy tắc nghiệp vụ** | Nghiệp vụ **cấm / buộc** gì? | *Hoá đơn đã ký thì không được sửa nội dung* |
| `UC` — **Kịch bản sử dụng** | **Ai** làm gì, qua mấy bước? | *Kế toán lập hoá đơn mới: chọn khách → thêm hàng → ký* |
| `FR` — **Chức năng hệ thống** | **Máy** phải làm được gì? | *Thêm dòng hàng hoá: tên · số lượng · đơn giá · %VAT* |

Đọc ba ví dụ theo hàng dọc thì thấy ngay: cùng một module hoá đơn, nhưng **ba câu nói về
ba chuyện khác nhau**. Câu thứ nhất là *luật* — đúng kể cả khi chưa có phần mềm. Câu thứ hai là
*đường đi* — một việc trọn vẹn của người dùng. Câu thứ ba là *việc của máy* — một ô nhập,
một cái nút, một phép tính.


Và **thiếu mỗi cái hỏng một kiểu khác nhau** — không phải cùng một lỗi nặng nhẹ:

| Thiếu | Prototype thành | Kiểu hỏng |
|---|---|---|
| `BR` — **Quy tắc nghiệp vụ** | màn hình cho sửa cả **hoá đơn đã phát hành** | Đủ nút, nhưng **cư xử sai** |
| `UC` — **Kịch bản sử dụng** | đủ màn hình nhưng **không đi được từ đầu đến cuối** | Từng cái đẹp, nhưng **không nối được** |
| `FR` — **Chức năng hệ thống** | máy **tự bịa thêm màn hình không ai cần** | **Thừa**, chứ không thiếu |

Để ý hàng cuối: thiếu chức năng thì màn hình **không ít đi — nó nhiều lên**. Đó là kiểu hỏng khó nhận
ra nhất, vì nhìn vào thấy sản phẩm có vẻ đầy đủ hơn.

*(Chỉ vào hộp **PROTOTYPE** sáng rực dưới cùng — slide không in chữ giải thích, nói miệng.)*
**Cả ba cùng quyết định một màn hình — thiếu một cái là hỏng một kiểu.** Cuối buổi mình quay lại xem ba kiểu hỏng này
trong chính bài của các bạn.

> Buổi này **chỉ có ba mắt**. Câu *"thế nào là xong"* — và ca kiểm thử đo nó — là **việc của
> buổi 08**. Nếu lớp hỏi, trả lời đúng một câu rồi đi tiếp: *"tuần sau"*.

Ba mũi tên này là bản đồ. Nhưng bản đồ không tự vẽ ra — **phải đi hỏi mới có**.

---

---

### [10] **Bộ câu hỏi** mang đi khai thác — mỗi thứ ba câu

*(Sơ đồ: hai hộp bên trái · một hộp bên phải · mỗi hộp ba câu hỏi · đường gạch đứt vòng ngược lại. Không còn nhãn ① ②.)*

Biết ba thứ đó là gì rồi. Giờ câu thực tế: **ngồi trước mặt khách, hỏi gì để viết ra được chúng?**

Slide này là **bộ câu hỏi mang đi phỏng vấn**. Mỗi loại ba câu.

**Quy tắc nghiệp vụ — ba câu hỏi:**

1. *Trường hợp nào tuyệt đối không được làm?* — câu này lôi ra điều cấm.
2. *Nghị định, thông tư bắt buộc điều gì?* — câu này lôi ra điều buộc, và nó có nguồn tra được.
3. *Làm sai thì hệ thống phải xử lý ra sao?* — chặn, cảnh báo, hay cho qua rồi ghi log? Ba cách khác nhau.

**Kịch bản sử dụng — ba câu hỏi:**

1. *Ai là người làm việc này?* — không có tác nhân thì không có kịch bản.
2. *Làm qua mấy bước, bước nào trước sau?* — người dùng hay kể lộn xộn, BA phải xếp lại.
3. *Đang giữa chừng mà bỏ dở thì sao?* — câu này lôi ra luồng phụ, chỗ hay quên nhất.

**Chức năng hệ thống — ba câu hỏi:** *(hỏi chính mình, không hỏi khách)*

1. *Ở bước này máy phải làm giúp việc gì?*
2. *Cần ô nhập nào, nút nào, bảng mấy cột?*
3. *Quy tắc nào chi phối chức năng này?*

Để ý sự khác nhau: **hai loại đầu đi hỏi người khác, loại thứ ba hỏi chính mình** — và chỉ hỏi
được sau khi đã có hai loại kia.

*(Chỉ vào dòng đỏ trong hộp chức năng.)* **Mỗi chức năng phải đáp ứng được quy tắc và kịch bản
sinh ra nó.** Đó là lý do bảng `DOC-06` có hai cột trỏ ngược về kịch bản và quy tắc — hai cột đó
không phải để trang trí, chúng là **cam kết**: chức năng này làm đúng bước nào, và tuân thủ luật nào.
Viết một `FR` mà không điền được hai cột ấy thì hoặc chức năng thừa, hoặc còn thiếu một luật chưa ai hỏi.

Nên hai loại đầu **chạy song song được** — hai cuộc phỏng vấn khác nhau, hai người khác nhau.

### Ví dụ — một câu `FR` ghép nguyên từ hai nguồn

*(Chiếu hai khối trích dẫn.)*

Nói suông thì khó tin. Lấy một câu thật.

**① Hai cái viết được trước, độc lập nhau:**

```
INV-BR-01 Không sửa HĐ đã ký ← từ NĐ 123 — đúng dù chưa có phần mềm
INV-UC-003 Sửa hóa đơn chờ ký ← từ phỏng vấn kế toán
```

Hai người khác nhau viết được, hai ngày khác nhau cũng được. Không cái nào cần cái nào.

**② Rồi đến `FR` — `DOC-06` dòng 44:**

```
| INV-FR-07 | Hệ thống SHALL sửa HĐ Chờ ký; SHALL NOT sửa HĐ đã ký | Must | INV-UC-003 | INV-BR-01 |
```

*(Chỉ hai nửa câu.)*

Một câu, **hai nửa**:

- *"sửa HĐ Chờ ký"* — **tô xanh** — lấy nguyên từ `UC-003`
- *"SHALL NOT sửa HĐ đã ký"* — **tô vàng** — lấy nguyên từ `BR-01`

Và hai cột cuối dòng ghi đúng `INV-UC-003` · `INV-BR-01`.

**Chưa có hai cái kia thì không viết nổi câu này.** Không phải *"viết tạm rồi sửa sau"* —
là **không có gì để viết**.

*(Chỉ đường gạch đứt vòng ngược.)*

Nhưng đừng đọc sơ đồ này thành một đường thẳng. `FR` **trỏ ngược về `BR`** — vòng khép lại.


**NÓI MIỆNG — không có trên slide** *(đã gỡ để slide chỉ còn sơ đồ + ví dụ)*

Mở ba bảng trong dự án ra thì thấy mỗi bảng đều có **một cột không tự điền được**:
`DOC-04` có cột `FR / UC` · `DOC-05` có cột `FR` · `DOC-06` có **cả `UC` lẫn `BR`**.
Bỏ `UC` đi thì `DOC-04` hụt nửa cột, `DOC-06` hụt hẳn một cột.

> **Bắt đầu có thứ tự. Hoàn thành thì cùng lúc.**

Bằng chứng: `INV-BR-07` và `INV-BR-08` **sinh ra muộn**, lúc đã vẽ wireframe và đi vào chi tiết
màn hình. Tức `BR` **chưa hề xong** trước khi `UC` và `FR` được chi tiết hoá — nó còn mọc thêm.

Nên không có chuyện *"làm xong BR rồi mới sang UC"*. Chỉ có *"bắt đầu bằng BR và UC, rồi cả ba
lớn lên cùng nhau"*.

**Và đó là đường đi của phần còn lại:** `BRD → BR`, rồi `BR → UC`, rồi `UC → FR`.
Nhưng đi trên **module nào**? BRD có tới chín — nên chốt phạm vi trước đã.

---

## Phần 3 — Ví dụ trên dự án thật *(≈38 phút · 9 slide)*

### [11] Mở chương — ví dụ trên dự án thật

*(Slide mở chương: số **03** viền rỗng cỡ đại, dưới là câu hỏi
**"Dự án thật khai thác BR · UC · FR thế nào?"**)*

Tạm dừng phần phương pháp ở đây. Ba thứ là gì · nhìn trên màn hình ra sao · hỏi thế nào để viết —
xong cả ba.

**Giờ mở dự án thật ra xem.**

Phần còn lại của buổi không còn slide lý thuyết nào nữa. Chỉ có `einvoice-sample` —
đúng bộ tài liệu các bạn đã đọc ở buổi 06 — và mình đi từng chặng một trên đó:
quy tắc trước, rồi kịch bản, rồi chức năng.

---

### [12] **BRD** chia sản phẩm thành chín module — và chức năng của từng cái

*(Sơ đồ: chín thẻ module, mỗi thẻ có số chức năng. Bốn thẻ mờ = ngoài MVP.)*

Mở dự án ra, việc đầu tiên là **chốt làm trên module nào**. Vào `§5` — nửa dày nhất của BRD.

BRD §4.1 liệt kê **chín module**, §5 cho mỗi module một bảng chức năng:

| | Module | Làm gì | Chức năng |
|---|---|---|---|
| `AUTH` | Xác thực & truy cập | đăng nhập, đăng ký, quên MK | 6 |
| `REG` | Đăng ký phát hành | mẫu HĐ, tờ khai NĐ123 / NĐ70 | 3 |
| **`INV`** | **Hóa đơn đầu ra** | lập, ký, gửi CQT, email, chiết khấu | **20** |
| `ERR` | Xử lý sai sót | 04/SS, thay thế, điều chỉnh, hủy | 11 |
| `TXN` | Lịch sử truyền nhận | tờ khai, HĐ, bảng tổng hợp, QR | 5 |
| `RPT` | Báo cáo | THSD HĐ, chi tiết, PMKT, PL101 | 9 |
| `CAT` | Danh mục | KH, HH/DV, UOM, tiền tệ, email | 9 |
| `SYS` | Hệ thống | DN, user, quyền, chứng thư số | 9 |
| `SUP` | Hỗ trợ | chat, hướng dẫn, tải xuống, thông báo | 4 |

**Chín module, 76 chức năng.**

*(Chỉ vào `INV`.)* Module **hoá đơn đầu ra** là module nặng nhất — **20 chức năng**, hơn một phần tư
cả dự án. Đó cũng là module mình sẽ bám suốt buổi hôm nay.

*(Chỉ vào bốn thẻ mờ.)* Bốn module `ERR` · `TXN` · `RPT` · `SUP` để lại phase sau.
**MVP v1.0 chỉ nhận 31 trên 76 chức năng** — năm module còn sáng.

> Cắt gần 60% phạm vi để làm xong phần lõi trước. Đó là một **quyết định lớn**, và cuối buổi
> mình sẽ quay lại xem quyết định đó **được ghi ở đâu**.

**Cả lớp làm `INV` — Hoá đơn đầu ra.** Module lõi, 20 chức năng, nhiều luật nhất.
Phần còn lại của buổi mổ đúng module này, theo đúng thứ tự vừa chốt — **bắt đầu từ `BR`**.

---

### [13] Quy trình **đăng ký và phát hành hoá đơn**

*(Sơ đồ làn: bốn băng ngang `SYS` · `REG` · `INV` · `TXN`, các hộp bước nối nhau bậc thang
từ trên xuống. Nhánh đỏ gạch đứt là đường lỗi.)*

Vừa thấy chín module xếp cạnh nhau như chín cái hộp rời. Nhưng **người dùng không làm việc
theo module** — họ làm theo **việc**. Và một việc thường **xuyên qua nhiều module**.

Lấy đúng luồng BRD vẽ ở `§7.1` — *phát hành hoá đơn mới*. Đọc từ trên xuống:

| Bước | Module | Mã |
|---|---|---|
| Đăng ký chứng thư số | `SYS` | `SYS-FR-05` |
| Đăng ký phát hành — tờ khai NĐ 123 | `REG` | `REG-FR-02` |
| Lập hoá đơn mới | `INV` | `INV-UC-002` · `FR-02…06` |
| Ký gửi Cơ quan thuế | `INV` | `INV-UC-007` · `FR-11` |
| Ghi log truyền nhận | `TXN` | `TXN-FR-02` |

**Ba chỗ đáng dừng lại.**

**Một — hai bước đầu không thuộc module hoá đơn.** Chưa có chứng thư số thì `INV-BR-08` chặn
ngay ở bước ký. Chưa đăng ký phát hành với Cơ quan thuế thì hoá đơn lập ra **không hợp lệ**.
Người làm module `INV` mà không biết hai điều kiện này sẽ dựng một prototype **chạy được nhưng sai luật**.

**Hai — mũi tên vàng giữa hai hộp `INV`.** Lập xong bấm Lưu thì hoá đơn vào trạng thái
**Chờ ký** — đây chính là `INV-BR-06` các bạn vừa xem. Quy tắc không nằm trong hộp nào cả,
nó nằm **trên đường nối giữa hai bước**.

**Ba — nhánh đỏ gạch đứt.** Ký gửi có thể **lỗi**. Khi đó `INV-UC-010` lấy lại mã, rồi quay về
thử lại. Luồng thật **không bao giờ chỉ có đường thẳng** — và kịch bản nào quên nhánh lỗi thì
prototype sẽ không có màn hình cho tình huống đó.

> **Rút ra cho bài tập.** Trước khi viết `DOC-04` cho module của mình, vẽ thử luồng kiểu này.
> Nó cho biết module của các bạn **nhận gì từ ai** và **giao gì cho ai** — những chỗ đó
> hay sinh ra quy tắc mà đọc một mình `§5` không thấy.

---

### [14] Module hoá đơn có những quy tắc **(BR)** nào — và chúng từ đâu ra

*(Sơ đồ hai cột: trái 4 quy tắc BRD · phải 8 quy tắc `DOC-04`.)*

Bắt đầu từ mắt thứ nhất — **`BR`**. Nhìn cả bộ trước.
Module hoá đơn: **BRD có 4, `DOC-04` có 8.**

*(Chỉ vào dòng mô tả dưới mỗi mã — chỗ này mới là nội dung quy tắc.)*

Đừng đọc cột tên, đọc **dòng xám bên dưới**. Tên chỉ là nhãn; nội dung mới là thứ máy thi hành.
Ba cái đáng dừng lại:

- **`INV-BR-02` — sinh số khi lập, xóa tuần tự.** Số hoá đơn cấp **ngay lúc bấm Lưu**, và khi xóa
 thì **phải xóa từ số lớn nhất trước**. Ký hiệu `1C26TAH` có HĐ số 3, 4, 5 đang Chờ ký thì chỉ
 được xóa số 5. Đây là luật **chống thủng dải số** — mất số giữa dải là sai luật thuế.
 *(`DOC-04` §3, mục `INV-BR-02`)*
- **`INV-BR-03` — sinh số khi ký, xóa tự do.** Cùng một nghiệp vụ nhưng tham số hệ thống khác thì
 luật khác hẳn: HĐ Chờ ký **chưa có số**, nên xóa cái nào cũng được. Một dòng BRD *"hai hình thức
 sinh số"* tách ra **hai quy tắc trái ngược nhau** — đó là lý do phải tách.
- **`INV-BR-06` — trạng thái gửi CQT.** Lập xong bấm **Lưu** thì hoá đơn vào trạng thái
 **Chờ ký**, chưa gửi cơ quan thuế. Từ Chờ ký mới ký gửi, rồi ra **Thành công** hoặc **Có lỗi**.
 Nắm máy trạng thái này thì mới biết nút nào sáng ở trạng thái nào.
 *(`DOC-04` §3, mục `INV-BR-06` — có hẳn sơ đồ máy trạng thái)*

**Cả ba đều nằm trong tài liệu thật**, không phải tôi bịa ra cho dễ giảng. Mở
`docs/03-modules/invoice/DOC-04-business-rules.md` ra đối chiếu được từng dòng.


Đọc đường nối — mỗi màu một nghĩa:

- **Xám** — `BR-INV-01` → `INV-BR-01`, và `BR-INV-03` → `INV-BR-05`, `BR-INV-04` → `INV-BR-04`.
 Đều là **một đổi một**
- **Vàng, chẻ đôi** — `BR-INV-02` gộp hai luật trong một dòng *"(a) sinh số khi lập · (b) sinh số
 khi ký"*. `DOC-04` tách thành **`INV-BR-02`** và **`INV-BR-03`**
- **Xanh lá, gạch đứt** — ba quy tắc `INV-BR-06 · 07 · 08` do **BA bổ sung** khi viết `DOC-04`

Khối xanh lá bên trái ghi ba nguồn, **mỗi nguồn kèm một con số kiểm được** — đọc thẳng trên slide:

```
① BRD §5.3 đã có bảng "Trạng thái HĐ quan sát" — chỉ không đánh số
② BRD tả grid 5 cột → wireframe vẽ ra 12 cột, 4 cột phải tính
③ BRD nhắc NĐ 123 · TT 78/88/32 — nhưng chữ "CTS" 0 lần
```

Nguồn ③ đáng nhấn nhất: `INV-BR-08` *"ký gửi bắt buộc CTS"* là **ràng buộc pháp lý** — khách
**không thể** nói vì họ không rành nghị định. Đó là chỗ BA tạo giá trị lớn nhất, và cũng là chỗ
**không được đi hỏi khách**.

> **Bổ sung là việc của BA. Bổ sung mà không nối vào bảng truy vết mới là lỗi.**

> **Để ý hai đường xám bắt chéo nhau.** `BR-INV-03` xuống thành `INV-BR-05` chứ không phải
> `INV-BR-03`. Lý do: `BR-INV-02` **tách đôi** nên phần sau dịch số.
>
> Đây là **số học, không phải lỗi**. BRD và `DOC-04` là **hai dải mã độc lập**.
> Bài học: **lần theo nội dung, đừng lần theo số.**

*(Chỉ vào vạch đỏ ở `INV-BR-07` và `INV-BR-08`.)* Còn **đây** mới là lỗi: hai mã này **vắng mặt
trong bảng truy vết** — mình sẽ gặp lại chúng ở cuối buổi.

### [15] Một **quy tắc nghiệp vụ (BR)** gồm những phần nào?

*(Sơ đồ: dải tím gạch đứt trên cùng là dòng BRD gốc · băng vàng `INV-BR-01` ·
bốn thẻ · hộp vàng hành vi hệ thống · hộp đỏ báo lỗi và ngoại lệ.)*

Biết có tám quy tắc rồi. Giờ mở **một cái** ra xem bên trong nó có gì.

*(Chỉ dải tím trên cùng.)* Khởi điểm là **một dòng trong BRD**: *"HĐ đã ký không sửa trực tiếp"*.
Đọc thì hiểu. Nhưng đưa cho AI bảo *"làm đi"* thì nó **không biết chặn ở đâu, lúc nào, báo thế nào**.

`DOC-04` chẻ dòng đó ra **sáu phần**. Mẫu này lặp lại cho mọi quy tắc, module nào cũng vậy.

**Bốn thẻ trên — phần đầu, mỗi thẻ trả lời một câu.**

| Phần | Câu hỏi | Của `INV-BR-01` |
|---|---|---|
| **Mã &amp; tên** | Gọi nó là gì? | `INV-BR-01` — Không sửa hoá đơn đã ký |
| **Loại · ưu tiên** | Thuộc nhóm nào? | `Validation` · `Must` — nhóm quy tắc chặn, bắt buộc có |
| **Trỏ về đâu** | Dính tới cái gì? | `INV-FR-07` · `INV-UC-003` |
| **Phạm vi áp dụng** | Áp dụng lúc nào? | Hoá đơn ở trạng thái **Thành công** · **Có lỗi** |

Thẻ thứ ba là thẻ **giữ cả bộ tài liệu dính vào nhau**. Không có nó thì quy tắc nằm một mình,
không ai biết nó chạm vào chức năng nào. Thẻ thứ tư là chỗ hay sai nhất: viết luật mà
**quên nói áp dụng khi nào** thì máy sẽ chặn cả những trạng thái không đáng chặn.

**Hộp vàng — hành vi hệ thống.** Đây là chỗ quy tắc **chạm vào màn hình**: nút Sửa và row Sửa
chuyển sang mờ, API trả `403` kèm mã quy tắc. Và quan trọng nhất là khối dưới —
**điều kiện máy đọc được**:

```
IF   cqtStatus IN ('Thành công', 'Có lỗi')
AND  signed = true
THEN deny edit
```

Ba dòng này là thứ phân biệt **một quy tắc** với **một câu mô tả**. Có nó thì AI dựng
được đúng chỗ chặn; không có thì nó đoán.

**Hộp đỏ — báo lỗi và ngoại lệ.** Người dùng bị chặn thì **nhìn thấy gì**? Một câu cụ thể,
có mã quy tắc đứng đầu để tra ngược. Và **ngoại lệ trong MVP**: module Xử lý sai sót nằm
ngoài phạm vi, nên hiện tại chỉ chặn sửa, chưa có luồng thay thế.

> Để ý cách ghi ngoại lệ. Không giấu chỗ chưa làm — **ghi thẳng ra** là chưa làm, vì sao chưa.
> Người đọc sau sẽ không tưởng nhầm đó là lỗi.

**Chốt.** Một dòng trong BRD, chẻ ra sáu phần, thành **một nút bị làm mờ** có lý do,
có điều kiện, có thông báo. Viết đủ sáu phần thì máy thi hành được — thiếu thì chỉ là một câu mô tả.

### [16] Quy tắc **(BR)** dùng cho những kịch bản **(UC)** nào?

*(Ma trận 8 hàng × 5 cột. Hàng = quy tắc, cột = kịch bản, chấm tròn = có liên quan.
Cột `INV-UC-002` viền vàng, hàng `INV-BR-06` viền xanh, hàng `INV-BR-05` nền đỏ nhạt.)*

Vừa thấy **tám quy tắc**. Giờ câu tiếp theo — **mỗi quy tắc cắm vào chỗ nào trong lúc
người dùng làm việc?**

Không vẽ mũi tên nữa, vẽ **ma trận** — đúng hình dạng của bảng truy vết trong tài liệu thật.
Hàng là quy tắc, cột là kịch bản. Có chấm nghĩa là quy tắc đó **có hiệu lực trong kịch bản đó**.

*(Chỉ cột vàng.)* **Đọc theo cột.** `INV-UC-002` — lập hoá đơn mới — có **hai chấm**:
`INV-BR-04` tra mã số thuế và `INV-BR-07` tính tiền dòng hàng hoá. Một kịch bản
**chịu nhiều quy tắc cùng lúc**.

*(Chỉ hàng xanh.)* **Đọc theo hàng.** `INV-BR-06` — trạng thái gửi Cơ quan thuế — cũng **hai chấm**:
`INV-UC-001` tra cứu danh sách và `INV-UC-007` ký gửi. Một quy tắc **chi phối nhiều kịch bản**.

Hai chiều đọc đó là lý do **không thể làm một đổi một**. Ai cố ghép mỗi quy tắc đúng một kịch bản
thì hoặc bỏ sót, hoặc nhân bản quy tắc ra nhiều chỗ rồi sửa lệch nhau.

*(Chỉ hàng đỏ.)* `INV-BR-05` — hoá đơn chiết khấu âm — **không có chấm nào**. Đây không phải lỗi:
nghiệp vụ chiết khấu nằm **ngoài phạm vi MVP**, nên chưa ai viết kịch bản cho nó. Quy tắc vẫn
ghi lại để phase sau dùng.

> **Mẹo soi bài.** Hàng trống mà **không** có lý do phạm vi → quy tắc viết ra không ai thi hành.
> Cột trống → kịch bản chạy không luật nào kiểm soát. Cả hai đều đáng hỏi lại.

---

### [17] Một **kịch bản sử dụng (UC)** gồm những phần nào?

*(Sơ đồ: băng `INV-UC-002` trên cùng · bốn thẻ tím · hộp xanh tám bước · hộp đỏ gạch đứt bốn nhánh.)*

Nãy giờ nói *"kịch bản"* mà chưa mở một cái ra xem. Giờ mở `INV-UC-002` — lập hoá đơn mới.

**Mẫu này lặp lại cho mọi kịch bản**, module nào cũng vậy. Sáu phần:

**Bốn thẻ trên — phần đầu, mỗi thẻ trả lời một câu.**

| Phần | Câu hỏi | Của `INV-UC-002` |
|---|---|---|
| **Tác nhân** | Ai làm việc này? | `ACT-INV-01` — kế toán |
| **Kích hoạt** | Bắt đầu bằng gì? | Bấm Tạo mới trên danh sách |
| **Tiền điều kiện** | Phải có sẵn gì? | Quyền `invoice.create` · ít nhất một ký hiệu · danh mục hàng hoá sẵn sàng |
| **Hậu điều kiện** | Xong thì ra cái gì? | Hoá đơn mới ở trạng thái **Chờ ký** |

Hai thẻ giữa hay bị bỏ qua nhất. **Tiền điều kiện** chính là chỗ lộ ra phụ thuộc xuyên module —
nhớ slide luồng bốn module chứ? Ký hiệu đến từ `REG`, danh mục đến từ `CAT`.
**Hậu điều kiện** là chỗ nối sang kịch bản tiếp theo: ra `Chờ ký` thì mới ký gửi được.

**Hộp xanh — luồng chính, tám bước đúng thứ tự.** Đây là phần dài nhất, và là phần
prototype bám vào để nối màn hình. Để ý ba bước có gắn mã quy tắc bên phải:
bước 5 `INV-BR-04`, bước 6 `INV-BR-07`, bước 8 `INV-BR-06`.
**Quy tắc không nằm riêng một chỗ — nó cắm vào bước.** Đọc bước 5 là biết ngay phải tra mã số
thuế ở đó, không phải chỗ khác; đọc bước 8 là biết trạng thái `Chờ ký` sinh ra tại đúng lúc Lưu.

**Hộp đỏ — luồng thay thế.** Bốn nhánh: *Lưu & ký* đi thẳng sang kịch bản ký gửi ·
*Xem trước* không lưu gì · *nhập sai* báo lỗi tại chỗ · *đóng khi đang sửa dở* phải hỏi lại.

> **Đây là phần hay quên nhất, và cũng là phần tốn tiền nhất.** Luồng chính ai cũng nghĩ ra.
> Nhưng prototype thiếu nhánh thay thế thì người dùng bấm vài cái là **rơi vào ngõ cụt** —
> không có màn hình nào cho tình huống đó.

**Chốt.** Sáu phần — thiếu phần nào thì prototype hụt đúng chỗ đó.
Khi viết `DOC-05` cho module của mình, cứ điền đủ sáu ô này cho từng kịch bản.

---

### [18] Một kịch bản **(UC)** sử dụng những chức năng **(FR)** nào?

*(Sơ đồ: trái 8 bước của `INV-UC-002` · phải 5 chức năng `DOC-06`.)*

Mắt thứ ba: **UC → FR**. Vẫn giữ nguyên kịch bản vừa xem, giờ hỏi:
*tám bước đó đòi hệ thống phải làm được những gì?*

`DOC-05` ghi `INV-UC-002 → INV-FR-02–06`. **Năm chức năng.** Đối chiếu từng bước:

| Bước | → Chức năng |
|---|---|
| 2 + 3 | `INV-FR-02` — lập hoá đơn mới: ký hiệu · ngày · tiền tệ · HTTT |
| 4 | `INV-FR-03` — pre-fill bên bán từ `SYS-FR-01` |
| 5 | `INV-FR-04` — tra cứu người mua theo MST |
| 6 | `INV-FR-05` — grid HHDV; tính tiền, thuế, tổng tự động |
| 8 | `INV-FR-06` — lưu HĐ trạng thái **Chờ ký** |

Ba chuyện đáng chỉ tay:

**Một — không phải bước nào cũng đẻ ra chức năng.** Bước 2 và 3 gộp lại thành **một** `FR`.
Bước 1 *(chọn ký hiệu — tuỳ chọn)* và bước 7 *(kiểm tra tổng cộng)* **không có `FR` riêng** —
bước 7 đã nằm trong *"tính tổng tự động"* của `FR-05`.

**Hai — ba chức năng mang theo luật đã gặp.** Nhìn cột phải:
`FR-04` ← `BR-04` · `FR-05` ← `BR-07` · `FR-06` ← `BR-06`.
Đúng ba luật slide trước vừa cắm vào bước 5, 6 và vào trạng thái. **Vòng khép lại.**

**Ba — hai chức năng *không* có luật riêng** (`FR-02`, `FR-03`). Bình thường: không phải việc nào
nghiệp vụ cũng ràng buộc. Chỉ cần **không ngược lại** — có luật mà không `FR` nào thực thi thì mới lo.

> Năm chức năng này là **danh sách việc cho prototype**. Slide sau mổ một cái ra xem
> bên trong một chức năng có gì.

---

### [19] Một **chức năng (FR)** gồm những phần nào?

*(Sơ đồ: dải tím gạch đứt là ô BRD gốc · băng xanh `INV-FR-05` · bốn thẻ ·
hộp xanh câu phát biểu · hộp xanh lá danh sách ô nhập.)*

Khép bộ ba. Quy tắc mổ rồi, kịch bản mổ rồi — giờ mổ **một chức năng**.

*(Chỉ dải tím.)* Khởi điểm cũng chỉ là **một ô trong bảng BRD**:
*"Chi tiết HHDV — thêm dòng: tên, SL, đơn giá, %VAT, thành tiền"*.

**Bốn thẻ trên.**

| Phần | Câu hỏi | Của `INV-FR-05` |
|---|---|---|
| **Mã &amp; tên** | Gọi nó là gì? | `INV-FR-05` — Lưới hàng hoá dịch vụ |
| **Ưu tiên** | Bắt buộc không? | `Must` — không có thì không chạy được MVP |
| **Thuộc kịch bản nào** | Người dùng gặp lúc nào? | `INV-UC-002` — **bước 6** |
| **Chịu quy tắc nào** | Luật nào ràng buộc? | `INV-BR-07` — tính tiền dòng hàng hoá |

Hai thẻ cuối chính là **hai cột cuối** của bảng `DOC-06` mà slide 10 đã nhắc. Đây là chỗ
chức năng **trả nợ** cho kịch bản và quy tắc — điền được hai ô này nghĩa là nó có chỗ đứng thật.

**Hộp xanh — câu phát biểu.** Mỗi chức năng viết bằng **đúng một câu**, bắt đầu bằng
*"Hệ thống **phải**…"*. Nghe hình thức nhưng có lý do:

> **Một chức năng — đúng một câu "phải".** Gộp hai việc vào một câu thì **không đo được**
> là đã làm xong hay chưa. Buổi 08 viết tiêu chí nghiệm thu sẽ đập ngay vào chỗ này:
> một câu gộp thì không biết viết mấy ca kiểm thử.

*(Nếu lớp hỏi vì sao file ghi tiếng Anh.)* Trong `DOC-06` từ này viết là `SHALL` — chuẩn quốc tế
dùng nó để phân biệt **bắt buộc** với *"nên có"* và *"có thì tốt"*. Nghĩa đúng bằng chữ
**phải** của mình. Đọc tài liệu thấy `SHALL` thì cứ dịch thẳng thành *phải*.

**Hộp xanh lá — nằm ở đâu trên màn hình.** Đây là phần `DOC-06` làm mà `BRD` không làm:
từng **ô nhập có mã riêng**, có kiểu dữ liệu, có điều kiện hợp lệ.
`UI-INV-FRM-045` số lượng phải lớn hơn 0 · `UI-INV-FRM-051` tiền thuế tính tự động, chỉ đọc.

**Chốt.** Có mã ô nhập thì prototype dựng đúng ngay. Không có thì mỗi người vẽ một kiểu,
và lúc ghép lại mới phát hiện lệch.

---

### [20] **BR · UC · FR** trên giao diện màn hình

*(Sơ đồ ba cột, mỗi cột một mô phỏng màn hình.)*

Đi hết ba chặng rồi: tám quy tắc, một ma trận, một kịch bản tám bước, năm chức năng —
và vừa mổ xong cả ba thứ. Giờ **gộp cả ba lại trên một màn hình** — và đây chính là kỹ năng nghề:
**mở một màn hình bất kỳ ra, đọc ngược lại được ba lớp thông tin nằm dưới nó.**

**Cột trái — `BR` quy tắc nghiệp vụ, quyết định *màn hình cư xử ra sao*.**
Hai khung cùng một màn hình danh sách hoá đơn:

- Khung trên: dòng `HĐ-0001` badge vàng **Chờ ký** → nút **Sửa** sáng
- Khung dưới: dòng `HĐ-0002` badge xanh **Thành công** → nút **Sửa** mờ, có dấu ✕ đỏ

Cùng một màn hình, **hai cư xử khác nhau**. Thứ quyết định sự khác nhau đó là `INV-BR-01`.
Luật không vẽ thêm nút nào — **nó quyết định nút nào sáng, nút nào mờ**.

**Cột giữa — `UC` kịch bản sử dụng, quyết định *đường đi giữa các màn hình*.**
Ba màn hình nhỏ nối bằng mũi tên: *danh sách* → *lập hoá đơn* → *danh sách có dòng mới*.

Từng màn hình tách ra đều vô nghĩa. Nối lại mới thành **một việc người dùng làm được**.
Đó là `INV-UC-002`, tám bước. Không có `UC` thì ba màn hình này **rời nhau**.

**Cột phải — `FR` chức năng hệ thống, quyết định *trên màn hình có gì*.**
Một màn hình, ba vùng viền ba màu:

| Vùng | Là |
|---|---|
| Thanh nút trên cùng *(vàng)* | `INV-FR-02` — lập hoá đơn mới |
| Ô MST người mua + nút Tìm *(xanh lá)* | `INV-FR-04` — tra MST |
| Grid hàng hoá + dòng tổng cộng *(tím)* | `INV-FR-05` — tính tiền tự động |

**Mỗi vùng trên màn hình là một `FR`.** Đếm vùng là đếm được chức năng.

**NÓI MIỆNG — bảng này đã gỡ khỏi slide.** Cách soi từng cái trên prototype của mình:

| Mắt | Soi bằng cách |
|---|---|
| `BR` | Đổi trạng thái dòng, xem nút có đổi theo không |
| `UC` | Bấm từ đầu đến cuối, xem có gãy chỗ nào không |
| `FR` | Đếm vùng trên màn hình, đối chiếu danh sách FR |

> Ba lớp này quyết định thứ **nhìn thấy được** trên prototype. Câu *"thế nào là xong"* thì không
> nhìn thấy được — nên nó không ở đây, nó ở **buổi 08**.


---

Soi được ba lớp này trên màn hình là soi được bài của chính mình. Buổi 06 các bạn dựng prototype
bằng cảm giác; từ nay dựng xong thì **soi lại bằng ba lớp** — nút nào mờ, đi có thông không, đủ vùng chưa.

---

---


## Chốt buổi *(≈10 phút · 2 slide)*

### [21] Mở chương — chốt buổi

*(Slide mở chương: số **04** viền rỗng cỡ đại, dưới là câu hỏi
**"Vậy có được thoải mái sáng tạo không?"**)*

Hết phần ví dụ. Ba chặng `BRD → quy tắc → kịch bản → chức năng` các bạn đã đi hết trên
module hoá đơn thật.

**Giờ quay về chỗ mình xuất phát.**

Đầu buổi các bạn hỏi tại sao phải làm nhiều tài liệu đến thế. Xem xong bốn module nối nhau,
tám quy tắc, một ma trận — chắc có người đang nghĩ *"thế là hết cửa sáng tạo rồi"*.

**Nên hỏi thẳng: vậy có được thoải mái sáng tạo không?**

*(Chờ một nhịp rồi sang slide sau.)* Có. Nhưng **không phải ở mọi chỗ**.


### [22] Được — nhưng phải **đúng** và **đủ**

*(Sơ đồ: băng xanh trên cùng · ba cột THIẾU — TRONG PHẠM VI — THỪA · hai thẻ ĐÚNG và ĐỦ.)*

Câu trả lời nằm ngay trên đầu slide: **được sáng tạo — nhưng trong phạm vi yêu cầu.**

*(Chỉ cột giữa, màu xanh.)* **Phạm vi yêu cầu là một cái sân, không phải cái lồng.**
Trong sân đó tài liệu không đụng tới gì cả: bố cục chia mấy cột, màu gì, font gì, nút để trên
hay dưới, bảng hay thẻ, thông báo trượt ra từ đâu. Không có quy tắc nào, kịch bản nào,
chức năng nào nói về mấy thứ đó. Đây là **cách thể hiện** — các bạn toàn quyền.

*(Chỉ hai cột đỏ gạch đứt hai bên.)* **Ra khỏi sân thì hỏng theo hai hướng ngược nhau.**

**Bên trái — thiếu.** Bỏ sót một quy tắc thì màn hình không chặn gì cả. Bỏ sót một bước thì
luồng gãy giữa chừng. Bỏ sót một chức năng thì người dùng làm không xong việc.

**Bên phải — thừa.** Bịa thêm màn hình không ai yêu cầu — nhưng vẫn phải bảo trì nó.
Thêm nút ngoài danh sách chức năng — không có gì đỡ lưng cho cái nút đó. Tự nới quy tắc
cho tiện tay — **chạy được nhưng sai luật**, và kiểu hỏng này đắt nhất.

> Để ý: **thừa cũng là lỗi, ngang với thiếu.** Nhiều người chỉ sợ thiếu. Nhưng một prototype
> phình ra ngoài phạm vi thì buổi 08 lập kế hoạch sẽ phải xoá bớt — mất công hai lần.

*(Chỉ hai thẻ dưới cùng.)* Gói lại thành hai chữ để các bạn mang về:

- **ĐÚNG** — làm theo **quy tắc** và **kịch bản** đã chốt. Không tự nghĩ ra luật riêng,
  không đổi thứ tự bước.
- **ĐỦ** — đúng **danh sách chức năng**, không hơn không kém. Đếm vùng trên màn hình,
  đối chiếu đủ từng dòng.

**Chốt.** Sáng tạo nằm ở **cách thể hiện**, không nằm ở **phạm vi**.
Một prototype đẹp mà sai luật thì phải làm lại từ đầu; một prototype xấu mà đúng và đủ
thì chỉ cần sửa CSS.

---

## Thực hành *(≈16 phút · 5 slide)*

### [23] Mở chương — đến lượt các bạn

*(Slide mở chương: số **05** viền rỗng cỡ đại, dưới là câu hỏi **"Đến lượt các bạn — UC hay FR?"**)*

Nghe tôi nói một tiếng rồi. Giờ thử xem **nghe có vào không**.

Hai câu hỏi. Không có bẫy, nhưng cũng không có đáp án hiển nhiên — **cả hai đều là tình huống
thật tôi gặp đi gặp lại** khi duyệt tài liệu. Các bạn chọn, rồi nói lý do.

**Lý do mới là phần quan trọng.** Chọn đúng mà lý do sai thì lần sau gặp ca khác vẫn sai.

---

### [24] Thực hành 1 — Tạo hoá đơn **qua API** là UC hay FR?

*(Slide chỉ có câu hỏi cỡ đại và hai ô `UC` / `FR`. Không có gợi ý gì khác.)*

**Giơ tay chọn đi** — ai nghĩ `UC`, ai nghĩ `FR`. *(Thường lớp chia đôi.)*

Chọn xong thì **nói lý do**. Lý do mới là phần quan trọng: chọn đúng mà lý do sai thì
lần sau gặp ca khác vẫn sai.

*(Nghe vài lý do rồi mới sang slide đáp án.)*

---

### [25] Trả lời 1 — còn tuỳ, tuỳ **có tác nhân mới hay không**

*(Sơ đồ cây: câu hỏi → hộp vàng "Có TÁC NHÂN MỚI không?" → hai nhánh KHÔNG / CÓ.
Slide chỉ có cây quyết định và câu chốt.)*

**Đáp án: còn tuỳ — và chỗ "tuỳ" đó mới là bài học.**

Câu hỏi sai ở chỗ nó hỏi về **kênh truy cập**, còn `UC` thì không định nghĩa bằng kênh.
`UC` định nghĩa bằng **tác nhân + mục tiêu**. Nên cây quyết định chỉ có một nhánh rẽ:
**có tác nhân mới không?**

*(Chỉ nhánh trái.)* **KHÔNG — vẫn kế toán đó, chỉ là hệ thống gọi API thay vì bấm nút.**
Tác nhân không đổi, mục tiêu không đổi, tám bước không đổi.
→ **Không phải `UC` mới.** API chỉ là cách thực thi. Cần ghi lại thì ghi thành một `FR`
*("Hệ thống phải cung cấp API tạo hoá đơn…")* thuộc chính `INV-UC-002`.

*(Chỉ nhánh phải.)* **CÓ — một hệ thống ngoài gọi vào: ERP, phần mềm bán hàng, máy tính tiền.**
Giờ xuất hiện **tác nhân mới** — không phải người, mà là hệ thống. Nó có mục tiêu riêng,
có luồng lỗi riêng: token hết hạn, gọi trùng, mạng đứt.
→ **Đây là `UC` mới**, tác nhân loại `External`, kéo theo cả một chùm `FR` của nó.

**NÓI MIỆNG — slide không in phần này.** Giờ kiểm trên dự án mình.
Mở `DOC-05` phần Actor Catalog:
`ACT-INV-01` kế toán · `ACT-SYS-03` Cơ quan Thuế · `ACT-SYS-05` plugin ký số.
**Không có tác nhân "hệ thống ERP ngoài".** Nên trong MVP này, API **chưa** là `UC`.

> **Và BRD biết điều đó.** `NFR-06` ghi *"Tích hợp — API/Webservice ERP, POS, máy tính tiền"*
> ở phần phi chức năng, còn `Q-02` trong mục **câu hỏi mở** ghi thẳng:
> *"API public cho đối tác — cần tài liệu API riêng."*
> **Chưa chốt thì ghi là chưa chốt.** Đó là cách làm đúng, không phải thiếu sót.

**Mang về một câu:** đừng hỏi *"làm bằng cách nào"* — hỏi **"có tác nhân mới không"**.

### [26] Thực hành 2 — **Admin** ký và **User** ký: hai UC hay hai FR?

*(Slide chỉ có câu hỏi cỡ đại và hai ô "Hai UC" / "Hai FR".)*

Câu thứ hai. Lần này tôi cho hai lựa chọn — **hai `UC`** hay **hai `FR`**.

*(Cho lớp chọn. Thường đa số chọn "hai UC".)* Nói lý do xem nào.

*(Nghe vài lý do rồi sang slide sau.)*


### [27] Trả lời 2 — không phải hai, chỉ là **một kịch bản**

*(Sơ đồ: hai hộp vàng chụm vào một hộp xanh `INV-UC-007` · hai thẻ giải thích ·
dải đỏ cảnh báo nhân bản.)*

**Đáp án: cả hai đều sai.** Không phải hai `UC`, cũng không phải hai `FR` —
mà là **một `UC`** duy nhất: `INV-UC-007` Ký gửi Cơ quan thuế.

Áp lại đúng cây hỏi vừa dùng ở câu trước. **Mục tiêu** có khác không? Không —
cả hai đều muốn hoá đơn được ký và gửi lên Cơ quan Thuế. **Các bước** có khác không? Không —
vẫn chọn hoá đơn, vẫn gọi plugin ký số, vẫn chờ mã về.

Hai thứ giống nhau thì là **một kịch bản**. Vai người dùng không phải tiêu chí tách.

*(Chỉ thẻ xanh lá.)* **Vậy cái khác nhau nằm ở đâu? Ở ô tiền điều kiện.**
Mở bất kỳ kịch bản nào trong `DOC-05` ra xem:

```
INV-UC-001  Tiền điều kiện: Đăng nhập; quyền invoice.view
INV-UC-004  Tiền điều kiện: HĐ Chờ ký; quyền invoice.delete
```

**Phân quyền sống ở ô tiền điều kiện, không đẻ ra kịch bản mới.** Còn luật cấp quyền
— ai được cấp quyền nào — là một **`BR`** nằm ở module hệ thống.

*(Chỉ dải đỏ.)* **Nhân mỗi vai một kịch bản thì chuyện gì xảy ra?** Dự án có 5 vai,
15 kịch bản → **75 kịch bản** nội dung gần như giống hệt nhau. Sửa một bước phải sửa 5 chỗ,
và chắc chắn sẽ sót một chỗ.

*(Chỉ thẻ xanh dương.)* **Khi nào mới thật sự là hai?** Khi **các bước khác nhau**.
Admin ký **hàng loạt** nhiều hoá đơn một lúc; user ký **từng cái** trên màn chi tiết —
hai luồng khác nhau, hai màn hình khác nhau. Lúc đó đúng là hai.
Và dự án này **đã tách thật**: `INV-UC-009` ký hoá đơn hàng loạt, nằm riêng.

**Mang về một câu:** khác **vai** thì sửa tiền điều kiện; khác **bước** thì mới tách kịch bản.

---

## Giao việc *(≈6 phút · 2 slide)*

### [28] Mở chương — **Bài tập về nhà**

*(Slide mở chương: số **06** viền rỗng cỡ đại, dưới là ba chữ **"Bài tập về nhà"**.)*

Hết phần học. Còn đúng một việc: **giao bài**.

Buổi 06 các bạn **đọc** tài liệu người khác viết. Hôm nay xem người ta viết nó ra sao.
Về nhà thì **đến lượt các bạn viết**.

Và tôi nói trước phần hay bị xem nhẹ: **không chỉ nộp danh sách, phải nộp cả mối liên quan.**

---


### [29] Phân tích module **REG — Đăng ký phát hành**

*(Slide không có nhãn "Bài tập về nhà" — slide trước đã nói rồi.
**Bốn thẻ ngang bằng nhau**: ba thẻ tài liệu + thẻ tím prototype. Dưới là **hai ô nộp bài** ① ②.)*

Về nhà làm đúng cái vừa xem — **cả lớp cùng một module**: `REG` — Đăng ký phát hành.
Chung một module thì chấm chung được, và so bài của nhau cũng dễ.

**Ba bước, mỗi bước bám đúng một slide trong buổi hôm nay.** Không phải sáng tác —
**điền vào khuôn đã cho**.

**Bước 1 — `DOC-04`, quy tắc.** Mỗi `REG-BR` viết đủ **sáu phần** y như `INV-BR-01` ở **slide 15**:
mã và tên · loại và ưu tiên · trỏ về đâu · phạm vi áp dụng · hành vi hệ thống kèm
**điều kiện máy đọc được** · báo lỗi và ngoại lệ.
Phần thứ năm là phần tốn công nhất và cũng là phần phân biệt **một quy tắc** với
**một câu mô tả** — nhớ khối `IF / THEN` các bạn vừa xem.

**Bước 2 — `DOC-05`, kịch bản.** Mỗi `REG-UC` điền đủ **sáu phần** như `INV-UC-002` ở **slide 17**:
tác nhân · kích hoạt · tiền điều kiện · hậu điều kiện · luồng chính đánh số · luồng thay thế.
Hai chỗ hay sót: **tiền điều kiện** — đừng quên cả quyền, như bài thực hành 2 vừa rồi;
và **luồng thay thế** — nhánh lỗi, nhánh bỏ dở, chỗ tốn tiền nhất nếu quên.

**Bước 3 — `DOC-06`, chức năng.** Mỗi `REG-FR` kiểm đủ **sáu phần** như `INV-FR-05` ở **slide 19**:
mã và tên · ưu tiên · thuộc kịch bản nào, bước mấy · chịu quy tắc nào · **câu phát biểu
"Hệ thống phải…", đúng một câu** · nằm ở đâu trên màn hình.

> Nếu bí ở đâu thì **mở `docs/03-modules/invoice/` ra xem** — đó là bộ cả lớp vừa mổ suốt buổi,
> dùng làm mẫu đối chiếu được từng mục.

*(Chỉ hộp tím.)* **Bước 4 — dựng màn hình.** Ba bước trên ra tài liệu; bước này **ra sản phẩm**.
Đúng mạch buổi 06: có tài liệu rồi thì bảo AI dựng prototype. Nhưng lần này khác buổi 06 ở
một điểm quan trọng — **lần đó các bạn đọc tài liệu người khác viết, lần này dựng từ tài liệu
chính mình viết**. Tài liệu mỏng chỗ nào, màn hình sẽ hụt đúng chỗ đó. Đây là lúc các bạn
tự kiểm bài mình, không cần ai chấm.

Module `REG` có ba kịch bản, nên **ít nhất ba màn hình**:
`REG-UC-001` quản lý mẫu hoá đơn · `REG-UC-002` tờ khai đăng ký NĐ 123 ·
`REG-UC-003` tờ khai đăng ký NĐ 70.

Và nhớ luật ở slide 20: **mỗi chức năng phải nhìn thấy được trên màn**. Dựng xong thì soi ngược —
đếm vùng trên màn hình, đối chiếu đủ từng `REG-FR` chưa. Thiếu vùng nào thì hoặc quên dựng,
hoặc chức năng đó thừa ngay từ đầu.

**Nộp cái gì — hai phần.**

**① Tài liệu.** Không nộp cảm nhận, nộp **danh sách**:

- Danh sách `BR` của module `REG` — đủ sáu phần mỗi cái.
- Danh sách `UC` — đủ sáu phần mỗi cái.
- Danh sách `FR` — đủ sáu phần mỗi cái.
- Và phần quan trọng nhất: **mối liên quan giữa chúng.**
  Quy tắc nào dùng cho kịch bản nào *(vẽ ma trận như **slide 16**)* ·
  kịch bản nào dùng chức năng nào *(như **slide 18**)* · mỗi chức năng chịu quy tắc nào.

Ba danh sách rời thì ai cũng làm được. **Phần nối chúng lại mới là phần tính điểm** —
vì đó đúng là chỗ buổi hôm nay dạy, và cũng là chỗ tài liệu hay hỏng nhất.

**② Ảnh chụp màn hình prototype.** Mỗi màn một ảnh, **đặt tên theo mã kịch bản**:
`REG-UC-001.png` · `REG-UC-002.png` · `REG-UC-003.png`. Đặt tên như vậy để lúc chữa bài
mở ảnh ra là đối chiếu thẳng được với kịch bản — không phải đoán ảnh nào ứng với cái gì.

*(Chỉ nút xanh.)* **Đề bài đầy đủ nằm ở trang bài tập** — bấm nút trên slide, hoặc vào
trang chủ khoá học, thẻ buổi 07, nút **📝 Bài tập về nhà**. Trong đó có đủ bốn bước,
checklist nộp bài và ô ghi chú **tự lưu trên máy các bạn**.

**Dặn.** Buổi 08 lấy chính kết quả này làm đầu vào — từ đó viết **tiêu chí nghiệm thu** `AC`,
**ca kiểm thử** `TC` và **kế hoạch thực thi** `Plan`.

Ba thứ đó **sinh thẳng ra từ bài hôm nay**: `AC` đo từng `FR` — nên `FR` gộp hai việc thì
không viết nổi `AC`; `TC` đi theo từng bước `UC` và từng nhánh thay thế — nên thiếu nhánh lỗi
thì thiếu luôn ca kiểm thử; `Plan` chia việc theo `UC` — nên `UC` mơ hồ thì ước lượng sai.

Làm cẩu thả hôm nay thì buổi 08 phải quay về sửa, mất gấp đôi thời gian.

# GHI CHÚ CHO ANH HOÀNG

1. **Deck 29 slide · 18 sơ đồ.** Mọi mã (`INV-BR-01`, `INV-UC-002`, `REG-FR-02`…) và mọi con số
 đều lấy từ `minipower-work/einvoice-sample` — lớp mở file ra đối chiếu được, không phải tin lời giảng.

2. **Sáu chương, mỗi chương một slide số lớn.** `01` câu hỏi · `02` phương pháp · `03` ví dụ thật ·
 `04` chốt · `05` thực hành · `06` giao bài. Thấy con số là lớp biết đang sang nhịp mới.

3. **Slide [3] là phản biện thật của học viên — đừng trả lời ngay.** Để nó treo suốt buổi,
 tới slide [20]–[21] mới trả lời. Chương `04` dùng lại đúng cụm *"thoải mái sáng tạo"* để khép vòng.

4. **Mạch Phần 3 cố ý đối xứng:** mổ `BR` [14] → nối `BR→UC` [15] → mổ `UC` [16] →
 nối `UC→FR` [17] → mổ `FR` [18] → gộp cả ba lên một màn hình [19].
 Ba slide mổ dùng **chung một khuôn** (4 thẻ trên, 2 hộp dưới) — nói rõ điều đó ở slide [14]
 thì hai slide sau lớp đọc rất nhanh.

5. **Hai câu thực hành [23] và [25] đều là ca thật.** Cho lớp chọn và **nói lý do trước**,
 nghe vài lý do rồi mới sang slide đáp án. Chọn đúng mà lý do sai thì lần sau vẫn sai.
 Câu 2 là bẫy có chủ đích — cả hai phương án trên slide đều sai.

6. **Nếu lớp hỏi về `AC` / *"thế nào là xong"***: trả lời đúng một câu — *"tuần sau"* — rồi đi tiếp.
 Buổi 08 mới làm `AC` · `TC` · `Plan`.

7. **Bài tập dùng module `register`, không phải `invoice`.** `invoice` là mẫu cả buổi đã mổ;
 `register` hiện mỏng thật (`DOC-04` chỉ 15 dòng, `DOC-05` 80 dòng) nên có chỗ cho học viên làm.
 Nhắc lớp mở `docs/03-modules/invoice/` ra làm mẫu đối chiếu.

8. **Kiểm lại số dòng và mã** nếu `einvoice-sample` được sửa — các chỗ chiếu cụ thể:
 `DOC-04 invoice §2 · §3` · `DOC-05 invoice §1 · §3` · `DOC-06 invoice §2 · §6.2.4` ·
 `DOC-03 BRD §5.2 · §5.3 · §7.1 · §10 Q-02` · `DOC-03 §5.8 SYS-FR-05` · `DOC-03 §5.5 TXN-FR-02`.

9. **Còn thiếu:** trang `homework.html` cho buổi 07 *(sáu buổi trước đều có)*.
