# Dashboard › Service

**Đường dẫn:** Admin › Dashboards › Service (`/dashboards/service`)

**Dùng để:** theo dõi người tìm việc, CV, đơn ứng tuyển, tin đăng và nguồn truy cập của toàn hệ thống. Có 6 tab.

## 0. Bộ lọc chung và các tab

![Bộ lọc và tab](img/svc-0-bo-loc-va-tab.jpg)

- **Period**, **Day / Week / Month**, **Filter**, **Print**: giống Sales planning.
- Mỗi chart có ô chọn kỳ riêng, nút làm mới, **Export Excel** và nút in.
- 6 tab:
  - Users
  - CV
  - Application
  - Main KPI
  - Jobs (Demand vs Supply)
  - Source Attribution

## 1. Tab Users

![Tab Users](img/svc-1-users.jpg)

| Chart | Ý nghĩa |
|---|---|
| **Account status** | Tài khoản người tìm việc tạo trong kỳ, theo trạng thái **hiện tại**. |
| **New accounts** | Số tài khoản mới theo ngày / tuần / tháng, so với kỳ trước. |
| **Sign-up method** | Cách đăng ký của tài khoản mới: Email, Google, Facebook, LinkedIn, Apple. Tài khoản cũ được suy ra từ cách đăng nhập. |
| **Segments** | Tài khoản mới chia theo Giới tính (hoặc tiêu chí khác ở ô chọn), so sánh Active với All accounts. |

Các trạng thái trong Account status:
- **Active:** đang hoạt động.
- **Unverified:** chưa xác thực.
- **Deactivated:** HQ khoá tài khoản.
- **Withdrawn:** ứng viên tự tắt tài khoản, có thể bật lại.
- **Deleted:** tài khoản đã xoá.
  - Khôi phục được trong 72 giờ.
  - Sau đó dữ liệu cá nhân bị xoá, chỉ giữ bản ghi ẩn danh (vẫn được đếm).

## 2. Tab CV

![Tab CV – CV status, CV delivery](img/svc-2-cv-a.jpg)

**CV status:** CV tạo trong kỳ, theo trạng thái **hiện tại**.
- **Qualified rate:** tỷ lệ CV Qualified.
- **Silent leak:** tỷ lệ Not enough information + Can't read.
- Biểu đồ **By month created**: chia theo tháng tạo CV.
- CV chưa từng được scan được tính là Qualified.

**CV delivery:** đơn ứng tuyển trong kỳ, theo việc CV có tới được nhà tuyển dụng hay không.
- **Sent:** đã gửi.
- **Not sent:** chưa gửi, gồm CV đang chờ duyệt và CV bị HQ từ chối ở hệ thống cũ.
- **Recalled:** đã thu hồi.

![Tab CV – CV source, CVs used to apply](img/svc-2-cv-b.jpg)

- **CV source:** CV mới chia theo cách tạo.
  - Saramin CV: tạo trên site.
  - Uploaded CV: tải file lên.
  - Saramin CV + Uploaded CV = New CVs ở Main KPI.
- **CVs used to apply:** trong số CV tạo trong kỳ, bao nhiêu CV đã được dùng ứng tuyển ít nhất 1 lần.
  - Mỗi CV đếm 1 lần; số đơn tính đến hôm nay.
  - Chia theo loại CV: Saramin CV và Uploaded CV, mỗi loại có tỷ lệ đã dùng / chưa dùng.

## 3. Tab Application

![Tab Application](img/svc-3-application.jpg)

- Ô **Job** góc trên phải: xem riêng 1 job.
- **Application funnel:** đơn trong kỳ theo từng bước. Hai chế độ:
  - **Reached stage:** đếm đơn đã đạt tới bước đó hoặc xa hơn, kể cả sau đó bị thu hồi, rút hoặc trượt.
  - **Current stage:** đếm theo bước hiện tại.
  - Các bước: Applied → Sent to employer → Viewed by employer → In Process → Final Acceptance.
  - Dòng đỏ "failed here" là số đơn bị loại ở bước đó.
