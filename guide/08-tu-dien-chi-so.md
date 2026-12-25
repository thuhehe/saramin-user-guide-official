# Từ điển chỉ số (Metrics dictionary)

Tra cứu nhanh mọi con số trên Admin: nghĩa là gì, hiện ở đâu, tính thế nào, phải khớp với số nào.

- Tìm theo **tên trên màn hình** (tiếng Anh), **tên tiếng Việt** hoặc **từ khoá** ghi dưới mỗi mục.
- Các trang hướng dẫn chỉ mô tả ngắn và link về đây; định nghĩa chỉ viết **một lần** ở trang này.
- Kiểm tra trên production ngày **25/12/2026**. Mục có nhãn **[Đang xác minh]** là logic đang chờ dev xác nhận hoặc sửa; không dùng làm căn cứ đối chiếu cho tới khi bỏ nhãn.

**Mỗi mục gồm:**
- Hiện ở đâu.
- Định nghĩa.
- Cách tính: đếm gì, lọc theo ngày nào, loại trừ gì, so kỳ trước thế nào.
- Phải khớp với: số nào phải bằng số này, và các chênh lệch là đúng.

---

## 0. Quy tắc chung (áp dụng cho mọi con số)

### Mốc ngày và múi giờ
Mọi ngày đều tính theo **giờ Việt Nam (UTC+7)**. Mỗi con số lọc theo một mốc ngày riêng, ghi rõ ở từng mục:
- ngày tạo / tải CV;
- ngày nộp đơn;
- ngày duyệt;
- ngày đăng tin;
- ngày xuất hoá đơn.

Hai con số dùng mốc ngày khác nhau thì không so trực tiếp được.

### Kỳ trước (Previous period) và Change
- **Kỳ trước:** khoảng thời gian liền trước, **cùng độ dài** với kỳ đang chọn. Ví dụ 01/12–25/12 so với 01/11–25/11.
- **Change** = (Kỳ này − Kỳ trước) / Kỳ trước.
- Kỳ trước hiện "—" hoặc "data incomplete" khi dữ liệu kỳ đó chưa đủ. Nếu thiếu dù chỉ vài ngày đầu, cả kỳ trước được ẩn, không so một phần.
  - Ví dụ: chart Postings bắt đầu ghi từ 04/11/2026, nên kỳ 01/11–25/11 bị ẩn dù có dữ liệu từ 04/11.
  - Từ tháng 01/2027, so với tháng 12/2026 sẽ đủ dữ liệu.
  - Đã xác nhận (SRM-2323).

### Same period last year (cùng kỳ năm trước)
Cùng ngày, cùng tháng của năm trước. Ví dụ 01/12/2026–25/12/2026 so với 01/12/2025–25/12/2025.

### As of
Thời điểm con số được đọc. Hai màn hình xem cách nhau vài phút có thể lệch vài đơn / CV do dữ liệu mới vào. Đây không phải lỗi.

### CV đã xoá
- Dashboard và card **New CVs** **vẫn tính** CV đã bị xoá sau đó.
- Danh sách All Jobseeker CVs **ẩn** CV đã xoá. Vì vậy **card = số dòng danh sách + CV đã xoá**.
- Ngoại lệ: CV đã xoá nhưng còn đơn đang chờ duyệt thì vẫn hiện trong danh sách, kèm nhãn "Deleted".

### Dữ liệu từ hệ thống cũ (From old system / migrated)
- CV và đơn chuyển từ hệ thống cũ được đánh dấu **From old system = Yes**.
- CV cũ tính theo **ngày tạo gốc**.
- Đơn cũ **không tự gửi** cho NTD khi CV được duyệt (quy tắc lúc go-live).

### Trạng thái CV (CV status)

| Trạng thái | Nghĩa | Ai xử lý |
|---|---|---|
| **Qualified** | CV đạt, dùng được để gửi NTD và hiện trong Talent pool. | — |
| **Waiting for scan** | Chờ hệ thống đọc CV. CV cũ chỉ được đọc lại khi ứng viên đăng nhập và sửa CV, hoặc dùng CV để ứng tuyển. | Hệ thống (Admin vẫn duyệt thẳng được) |
| **Not enough information** | Đọc được nhưng thiếu thông tin (vd. thiếu học vấn). | Admin |
| **Can't read** | Hệ thống không đọc được file. | Admin |
| **Rejected** | Admin từ chối. | — |

CV chưa từng được scan tính là Qualified trên dashboard.

### Nhãn IT / Non-IT
- **Job IT:** job thuộc nhóm **IT Development & Data** trong Master data › Job taxonomy. Lấy nhãn của job tại lúc ứng viên nộp; nếu không có thì lấy nhãn hiện tại. Còn lại là Job Non-IT.
- **CV IT:** CV được gắn nhãn IT theo quy tắc SRM-2291.
  - Trên dashboard: tính theo **phiên bản đầu tiên** của CV.
  - Trên danh sách All Jobseeker CVs / Talent pool: tính theo **phiên bản mới nhất**.
- CV và đơn mới được gắn nhãn ngay khi vào hệ thống; dữ liệu cũ đang được gắn dần. Trong lúc đó, dòng cũ có thể để trống nhãn và số IT / Non-IT trên dashboard sẽ thay đổi dần.

---

## 1. Dashboard › Sales planning

### Applications per day
**Từ khoá:** đơn ứng tuyển theo ngày, số đơn, applications
- **Hiện ở:**
  - Sales planning (chart đầu tiên);
  - Service › Main KPI (cùng tên, cùng số).
