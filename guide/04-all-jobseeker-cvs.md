# Recruitment › All Jobseeker CVs

**Đường dẫn:** Admin › Recruitment › All Jobseeker CVs (`/recruitment/jobseeker-cvs`)

**Dùng để:** xem toàn bộ CV của người tìm việc và duyệt các CV cần xem lại.

> Ảnh chụp trên hệ thống thật, đã làm mờ tên, CV và thông tin liên hệ của ứng viên.

## 1. Card tổng quan và danh sách

![Danh sách All Jobseeker CVs](img/cv-1-danh-sach.jpg)

Các card tính theo kỳ ở ô **Created / uploaded** (ngày tạo / tải CV), trừ khi ghi khác.

| Card | Ý nghĩa |
|---|---|
| **Overdue (24h+)** | CV chưa Qualified / Rejected quá 24 giờ: Waiting for scan, Can't read, Not enough information. Khớp với số CV ở tab Needs review. |
| **Decided** | Số CV đã có kết quả duyệt trong kỳ (tính theo ngày duyệt). |
| **Rejected** | Số CV bị từ chối / số CV đã duyệt trong kỳ. |
| **Avg time to decide** | Thời gian trung bình từ lúc CV vào hàng chờ đến lúc có kết quả. Số cao do CV cũ từ hệ thống cũ được duyệt muộn. |
| **New CVs** | Số CV mới trong kỳ, so với kỳ trước. Kèm IT / Non-IT, Saramin CV / Upload. Có tính cả CV đã bị xoá sau đó. |

**Tab:**
- **All:** tất cả CV.
- **Needs review:** CV cần xem lại (Waiting for scan, Can't read, Not enough information).
- **Qualified:** CV đã đạt.
- **Rejected:** CV bị từ chối.

**Thanh công cụ:** tìm theo tên ứng viên / tên file, **Filter**, kỳ **Created / uploaded**, **Sort**, **Export**, nút chọn cột.

Danh sách **không hiện CV đã bị xoá**, nên card New CVs có thể lớn hơn số dòng của danh sách.

## 2. Tab Needs review và duyệt CV

![Needs review và menu duyệt](img/cv-2-needs-review-menu.jpg)

Các cột chính:
- **CV status:**
  - Waiting for scan (xanh): đang chờ hệ thống đọc;
  - Not enough information / Can't read (vàng): cần Admin xem;
  - Qualified (xanh lá);
  - Rejected (đỏ).
- **From old system:** CV chuyển từ hệ thống cũ.
- **Parsed by new Saramin:** CV đã được bộ đọc mới đọc chưa, và lúc nào.
- **Used to apply:** số đơn đã dùng CV này.
- **IT / Non-IT:** nhãn IT của CV, theo quy tắc gắn nhãn IT / Non-IT (SRM-2291).
- **In talent pool:** CV có trong Talent pool (Picked) hay không.
- **CV content:** lý do khi CV chưa đạt (vd. "needs education": thiếu học vấn).
- **Updated:** lần cập nhật cuối.

**Duyệt CV:** bấm **⋮** → **Approve** hoặc **Reject**. **View detail** để xem CV trước khi quyết định.

Lưu ý về **Waiting for scan:**
- Phần lớn là CV từ hệ thống cũ. CV này chỉ được đọc lại khi ứng viên đăng nhập và sửa CV, hoặc dùng CV để ứng tuyển.
- Admin có thể duyệt thẳng, không cần chờ scan.

Lưu ý khi **Reject** CV mới (không phải từ hệ thống cũ): các đơn đã gửi bằng CV đó sẽ bị thu hồi khỏi NTD. CV từ hệ thống cũ thì không thu hồi đơn.

## 3. Cột IT / Non-IT và bộ lọc

![Cột IT / Non-IT](img/cv-6-cot-it-nonit.jpg)

Cột **IT / Non-IT** cho biết nhãn IT của CV (phiên bản mới nhất). Lọc nhanh bằng ô **IT / Non-IT** trong Filter.

![Bộ lọc All Jobseeker CVs](img/cv-3-bo-loc.jpg)

Lọc theo:
- CV status;
- Used to apply;
- CV type (Saramin CV / Upload);
- Deleted: CV đã xoá;
- From old system;
- In talent pool;
- **IT / Non-IT**;
- Parsed by new Saramin.

## 4. Trang chi tiết CV

Bấm tên CV hoặc **⋮ › View detail** để mở trang chi tiết.

![Chi tiết CV](img/cv-4-chi-tiet-cv.jpg)

**Phần đầu trang:**
- tên CV và phiên bản (vd. v.1/1);
- tên ứng viên;
- "Version at review": phiên bản đang được duyệt.

**Bên trái:**
- năm sinh;
- các ô Work experience, Education, Desired job role, Desired salary, Preferred location;
- **CV version:** bản xem trước đúng file CV.

**Card Contact:** liên hệ của ứng viên, số năm kinh nghiệm, các đơn / CV đã lưu / lượt mở khoá, lần hoạt động và cập nhật cuối.

**Card CV:**
- tên CV và phiên bản;
- **CV status**;
- **From old system**;
- **IT / Non-IT**: nhãn IT của CV.
- Khi CV đang chờ duyệt, card có nút **Approve** và **Reject**.

![Parsed data](img/cv-5-parsed-data.jpg)

**Parsed data** (cuối trang):
- Dữ liệu hệ thống đọc được từ file CV: About, Skills, Experience, Education….
- Có ghi thời điểm đọc.
- Dùng để đối chiếu với file CV ở trên trước khi Approve / Reject. Ví dụ CV "Not enough information · needs education" thì kiểm tra xem file có học vấn mà hệ thống không đọc được hay không.
