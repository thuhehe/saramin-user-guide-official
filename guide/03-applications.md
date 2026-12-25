# Recruitment › Applications

**Đường dẫn:** Admin › Recruitment › Applications (`/recruitment/applications`)

**Dùng để:** xem và xử lý toàn bộ đơn ứng tuyển: đơn đã gửi / chưa gửi cho nhà tuyển dụng (NTD), thu hồi, rút đơn, xuất file.

> Ảnh chụp trên hệ thống thật, đã làm mờ tên, CV và thông tin liên hệ của ứng viên.

## 1. Card tổng quan và danh sách

![Danh sách Applications](img/app-1-danh-sach.jpg)

Bấm **Overview** để ẩn / hiện các card. Các card tính theo kỳ đang chọn ở ô **Applied** (ngày nộp đơn).

| Card | Ý nghĩa |
|---|---|
| **Total applications** | Tổng số đơn nộp trong kỳ. |
| **Unique candidates** | Số ứng viên khác nhau đã nộp đơn trong kỳ. |
| **Overdue (24h+)** | Đơn có CV chưa được duyệt xong (chưa Qualified / Rejected) quá 24 giờ. Đang được cập nhật để tính theo CV status, thống nhất với All Jobseeker CVs. |
| **New** | Đơn mới trong kỳ. Khi lọc theo ngày nộp thì luôn bằng Total applications; đã chốt sẽ ẩn card này khi đang lọc theo ngày (chờ deploy). |
| **Waiting on employer (7+ days)** | Đơn đã gửi NTD quá 7 ngày mà NTD chưa chuyển sang bước tiếp theo. Không tính đơn NTD đã từ chối (Not this time); vẫn tính đơn NTD đã xem nhưng vẫn ở Application Received. Đang chờ deploy: hiện vẫn tính cả đơn đã từ chối. |
| **Avg time to rule** | Thời gian trung bình từ lúc nộp đến lúc đơn có kết quả kiểm tra (gửi hoặc không gửi). Không tính đơn được gửi ngay lúc nộp. |

**Tab trạng thái:**
- **All:** tất cả đơn.
- **Not sent:** chưa gửi cho NTD.
- **Sent:** đã gửi.
- **Recall:** đã thu hồi.
- **Withdrawn:** ứng viên đã rút đơn.

**Thanh công cụ:**
- ô tìm kiếm trên mọi cột;
- **Filter** (mục 3);
- **Applied:** chọn kỳ theo ngày nộp;
- **Sort:** sắp xếp, mặc định đơn mới nhất trước;
- **Export:** xuất Excel hoặc CV;
- nút chọn cột hiển thị ở góc phải.

## 2. Các cột trạng thái

![Các cột trạng thái](img/app-2-cot-trang-thai.jpg)

Kéo bảng sang phải để xem:

| Cột | Ý nghĩa |
|---|---|
| **Company** | Công ty của job. |
| **CV status** | Trạng thái **hiện tại** của CV / phiên bản CV dùng để nộp: Qualified, Not enough information, Can't read, Waiting for scan, Rejected. Giống trang All Jobseeker CVs. |
| **From old system** | Đơn chuyển từ hệ thống cũ hay không. |
| **Job IT / Job Non-IT** | Nhãn IT của job. |
| **Application status** | Sent / Not sent / Recall / Withdrawn. |
| **Stage · employer** | Bước NTD đang xử lý (vd. Application Received). |
| **Viewed / Downloaded** | NTD đã xem / đã tải CV hay chưa. |
| **Applied** | Thời điểm nộp. |

Lưu ý: đơn chuyển từ hệ thống cũ **không tự gửi** cho NTD khi CV được duyệt, để tránh gửi lại hàng loạt đơn cũ. Các đơn này nằm ở tab Not sent.

## 3. Thao tác trên từng đơn

![Menu thao tác](img/app-3-menu-thao-tac.jpg)

Bấm **⋮** ở cột Actions. Các mục tuỳ trạng thái đơn:

- **View detail:** mở trang chi tiết đơn.
- **Approve CV… / Reject CV…:** khi CV của đơn đang chờ duyệt (Not enough information, Can't read, Waiting for scan). Admin duyệt thẳng được, không cần chờ hệ thống scan.
- **Recall:** thu hồi đơn đã gửi; NTD không còn thấy đơn.
- **Withdraw application:** rút đơn theo yêu cầu của ứng viên.

## 4. Bộ lọc

![Bộ lọc Applications](img/app-4-bo-loc.jpg)

Lọc theo:
- Company, Job, Location, CV status;
- CV type: Saramin CV / Upload / Profile;
- NTD đã tải / đã xem;
- From old system;
- Job IT / Job Non-IT.

Bấm **Clear all** để bỏ hết bộ lọc.

## 5. Trang chi tiết đơn

![Chi tiết đơn](img/app-5-chi-tiet-don.jpg)

- **Bên trái:** thông tin ứng viên và bản xem trước CV đã gửi kèm đơn, đúng phiên bản đã nộp.
- **Card Contact:** liên hệ của ứng viên, các đơn khác, CV đã lưu, lượt mở khoá.
- **Card Application:** CV và phiên bản, CV status, From old system, Job IT / Job Non-IT, Application status, Stage · employer, và nút **Withdraw application**.

## Lưu ý về CV IT / Non-IT

- Applications hiện chỉ có **Job IT / Job Non-IT** (nhãn của job), ở cột, bộ lọc và trang chi tiết.
- **Chưa có CV IT / CV Non-IT** (nhãn của CV dùng để nộp), trong khi All Jobseeker CVs và Talent pool đã có. Khi bổ sung sẽ lấy nhãn của đúng phiên bản CV đã nộp; hướng dẫn sẽ cập nhật sau.