- **Định nghĩa:** số đơn ứng tuyển nộp mỗi ngày.
- **Cách tính:**
  - Đếm mọi đơn theo **ngày nộp (giờ VN)**, gồm cả đơn đã rút và đơn đã bị gỡ.
  - Ô All / Job IT / Job Non-IT để lọc theo nhãn job.
  - This period = tổng các ngày trong kỳ.
- **Phải khớp với:**
  - Applications › Total applications (cùng kỳ);
  - Service › CV › CV delivery › Applications (Sent + Not sent + Recalled);
  - tổng Job IT + Job Non-IT.

### New CVs per day
**Từ khoá:** CV mới theo ngày, số CV mới, new CVs
- **Hiện ở:**
  - Sales planning;
  - Service › Main KPI;
  - card New CVs trên All Jobseeker CVs.
- **Định nghĩa:** số CV mới mỗi ngày (CV tải lên + Saramin CV).
- **Cách tính:**
  - Theo **ngày tải lên / ngày tạo (giờ VN)**; CV cũ theo ngày tạo gốc.
  - Một file tải lên được chuyển thành Saramin CV chỉ tính 1 lần.
  - Có tính CV đã xoá (xem Quy tắc chung). **[Đang xác minh]** ghi chú dưới chart đang ghi "Deleted… CVs are left out", ngược với quy tắc đã thống nhất.
- **Phải khớp với:**
  - card New CVs (All Jobseeker CVs);
  - Service › CV › CV status (tổng);
  - Service › CV › CV source (Saramin CV + Uploaded CV);
  - Service › CV › CVs used to apply › New CVs;
  - tổng IT + Non-IT.
- **Chênh lệch đúng:** cao hơn số dòng danh sách All Jobseeker CVs đúng bằng số CV đã xoá.

### Applications — Job IT / Job Non-IT
**Từ khoá:** đơn IT, đơn Non-IT, Job IT
- **Hiện ở:** Sales planning; Service › Main KPI.
- **Định nghĩa:** đơn ứng tuyển chia theo nhãn IT của job (xem Quy tắc chung).
- **Phải khớp với:**
  - Job IT + Job Non-IT = Applications per day (cùng kỳ);
  - cột Job IT / Job Non-IT trên trang Applications.

### New CVs — IT / Non-IT
**Từ khoá:** CV IT, CV Non-IT
- **Hiện ở:**
  - Sales planning;
  - Service › Main KPI;
  - dòng phụ của card New CVs (All Jobseeker CVs).
- **Định nghĩa:** CV mới chia theo nhãn IT của CV (phiên bản đầu tiên).
- **Phải khớp với:** IT + Non-IT = New CVs per day.

### Live postings
**Từ khoá:** tin đang mở, tin đang đăng, live jobs
- **Hiện ở:** Sales planning.
- **Định nghĩa:** số tin đang nhận hồ sơ **vào cuối mỗi ngày**.
- **Cách tính:**
  - Live = Live paid + Live free + Untiered (tin chưa xác định gói).
  - Số trên card là số **cuối ngày cuối cùng đã kết thúc** của kỳ (vd. xem đến 25/12 thì là cuối ngày 24/12). Ngày hôm nay chưa kết thúc nên chưa có số. Đã xác nhận (SRM-2323).
  - Vì vậy không so card này với trang Jobs ở thời điểm hiện tại: trang Jobs là số ngay lúc xem, card là số cuối ngày hôm trước.
  - Dữ liệu bắt đầu ghi từ 04/11/2026.
- **Phải khớp với:** trang Jobs › số job Open tại cùng thời điểm. **[Đang xác minh]** cách định nghĩa "đang mở" giữa 2 trang (job ẩn, job chưa tới ngày đăng).

### Applications per paid posting
**Từ khoá:** đơn trên mỗi tin trả phí, hiệu quả tin trả phí
- **Hiện ở:** Sales planning.
- **Định nghĩa:** số đơn trong ngày ÷ số tin trả phí đang mở trong ngày.
- **Cách tính:**
  - Số trên card là **trung bình các ngày** trong kỳ.
  - Ngày không có tin trả phí nào thì để trống.

### Live free / New free (Free postings)
**Từ khoá:** tin miễn phí, tin free
- **Hiện ở:** Sales planning.
- **Định nghĩa:**
  - **Live free:** tin miễn phí đang mở cuối ngày.
  - **New free:** tin bắt đầu lượt đăng miễn phí đầu tiên trong ngày.
- **Cách tính:** số trên card là Live free của ngày cuối kỳ.
- **Lưu ý tháng 12/2026 (SRM-2323, đã xác nhận):**
  - Tin từ hệ thống cũ được chuyển sang theo từng đợt tới **18/12/2026**. Vì vậy Live free từ 01/12 tới 17/12 **thấp hơn thực tế**, rồi nhảy lên khi có đợt chuyển mới. Ví dụ 08/12 hiện 808; tính lại thì khoảng 2,540.
  - Từ 21/12, New free giảm mạnh (từ 150–310 xuống 5–37 tin mỗi ngày). Lý do: đợt chuyển cuối là 18/12, nên sau đó chỉ còn tin tạo trên hệ thống mới. Đây không phải lỗi.
- **Đã chốt:**
  - không tính lại số cũ;
  - thêm ghi chú cố định dưới chart Free postings, chỉ hiện cho tháng 12/2026: *"Postings from the old system were imported in batches until 18/12/2026, so Live free from 01/12 to 17/12/2026 is lower than the real number."*

### Live paid / New paid (Paid postings)
**Từ khoá:** tin trả phí, tin paid
- **Hiện ở:** Sales planning.
- **Định nghĩa:**
  - **Live paid:** tin trả phí đang mở cuối ngày.
  - **New paid:** tin bắt đầu lượt đăng trả phí đầu tiên trong ngày.
