# Recruitment › Talent pool

**Đường dẫn:** Admin › Recruitment › Talent pool (`/recruitment/talent-pool`)

**Dùng để:** quản lý kho CV mà NTD tìm kiếm và mở khoá được (Search CV).

> Ảnh chụp trên hệ thống thật, đã làm mờ tên, CV và thông tin liên hệ của ứng viên.

## 1. Card tổng quan và danh sách

![Danh sách Talent pool](img/tp-1-danh-sach.jpg)

Các card tính theo kỳ ở ô **Added to Talent pool** (ngày CV được đưa vào kho).

| Card | Ý nghĩa |
|---|---|
| **Searchable** | Số CV đang hiển thị cho NTD tìm kiếm / tổng số CV trong kỳ. |
| **Needs a look** | CV trong kho cần Admin xem lại (Not enough information, Can't read). |
| **New** | Số CV được đưa vào kho trong kỳ. |
| **Untouched 90+ days** | CV quá 90 ngày không được cập nhật. |
| **Filter data coverage** | Tỷ lệ CV có dữ liệu cho từng bộ lọc tìm kiếm của NTD (mục 2). |

**Thanh công cụ:**
- tìm theo tên, email…;
- **Filter**;
- kỳ **Added to Talent pool**;
- **Sort**, **Export**, chọn cột;
- nút **New resume** để thêm CV mới vào kho.

## 2. Filter data coverage

![Filter data coverage](img/tp-2-filter-coverage.jpg)

Bấm **View 6 filters** để xem, trong số CV đang tìm kiếm được, bao nhiêu CV có dữ liệu cho từng bộ lọc NTD hay dùng:
- Job role
- Industry
- Location
- Contract type
- Salary
- Nationality

Tỷ lệ thấp nghĩa là NTD lọc theo tiêu chí đó sẽ bỏ sót nhiều CV.

## 3. Các cột trạng thái

![Các cột trạng thái](img/tp-4-cot-trang-thai.jpg)

| Cột | Ý nghĩa |
|---|---|
| **CV status** | Trạng thái duyệt của CV. |
| **From old system** | CV chuyển từ hệ thống cũ. |
| **IT / Non-IT** | Nhãn IT của CV (phiên bản mới nhất), theo quy tắc gắn nhãn IT / Non-IT (SRM-2291). |
| **Parsed by new Saramin** | CV đã được bộ đọc mới đọc chưa, và lúc nào. |
| **CV search status** | **Showing:** NTD tìm thấy. **Hidden:** đang ẩn. |
| **CV content** | CV có Education / Work experience hay không. |
| **Unlocks** | Số lần NTD đã mở khoá CV. |
| **Updated** | Lần cập nhật cuối. |

## 4. Bộ lọc

![Bộ lọc Talent pool](img/tp-3-bo-loc.jpg)

Lọc theo:
- Status;
- CV search status (Showing / Hidden);
- CV type (Upload / Saramin CV);
- From old system;
- **IT / Non-IT**;
- Parsed by new Saramin.

## 5. Trang chi tiết CV trong Talent pool

Bấm tên CV trên danh sách để mở.

![Chi tiết CV Talent pool](img/tp-5-chi-tiet-cv.jpg)

**Phần đầu trang:** tên CV, phiên bản và tên ứng viên. "Latest version" là Talent pool luôn hiện **phiên bản mới nhất** của CV.

**Tab CV:**
- thông tin tóm tắt;
- bản xem trước CV;
- dữ liệu hệ thống đọc được.

**Card Contact:** giống trang All Jobseeker CVs.

**Card CV:**
- CV status, From old system;
- **IT / Non-IT**;
- nút **Reject** để gỡ CV khỏi trạng thái đạt (CV Qualified).
- Khi CV bị chuyển sang Not approved, các NTD đã mở khoá CV nhận email thông báo (quy tắc [CO 14] trong Notifications).

![Unlocked by companies](img/tp-6-unlocked-by-companies.jpg)

**Tab Unlocked by companies:** danh sách công ty đã mở khoá CV.
- Các cột:
  - Company;
  - Version: phiên bản đã mở;
  - Unlocked by: người mở;
  - Unlocked at;
  - Available until: hạn xem;
  - Status.
- Tab con:
  - **All:** tất cả lượt mở khoá.
  - **Active:** còn hạn.
  - **Expired:** đã hết hạn.