- **Stage conversion:** tỷ lệ chuyển giữa các bước.
  - Sent rate = Sent / Applied
  - View rate = Viewed / Sent
  - Move-on rate = In Process / Viewed
  - Acceptance rate = Final Acceptance / In Process
  - Fail rate = Failed / Sent
- **Time between steps:** thời gian trung bình (Mean) và trung vị (Median) giữa các bước.
  - Kèm Avg time to hire, số Hires, Avg Saramin check.
  - Đơn chưa tới bước sau thì không tính.
- Lưu ý: tab này **chỉ có dữ liệu từ 21/12/2026** (ngày bắt đầu ghi lại các bước), nên số đơn ít hơn Main KPI.

## 4. Tab Main KPI

![Main KPI – đơn và CV mỗi ngày](img/svc-4-main-kpi-a.jpg)

- **Applications per day:** số đơn mỗi ngày so với kỳ trước cùng độ dài. Ô All: chọn Job IT / Job Non-IT.
- **New CVs per day:** số CV mới (tải lên + Saramin CV) mỗi ngày so với kỳ trước.
- **Applications — Job IT / Job Non-IT** và **New CVs — IT / Non-IT:** cùng quy tắc với Sales planning.

![Main KPI – New CV users per day](img/svc-4-main-kpi-b.jpg)

- **New CV users per day:** số người có CV đầu tiên trong ngày, kể cả CV tạo lúc onboarding.
  - Mỗi người chỉ tính 1 lần, vào ngày có CV đầu tiên.
  - Các CV sau của người đó chỉ tính ở New CVs per day.

## 5. Tab Jobs (Demand vs Supply)

![Jobs – Demand vs supply, theo địa điểm](img/svc-5-jobs-a.jpg)

"New postings" ở tab này là **tin đăng lần đầu trong kỳ và vẫn đang mở**. Số đơn ở tab này chỉ là đơn vào các tin đó, nên khác Main KPI.

- **Demand vs supply:** số tin mới và số đơn theo danh mục.
  - Hiện top 10 theo cách sắp xếp đã chọn; đủ danh mục trong Export Excel.
  - Mỗi tin chỉ tính 1 lần, ở danh mục chính.
  - Kèm số Job IT / Non-IT, số tin có đơn và % tin có đơn.
- **New postings by location:** top 10 tỉnh / thành có nhiều tin nhất.
  - Một tin đăng ở nhiều nơi thì tính ở mỗi nơi.

![Jobs – theo gói và theo danh mục](img/svc-5-jobs-b.jpg)

- **Postings by package:** tin mới và số đơn theo từng gói tin.
  - Có ô tìm gói, lọc và ẩn gói không có tin.
- **Postings by category:** tin mới, số tin có đơn, lượt xem, số đơn, số đã gửi, số tin hiện lương.
  - Nhóm theo Job IT / Job Non-IT; dòng nhóm luôn nằm trên.
  - Lượt xem có tính cả bot.
- **New postings** (cuối trang): danh sách từng tin mới.
  - Lọc theo gói, danh mục, địa điểm.
  - Bấm tiêu đề cột để sắp xếp.
  - Export Excel lấy đủ mọi dòng theo bộ lọc.

## 6. Tab Source Attribution

![Source Attribution](img/svc-6-source-attribution.jpg)

- **Applications by source:** đơn trong kỳ chia theo nguồn (source / medium) của **lần truy cập đầu tiên** của ứng viên.
- **Top sources:** số đăng ký, CV mới và đơn ứng tuyển theo từng nguồn.
  - Có tìm kiếm, lọc theo medium, sắp xếp theo cột.
- Số liệu đọc từ dữ liệu truy cập của chính hệ thống (không phải GA4), nên không có độ trễ đồng bộ.
- **Not recorded:** ứng viên ứng tuyển trước khi hệ thống bắt đầu ghi nguồn (21/12/2026), hoặc dữ liệu đã bị xoá.
- Visits và Conversion cần dữ liệu phiên GA4 nên dashboard này không hiển thị.