- **Cách tính:** số trên card là Live paid của ngày cuối kỳ.
- **Lưu ý tháng 12/2026 (SRM-2323, đã xác nhận):**
  - Live paid giảm từ 1,406 (01/12) xuống 92 (09/12).
  - Lý do: **1,326 tin trả phí từ hệ thống cũ hết hạn cùng lúc** trong 06–10/12/2026, trong đó 1,289 tin Top Job Unlimited. Không phải doanh số giảm.
  - Kéo theo *Applications per paid posting* đầu tháng rất thấp (0.06–0.4) rồi tăng lại 2–4.7.
- **Đã chốt:**
  - không tính lại số cũ;
  - thêm ghi chú cố định dưới chart Paid postings, chỉ hiện cho tháng 12/2026: *"1,326 paid postings from the old system expired together on 06–10/12/2026, so Live paid drops on those days. This is not a drop in sales."*

### Invoiced revenue (excl. VAT) — Revenue by job category
**Từ khoá:** doanh thu, doanh thu theo ngành, revenue
- **Hiện ở:**
  - Sales planning › Revenue by job category;
  - cùng số ở KPI achievement (Sales) và Business results (Ranking).
- **Định nghĩa:** doanh thu xuất hoá đơn trong kỳ, chưa VAT, sau chiết khấu, chia theo danh mục ngành nghề.
- **Cách tính:**
  - Theo **ngày xuất hoá đơn**.
  - Mỗi hoá đơn được **chia đều** cho các job post trong đơn hàng và danh mục của các job đó (nhãn "Estimated").
  - Hoá đơn 0 ₫ không tính.
- **Phải khớp với:** tổng hoá đơn ISSUED trong kỳ trên trang Invoices. **[Đang xác minh]** tháng 12/2026 dashboard thấp hơn trang Invoices 70,200,000 ₫, có thể do hoá đơn không gắn job post nào bị rơi khỏi tổng.

### Unattributed
**Từ khoá:** doanh thu chưa gán danh mục
- **Hiện ở:** Sales planning › Revenue by job category (dòng cuối).
- **Định nghĩa:** phần doanh thu không chia được vào danh mục nào.

### Same period last year / Growth / New (doanh thu)
**Từ khoá:** cùng kỳ năm trước, tăng trưởng doanh thu
- **Hiện ở:** Sales planning › Revenue by job category.
- **Định nghĩa:**
  - **Same period last year:** doanh thu cùng kỳ năm trước.
  - **↑ / ↓ %:** tăng / giảm của từng danh mục so với cùng kỳ năm trước.
  - **New:** năm trước danh mục đó không có doanh thu.

### Job posts to date
**Từ khoá:** số tin của danh mục
- **Hiện ở:** Sales planning › Revenue by job category.
- **Định nghĩa:** tổng số tin của danh mục tính tới hiện tại (không theo kỳ lọc).

---

## 2. Dashboard › Service

### Accounts / Account status (Active, Unverified, Deactivated, Withdrawn, Deleted)
**Từ khoá:** tài khoản ứng viên, trạng thái tài khoản
- **Hiện ở:** Service › Users › Account status.
- **Định nghĩa:** tài khoản người tìm việc **tạo trong kỳ**, chia theo trạng thái **hiện tại**.
  - **Active:** đang hoạt động.
  - **Unverified:** chưa xác thực.
  - **Deactivated:** HQ khoá.
  - **Withdrawn:** ứng viên tự tắt, bật lại được.
  - **Deleted:** đã xoá, khôi phục được trong 72 giờ, sau đó chỉ giữ bản ghi ẩn danh (vẫn đếm).
- **Phải khớp với:** tổng = New accounts (cùng kỳ) = Jobseeker users › New this month (khi chọn tháng này).
- **Lưu ý:** trang Jobseeker users dùng nhãn **"Inactive"** (tooltip: *not activated yet*) cho cùng nhóm này. "Inactive" nghĩa là **chưa kích hoạt**, không phải "lâu không hoạt động". Xem mục 8.

### New accounts
**Từ khoá:** tài khoản mới, đăng ký mới, sign-ups
- **Hiện ở:** Service › Users.
- **Định nghĩa:** số tài khoản người tìm việc tạo mới theo ngày / tuần / tháng, so với kỳ trước.

### Sign-up method
**Từ khoá:** cách đăng ký, Google, Facebook
- **Hiện ở:** Service › Users.
- **Định nghĩa:** tài khoản mới chia theo cách đăng ký: Email, Google, Facebook, LinkedIn, Apple. Tài khoản cũ được suy ra từ cách đăng nhập.

### Segments
**Từ khoá:** giới tính, phân nhóm ứng viên
- **Hiện ở:** Service › Users.
- **Định nghĩa:** tài khoản mới chia theo tiêu chí chọn (vd. Gender), so sánh Active với All accounts.

### CV status · Qualified rate · Silent leak
**Từ khoá:** trạng thái CV, tỷ lệ đạt, CV thiếu thông tin
- **Hiện ở:** Service › CV › CV status.
- **Định nghĩa:** CV **tạo trong kỳ**, chia theo trạng thái **hiện tại**.
  - **Qualified rate** = Qualified / tổng.
  - **Silent leak** = (Not enough information + Can't read) / tổng.
- **Phải khớp với:**
  - tổng = New CVs per day (cùng kỳ);
  - từng trạng thái = số CV cùng trạng thái trên All Jobseeker CVs (cùng kỳ tạo CV, cộng CV đã xoá).

### CV delivery · Effective applications (Sent / Not sent / Recalled)
**Từ khoá:** đơn đã gửi NTD, đơn chưa gửi, thu hồi
- **Hiện ở:** Service › CV.
- **Định nghĩa:** đơn **nộp trong kỳ**, chia theo việc CV có tới được NTD hay không.
  - **Effective applications (sent)** = Sent.
  - **Not sent:** gồm đơn có CV đang chờ duyệt và đơn bị HQ từ chối ở hệ thống cũ.
- **Phải khớp với:** Sent + Not sent + Recalled = Applications per day = Applications › Total applications (cùng kỳ).

### CV source (Saramin CV / Uploaded CV / % Uploaded)
**Từ khoá:** nguồn CV, CV tải lên, CV tạo trên site
- **Hiện ở:** Service › CV.
- **Định nghĩa:** CV mới chia theo cách tạo: tạo trên site (Saramin CV) hoặc tải file lên (Uploaded CV).
- **Phải khớp với:**
  - Saramin CV + Uploaded CV = New CVs per day;
  - dòng phụ card New CVs (Saramin CV · Upload).

### CVs used to apply (Used to apply / Never used / Applications from these CVs)
**Từ khoá:** CV đã dùng ứng tuyển, CV chưa dùng
- **Hiện ở:** Service › CV.
- **Định nghĩa:** trong số CV **tạo trong kỳ**, bao nhiêu CV đã được dùng ứng tuyển ít nhất 1 lần.
- **Cách tính:** mỗi CV đếm 1 lần; đơn tính đến hôm nay (kể cả đơn nộp sau kỳ). Chia theo loại CV.
- **Phải khớp với:** Used to apply + Never used = New CVs.

### Application funnel (Applied → Sent → Viewed → In Process → Final Acceptance, Failed)
**Từ khoá:** phễu ứng tuyển, funnel
- **Hiện ở:** Service › Application.
- **Định nghĩa:** đơn **nộp trong kỳ** theo từng bước. Hai chế độ:
  - **Reached stage:** đơn đã đạt tới bước đó hoặc xa hơn, kể cả sau đó bị thu hồi, rút hoặc trượt.
  - **Current stage:** bước hiện tại.
  - **Failed:** số đơn bị loại ở từng bước.
- **Cách tính:** chỉ đơn có ghi nhận các bước, **ghi từ 21/12/2026**.
- **Chênh lệch đúng:** Applied ở đây nhỏ hơn Applications per day nếu kỳ chọn bắt đầu trước 21/12/2026.

### Stage conversion (Sent rate, View rate, Move-on rate, Acceptance rate, Fail rate)
**Từ khoá:** tỷ lệ chuyển đổi, tỷ lệ xem
- **Hiện ở:** Service › Application.
- **Định nghĩa:**
  - Sent rate = Sent / Applied
  - View rate = Viewed / Sent
  - Move-on rate = In Process / Viewed
  - Acceptance rate = Final Acceptance / In Process
  - Fail rate = Failed / Sent
- **Cách tính:** chỉ đơn có ghi nhận các bước, từ 21/12/2026.

### Time between steps (Avg time to hire, Hires, Avg Saramin check)
**Từ khoá:** thời gian tuyển, thời gian giữa các bước
- **Hiện ở:** Service › Application.
- **Định nghĩa:** thời gian trung bình (Mean) và trung vị (Median) giữa các bước.
  - **Avg time to hire:** từ Sent tới Final Acceptance.
  - **Hires:** số đơn đạt Final Acceptance.
  - **Avg Saramin check:** từ Applied tới Sent.
- **Cách tính:** đơn chưa tới bước sau thì không tính; từ 21/12/2026.

### New CV users per day
**Từ khoá:** người có CV đầu tiên, ứng viên mới có CV
- **Hiện ở:** Service › Main KPI.
- **Định nghĩa:** số người có **CV đầu tiên** trong ngày, kể cả CV tạo lúc onboarding.
- **Cách tính:** mỗi người chỉ tính 1 lần, vào ngày có CV đầu tiên; các CV sau chỉ tính ở New CVs per day.
- **Chênh lệch đúng:** luôn ≤ New CVs per day.

### New postings (tab Jobs)
**Từ khoá:** tin mới, demand vs supply
- **Hiện ở:** Service › Jobs (Demand vs Supply), mọi chart trong tab.
- **Định nghĩa:** tin **đăng lần đầu trong kỳ và vẫn đang mở**.
- **Cách tính:** mỗi tin tính 1 lần, ở danh mục chính (trừ chart địa điểm: tin đăng nhiều nơi tính ở mỗi nơi).

### Applications (tab Jobs)
**Từ khoá:** đơn vào tin mới
- **Hiện ở:** Service › Jobs.
- **Định nghĩa:** đơn vào **các tin mới của kỳ** (New postings), gồm cả đơn đã rút và bị gỡ.
- **Chênh lệch đúng:** **khác** Applications per day (Main KPI), vì Main KPI đếm mọi đơn của kỳ, kể cả đơn vào tin đăng trước kỳ.

### Jobs with applications · % jobs with applications · Applications per job
**Từ khoá:** tỷ lệ tin có đơn, đơn trung bình mỗi tin
- **Hiện ở:** Service › Jobs.
- **Định nghĩa:**
  - **Jobs with applications:** số tin mới có ít nhất 1 đơn.
  - **% jobs with applications** = Jobs with applications / New postings.
  - **Applications per job** = Applications / New postings.

### Views · Sent · Salary shown (Postings by category / New postings)
**Từ khoá:** lượt xem tin, tin hiện lương
- **Hiện ở:** Service › Jobs.
- **Định nghĩa:**
  - **Views:** lượt xem tin (có tính cả bot).
  - **Sent:** số đơn đã gửi NTD.
  - **Salary shown:** số tin có hiện mức lương.

### Applications by source · Not recorded · Top sources
**Từ khoá:** nguồn ứng viên, source / medium, UTM
- **Hiện ở:** Service › Source Attribution.
- **Định nghĩa:** đơn (và đăng ký, CV mới) chia theo nguồn của **lần truy cập đầu tiên** của ứng viên.
  - **Not recorded:** ứng tuyển trước khi bắt đầu ghi nguồn (**21/12/2026**), hoặc dữ liệu đã bị xoá.
- **Cách tính:** đọc từ dữ liệu truy cập của chính hệ thống, không phải GA4, nên không có độ trễ.
- **Phải khớp với:** tổng các nguồn = Applications per day (cùng kỳ).
- **Lưu ý:** pop-up Privacy Policy tắt từ 23/12/2026, số liệu GA4 trước và sau ngày này không so được; số trên dashboard này không bị ảnh hưởng.

---

## 3. Recruitment › Applications

### Total applications
**Từ khoá:** tổng đơn, số đơn ứng tuyển
- **Hiện ở:** Applications (card).
- **Định nghĩa:** tổng số đơn nộp trong kỳ chọn ở ô **Applied** (ngày nộp).
- **Phải khớp với:** Applications per day (Sales planning, Service) cùng kỳ; số dòng danh sách tab All.

### Unique candidates
**Từ khoá:** số ứng viên, ứng viên khác nhau
- **Hiện ở:** Applications (card).
- **Định nghĩa:** số ứng viên khác nhau đã nộp đơn trong kỳ.
- **Chênh lệch đúng:** luôn ≤ Total applications.

### Overdue (24h+) — Applications
**Từ khoá:** đơn quá hạn, đơn chờ lâu, overdue
- **Hiện ở:** Applications (card).
- **Định nghĩa (đã thống nhất):** đơn có **CV chưa Qualified / Rejected quá 24 giờ** (Waiting for scan, Not enough information, Can't read), tính theo thời gian chờ của CV, giống All Jobseeker CVs.
- **[Đang xác minh]** production đang tính theo cách cũ (đơn chưa gửi quá 24 giờ). Sau khi đổi, số sẽ tăng trong lúc Admin duyệt lại CV cũ.
- **Chênh lệch đúng:** **khác** Overdue trên All Jobseeker CVs vì:
  - đếm đơn, không đếm CV (1 CV có thể nộp nhiều đơn);
  - CV chưa dùng ứng tuyển không có ở đây;
  - lọc theo ngày nộp, không theo ngày tạo CV.
  - Mỗi đơn Overdue ở đây phải có CV đang ở Needs review bên All Jobseeker CVs.

### New — Applications
**Từ khoá:** đơn mới
- **Hiện ở:** Applications (card).
- Hiện luôn bằng Total applications khi lọc theo ngày nộp (vd. tháng 12: 5,419 / 5,419).
- **Đã chốt (SRM-2323), chờ deploy:**
  - ẩn card New khi đang lọc theo ngày;
  - nếu khi không lọc ngày card New cũng trùng Total thì bỏ hẳn card. Đang chờ anh Long trả lời khi không lọc ngày card hiện số gì.

### Waiting on employer (7+ days)
**Từ khoá:** NTD chưa xử lý, đơn chờ NTD
- **Hiện ở:** Applications (card).
- **Định nghĩa (đã chốt, SRM-2323):** đơn đã gửi NTD quá 7 ngày mà NTD chưa chuyển sang bước tiếp theo.
- **Cách tính:**
  - **Không tính** đơn NTD đã chuyển sang "Not this time" (đã từ chối).
  - **Vẫn tính** đơn NTD đã xem nhưng vẫn ở Application Received.
  - Tooltip ⓘ mới: *"Đơn đã gửi NTD quá 7 ngày mà NTD chưa chuyển sang bước tiếp theo; không tính đơn NTD đã từ chối."*
- **Chờ deploy:** production đang tính cả đơn NTD đã từ chối. Lúc kiểm tra, card là 3,761, gồm:
  - 3,297 đơn NTD chưa xem;
  - 422 đơn đã xem, vẫn ở Application Received;
  - 42 đơn Not this time.
  Sau khi deploy, card sẽ giảm khoảng 42.

### Avg time to rule
**Từ khoá:** thời gian kiểm tra đơn, thời gian duyệt đơn
- **Hiện ở:** Applications (card).
- **Định nghĩa:** thời gian trung bình từ lúc nộp tới lúc đơn có kết quả kiểm tra (gửi hoặc không gửi).
- **Cách tính:** **không tính** đơn được gửi ngay lúc nộp; tính cả đơn hệ thống mới và đơn cũ.

### CV status (cột) — Applications
**Từ khoá:** trạng thái CV của đơn
- **Hiện ở:** Applications (cột, bộ lọc, trang chi tiết, file Excel).
- **Định nghĩa:** trạng thái **hiện tại** của đúng phiên bản CV đã nộp.
- **Phải khớp với:** CV status của CV đó trên All Jobseeker CVs.

---

## 4. Recruitment › All Jobseeker CVs

### Overdue (24h+) — All Jobseeker CVs
**Từ khoá:** CV quá hạn, CV tồn đọng, CV chờ duyệt lâu
- **Hiện ở:** All Jobseeker CVs (card).
- **Định nghĩa:** CV **chưa Qualified / Rejected quá 24 giờ**: Waiting for scan, Not enough information, Can't read.
- **Cách tính:** theo kỳ ở ô Created / uploaded (ngày tạo CV).
- **Phải khớp với:** số CV ở tab **Needs review** cùng kỳ, trừ các CV vào hàng chờ chưa tới 24 giờ.

### Decided
**Từ khoá:** CV đã duyệt
- **Hiện ở:** All Jobseeker CVs (card).
- **Định nghĩa:** số CV có kết quả duyệt (Qualified / Rejected) trong kỳ.
- **Cách tính:** theo **ngày duyệt**, không theo ngày tạo CV.
- **Chênh lệch đúng:** không so trực tiếp với tab Qualified / Rejected của danh sách (lọc theo ngày tạo CV).

### Rejected (x / y)
**Từ khoá:** CV bị từ chối, tỷ lệ từ chối
- **Hiện ở:** All Jobseeker CVs (card).
- **Định nghĩa:** số CV bị từ chối / số CV đã duyệt trong kỳ.
- **Cách tính:** theo **ngày duyệt**.
- **Chênh lệch đúng:** khác tab Rejected (lọc theo ngày tạo CV).

### Avg time to decide
**Từ khoá:** thời gian duyệt CV
- **Hiện ở:** All Jobseeker CVs (card).
- **Định nghĩa:** thời gian trung bình từ lúc CV vào hàng chờ tới lúc có kết quả duyệt.
- **Lưu ý:** số cao khi Admin duyệt các CV cũ từ hệ thống cũ (đã chờ rất lâu).

### New CVs (card)
**Từ khoá:** CV mới, tổng CV
- **Hiện ở:** All Jobseeker CVs (card).
- **Định nghĩa:** số CV mới trong kỳ, so với kỳ trước, kèm IT · Non-IT và Saramin CV · Upload.
- **Cách tính:** như New CVs per day; **có tính CV đã xoá**.
- **Phải khớp với:**
  - New CVs per day (Sales planning, Service) cùng kỳ;
  - số dòng tab All + số CV đã xoá trong kỳ.

---

## 5. Recruitment › Talent pool

### Searchable (x / y)
**Từ khoá:** CV tìm kiếm được, CV hiển thị cho NTD
- **Hiện ở:** Talent pool (card).
- **Định nghĩa:** số CV đang hiển thị cho NTD tìm kiếm (CV search status = Showing) / tổng số CV vào kho trong kỳ.
- **Cách tính:** theo kỳ ở ô Added to Talent pool.

### Needs a look
**Từ khoá:** CV cần xem lại trong kho
- **Hiện ở:** Talent pool (card).
- **Định nghĩa:** CV trong kho cần Admin xem lại (Not enough information, Can't read).

### New — Talent pool
**Từ khoá:** CV mới vào kho
- **Hiện ở:** Talent pool (card).
- **Định nghĩa:** số CV được đưa vào kho trong kỳ.

### Untouched 90+ days
**Từ khoá:** CV lâu không cập nhật
- **Hiện ở:** Talent pool (card).
- **Định nghĩa:** CV trong kho quá 90 ngày không được cập nhật.
- **Lưu ý:** khi lọc kỳ ngắn (vd. tháng này) số này thường bằng 0 vì CV mới vào kho chưa đủ 90 ngày.

### Filter data coverage
**Từ khoá:** độ phủ dữ liệu, tỷ lệ CV có dữ liệu lọc
- **Hiện ở:** Talent pool (card › View 6 filters).
- **Định nghĩa:** trong số CV tìm kiếm được, tỷ lệ CV có dữ liệu cho từng bộ lọc NTD hay dùng:
  - Job role
  - Industry
  - Location
  - Contract type
  - Salary
  - Nationality
- **Ý nghĩa:** tỷ lệ thấp nghĩa là NTD lọc theo tiêu chí đó sẽ bỏ sót nhiều CV.

### Unlocks
**Từ khoá:** lượt mở khoá CV
- **Hiện ở:** Talent pool (cột Unlocks, tab Unlocked by companies ở trang chi tiết).
- **Định nghĩa:** số lần NTD đã mở khoá CV.
  - **Active:** còn hạn xem.
  - **Expired:** đã hết hạn.
- **Lưu ý:** khi Saramin từ chối một CV đã được mở khoá, **không hoàn lượt mở khoá** cho NTD.

---

## 6. Bảng đối chiếu nhanh: các số phải bằng nhau

| Nhóm | Các số phải bằng nhau (cùng kỳ, cùng thời điểm) | Chênh lệch đúng |
|---|---|---|
| **Đơn ứng tuyển** | Applications › Total applications = Applications per day (Sales planning) = Applications per day (Main KPI) = CV delivery (Sent + Not sent + Recalled) = Job IT + Job Non-IT = tổng Applications by source | Tab Jobs › Applications nhỏ hơn (chỉ đơn vào tin mới của kỳ). Application funnel nhỏ hơn nếu kỳ bắt đầu trước 21/12/2026. |
| **CV mới** | Card New CVs = New CVs per day (Sales planning, Main KPI) = CV status (tổng) = Saramin CV + Uploaded CV = IT + Non-IT = Used to apply + Never used | Danh sách All Jobseeker CVs thấp hơn đúng bằng số CV đã xoá. |
| **Tài khoản mới** | Service › New accounts = Account status (tổng) = Jobseeker users › New this month | — |
| **Tài khoản ứng viên** | Jobseeker users › Accounts ≥ Active + Inactive + Deactivated | Phần chênh là tài khoản đã xoá / tự tắt (Deleted, Withdrawn). |
| **Tài khoản NTD** | Company users › Seats = Active + Invited + Cancelled + Disabled | Tab Deleted không tính vào Seats. |
| **Doanh thu sales** | Ranking › Business results › Rev (All team) = tổng Rev của các thành viên | Khác Purchase Order: PO là đơn đặt hàng, Rev là hoá đơn đã xuất. |
| **CV chờ duyệt** | Card Overdue (All Jobseeker CVs) ≈ tab Needs review | Tab Needs review có thêm CV vào hàng chờ chưa tới 24 giờ. |
| **CV status** | CV status trên Applications = CV status của cùng CV / phiên bản trên All Jobseeker CVs | — |
| **Đơn 7 ngày** | Jobs › Applications · 7 days = Applications (lọc 7 ngày gần nhất) | — |
| **Doanh thu** | Revenue by job category = KPI achievement = Ranking › Business results | Phải bằng tổng hoá đơn ISSUED trên Invoices **[Đang xác minh]**. |

---

## 7. Dashboard › Ranking

### Ranking index · Total sales activity
**Từ khoá:** xếp hạng sales, tổng hoạt động bán hàng, process index
- **Hiện ở:** Ranking › Process index.
- **Định nghĩa:** thứ hạng của nhân viên sales theo **Total sales activity** (số tuyệt đối, cao nhất = 1).
- **Cách tính (theo số trên màn hình):**
  - Total sales activity = Call + Social chat + Meeting × 10 (vd. 676 + 81 + 9 × 10 = 847).
  - Chỉ tiêu = chỉ tiêu Call + chỉ tiêu Social chat (vd. 630 + 315 = 945).
  - Talk (minutes) không nằm trong tổng.
- **[Đang xác minh]** chờ dev xác nhận công thức, và vì sao chỉ tiêu không cộng Meeting.

### Call (KPI call)
**Từ khoá:** cuộc gọi KPI, số cuộc gọi
- **Hiện ở:** Ranking › Process index.
- **Định nghĩa:** cuộc gọi **được nghe máy từ 5 giây trở lên**.
- **Chỉ tiêu:** Calls / day (30) × số ngày làm việc thực tế (ngày làm việc của tháng − ngày nghỉ). Vd. tháng 12/2026: 23 ngày làm việc, nghỉ 2 ngày → 30 × 21 = 630.

### Talk (minutes) · Social chat · Meeting
**Từ khoá:** phút đàm thoại, chat, gặp khách
- **Hiện ở:** Ranking › Process index.
- **Chỉ tiêu:**
  - Talk minutes / day (30) × ngày làm việc thực tế;
  - Social chats / day (15) × ngày làm việc thực tế;
  - Meetings / month (2), không nhân theo ngày.
- **%** = thực tế ÷ chỉ tiêu.

### Day-offs · Working days · Days worked
**Từ khoá:** ngày nghỉ, ngày công
- **Hiện ở:** Ranking (cột Day-offs), KPI targets.
- **Định nghĩa:**
  - Working days: số ngày làm việc của tháng.
  - Days off: số ngày nghỉ, nhập tay, có thể lẻ 0.5.
  - Days worked = Working days − Days off.
- **Lưu ý:** người chưa được nhập Working days (N/A) thì không có chỉ tiêu.

### KPI Rev · Rev · Rev %
**Từ khoá:** chỉ tiêu doanh thu, doanh thu sales, tỷ lệ đạt
- **Hiện ở:** Ranking › Business results.
- **Định nghĩa:**
  - **KPI Rev:** chỉ tiêu doanh thu cá nhân trong kỳ (Revenue allocated ở KPI targets).
  - **Rev:** doanh thu đã xuất hoá đơn, chưa VAT.
  - **Rev %** = Rev ÷ KPI Rev (vd. 26,350,000 ÷ 98,656,433 = 26.71%).
- **Phải khớp với:**
  - Tổng Rev của mọi team = doanh thu hoá đơn trong kỳ (xem Invoiced revenue ở mục 1);
  - Team commitment (KPI targets) là cam kết của team; Allocated = tổng KPI Rev của các thành viên.

### Billing revenue › Quantity · New customer
**Từ khoá:** số hoá đơn, khách hàng mới
- **Hiện ở:** Ranking › Business results.
- **Định nghĩa:**
  - **Quantity:** số hoá đơn đã xuất trong kỳ.
  - **New customer:** hoá đơn cho khách mới.
- **[Đang xác minh]** có vẻ dùng cùng quy tắc với card Existing bên Companies (mục 11): khách mới là công ty chưa có hoá đơn > 0 ₫ trong 12 tháng gần nhất. Chờ dev xác nhận cho Ranking.

### Opportunities › Quantity · Proposal amount
**Từ khoá:** cơ hội bán hàng, báo giá, giá trị đề xuất
- **Hiện ở:** Ranking › Business results.
- **Định nghĩa:** số cơ hội bán hàng (báo giá) trong kỳ và tổng giá trị đề xuất. Ô **TOTAL** để chọn xem theo loại / trạng thái.

### Purchase Order › Quantity · Amount (excl. VAT)
**Từ khoá:** PO, đơn đặt hàng
- **Hiện ở:** Ranking › Purchase Order.
- **Định nghĩa:** số đơn đặt hàng và tổng giá trị chưa VAT trong kỳ. Tháng 12/2026: 16 PO / 174,710,000 ₫.
- **Chênh lệch đúng:** khác Billing revenue, vì PO là đơn đặt hàng, còn hoá đơn có thể xuất ở kỳ khác.

---

## 8. Users › Jobseeker users

### Accounts · Active · Inactive · Deactivated · New this month
**Từ khoá:** tài khoản ứng viên, người tìm việc, chưa kích hoạt
- **Hiện ở:** Jobseeker users (card).
- **Định nghĩa (theo tooltip):**
  - **Accounts:** mọi tài khoản từ trước tới nay.
  - **Active:** đăng nhập được.
  - **Inactive:** chưa kích hoạt. Chủ yếu là tài khoản chuyển từ hệ thống cũ chưa đăng nhập lại; một phần là tài khoản HQ tạo mà người dùng chưa mở thư mời.
  - **Deactivated:** bị HQ khoá.
  - **New this month:** tạo trong tháng này.
- **Phải khớp với:**
  - New this month = Service › New accounts (kỳ tháng này);
  - Inactive = nhóm Unverified trên Service.
- Số ngày 25/12/2026: Accounts 1,066,563; Active 341,057; Inactive 725,223; Deactivated 269; New this month 11,859.

### CVs · Applied (cột)
**Từ khoá:** số CV của ứng viên, số đơn của ứng viên
- **Hiện ở:** Jobseeker users (cột), trang chi tiết.
- **Định nghĩa:**
  - **CVs:** số CV của tài khoản.
  - **Applied:** số đơn tài khoản đã nộp.
- **Phải khớp với:** số dòng trong khối CVs / resumes và Applications ở trang chi tiết.

---

## 9. Users › Company users

### Seats · Active · Invited · Cancelled · Disabled
**Từ khoá:** tài khoản NTD, người dùng công ty, thư mời
- **Hiện ở:** Company users (card, tab).
- **Định nghĩa (theo tooltip):**
  - **Seats:** mọi tài khoản đăng nhập của công ty khách hàng.
  - **Active:** đã vào hệ thống và đang bật.
  - **Invited:** chưa đặt mật khẩu.
  - **Cancelled:** thư mời bị huỷ trước khi đăng ký.
  - **Disabled:** bị tắt quyền truy cập.
- **Cách tính (SRM-2323):** Invited 4,418 gồm khoảng 4,413 tài khoản NTD chuyển từ hệ thống cũ chưa đặt mật khẩu mới, và khoảng 5 thư mời thật.
- **Phải khớp với:** Seats = Active + Invited + Cancelled + Disabled (4,610 = 60 + 4,418 + 131 + 1). Tab Deleted (28) không tính.

### Companies · New this month
**Từ khoá:** số công ty có tài khoản
- **Hiện ở:** Company users (card).
- **Định nghĩa:**
  - **Companies:** số công ty có ít nhất 1 tài khoản (4,114).
  - **New this month:** tài khoản tạo trong tháng này (57).

### Invite expired
**Từ khoá:** thư mời hết hạn
- **Hiện ở:** Company users (cột Status), CRM › Company › Users.
- **Định nghĩa:** tài khoản Invited có thư mời đã quá hạn. Dùng **Resend invite** để gửi lại.

---

## 10. Content

### Views (Notices & events)
**Từ khoá:** lượt xem sự kiện, lượt xem thông báo
- **Hiện ở:** Content › Notices & events (cột Views).
- **Định nghĩa:** số lượt xem bài trên Help center. Vd. sự kiện "Ứng tuyển việc làm Non-IT" có 81 lượt tại 25/12/2026.

### Preview (Collections) · Pinned · Filters
**Từ khoá:** số job trong collection
- **Hiện ở:** Content › Collections.
- **Định nghĩa:**
  - **Pinned: n:** collection chọn tay n job.
  - **Filters: n:** collection lấy job theo n điều kiện.
  - **Preview:** số job hiện có; dòng bị gắn cờ (hết hạn / ẩn) không hiện trên site.

### "x of y rows are hidden from the site" (Site navigation)
**Từ khoá:** mục menu bị ẩn
- **Hiện ở:** Content › Site navigation.
- **Định nghĩa:** số mục menu đang tắt Visible. Tháng 12/2026: Mega menu 4 / 16 mục ẩn (Companies, Salary insights, Manage resumes, NIPA).

---

## 11. Jobs và Companies (CRM)

### Open, no applicants (Jobs)
**Từ khoá:** job chưa có đơn, job không có ứng viên
- **Hiện ở:** Jobs (card).
- **Định nghĩa:** job đang mở, chưa có đơn nào, và **đã đăng quá 7 ngày**. Job mới đăng trong 7 ngày gần nhất không tính, vì chưa đủ thời gian để đánh giá.
- **Chênh lệch đúng:**
  - card **thấp hơn** số job chưa có đơn trong danh sách;
  - phần chênh là job mới đăng trong 7 ngày;
  - ví dụ 25/12: card 1,315, danh sách 1,653, chênh 338, trong đó 335 là job mới trong 7 ngày.
- Ghi chú "7+ days" đã có trên card. Đã xác nhận (SRM-2323).

### New / Existing / Churn risk / Unassigned (Companies)
**Từ khoá:** khách mới, khách cũ, khách sắp mất, công ty chưa có sales
- **Hiện ở:** CRM › Companies (card).
- **Định nghĩa:**
  - **Existing:** công ty có hoá đơn **trên 0 ₫ trong 12 tháng gần nhất**.
  - **New, Existing, Churn risk:** chỉ đếm công ty **đã có Sales phụ trách**.
  - **Unassigned:** công ty chưa được gán Sales.
- **Phải khớp với:** New + Existing + Churn risk + Unassigned = tổng số công ty (25/12/2026: 11,430 + 228 + 1,803 + 9,233 = 22,694).
- **Chênh lệch đúng:** nếu tính cả công ty chưa có Sales thì New khoảng 20,631 và Churn risk khoảng 1,835. Card thấp hơn vì chỉ tính công ty đã gán Sales.
- **Lưu ý:** "My customers" = 0 khi đăng nhập bằng tài khoản Admin dùng chung, vì tài khoản này không phụ trách công ty nào.
- Đã xác nhận (SRM-2323).

