# Dashboard › Sales planning

**Đường dẫn:** Admin › Dashboards › Sales planning (`/dashboards/sales-planning`)

**Dùng để:** theo dõi theo ngày số đơn ứng tuyển, CV mới và số tin đăng đang mở, so với kỳ trước, và doanh thu theo danh mục ngành nghề. Phục vụ lên kế hoạch bán hàng.

## 1. Thanh công cụ chung

![Tổng quan Sales planning](img/sp-1-tong-quan.jpg)

- **Period:** chọn kỳ xem (Hôm nay, Tuần này, Tháng này, Quý, Năm, hoặc tự chọn ngày). Mặc định là **This month**.
- **Day / Week / Month:** gom cột theo ngày, tuần hoặc tháng.
- **Filter:** lọc theo khu vực và công ty.
- **Print:** in toàn bộ dashboard.
- Mỗi chart có thêm:
  - ô chọn kỳ riêng (mặc định theo Period chung);
  - nút làm mới;
  - **Export Excel**: tải dữ liệu của chart theo bộ lọc đang chọn;
  - nút in riêng chart.
- Dòng **As of …** cho biết thời điểm số liệu được đọc.
- Hai chỉ số **This period / Previous period / Change** so kỳ đang chọn với kỳ trước có cùng độ dài.
  - Ví dụ: 01/12–25/12 so với 01/11–25/11.

## 2. Applications per day

- Số đơn ứng tuyển mỗi ngày, đường đỏ là kỳ này, đường xanh là kỳ trước.
- Tính theo **ngày nộp đơn giờ Việt Nam**, gồm cả đơn đã rút và đơn đã bị gỡ.
- Ô **All** phía trên chart: xem tất cả hoặc chỉ Job IT / Job Non-IT.

## 3. New CVs per day

- Số CV mới mỗi ngày (CV tải lên + Saramin CV).
- Tính theo **ngày tải lên / ngày tạo giờ Việt Nam**. CV chuyển từ hệ thống cũ tính theo ngày tạo gốc.
- Một file tải lên được chuyển thành Saramin CV chỉ tính 1 lần.
- Lưu ý: ghi chú trên chart đang ghi "không tính CV đã xoá"; nguyên tắc đã thống nhất là **vẫn tính CV đã xoá** (đang chờ dev xác nhận để sửa ghi chú hoặc cách tính).

## 4. Applications — Job IT / Job Non-IT và New CVs — IT / Non-IT

![Chia IT / Non-IT](img/sp-2-it-nonit.jpg)

- **Applications — Job IT / Job Non-IT:** đơn ứng tuyển chia theo nhãn IT của job.
  - Lấy nhãn của job tại thời điểm ứng viên nộp; nếu không có thì lấy nhãn hiện tại của job.
  - Còn lại tính là Job Non-IT.
- **New CVs — IT / Non-IT:** CV mới chia theo nhãn IT của CV.
  - CV có bản đầu tiên được gắn nhãn IT thì tính IT; còn lại là Non-IT.
  - Nhãn CV IT / Non-IT đang được áp dụng quy tắc mới (SRM-2291), số có thể thay đổi sau khi cập nhật.

## 5. Live postings và Applications per paid posting

![Live postings](img/sp-3-live-postings.jpg)

- **Live postings:** số tin đang nhận hồ sơ **vào cuối mỗi ngày**.
  - Số lớn trên card là số của **ngày cuối kỳ đã kết thúc**. Ví dụ đang xem đến 25/12 thì card hiện số cuối ngày 24/12.
- **Applications per paid posting:** số đơn trong ngày chia cho số tin trả phí đang mở trong ngày.
  - Số trên card là trung bình cả kỳ.
  - Ngày không có tin trả phí nào thì để trống.
- Kỳ trước hiện "—" khi dữ liệu kỳ trước chưa đủ (dữ liệu tin đăng bắt đầu ghi từ 04/11/2026).

## 6. Free postings và Paid postings

![Free / Paid postings](img/sp-4-free-paid.jpg)

- **Live free / Live paid:** số tin miễn phí / trả phí đang mở cuối mỗi ngày.
- **New free / New paid:** số tin bắt đầu lượt đăng miễn phí / trả phí đầu tiên trong ngày.
- Số trên card là số tin đang mở vào **cuối ngày cuối cùng đã kết thúc** của kỳ (xem đến 25/12 thì là cuối ngày 24/12).
- Kỳ trước hiện "data incomplete" khi chưa đủ dữ liệu (chart bắt đầu ghi từ 04/11/2026). Từ tháng 01/2027 sẽ so được với tháng 12/2026.

**Lưu ý riêng tháng 12/2026** (có ghi chú dưới chart, chỉ hiện cho tháng này):
- **Live free 01/12–17/12 thấp hơn thực tế:** tin từ hệ thống cũ được chuyển sang theo từng đợt tới 18/12/2026.
- **New free giảm từ 21/12:** sau đợt chuyển cuối, chỉ còn tin tạo trên hệ thống mới.
- **Live paid giảm từ 1,406 xuống 92:** 1,326 tin trả phí từ hệ thống cũ hết hạn cùng lúc trong 06–10/12/2026. Không phải doanh số giảm.

Chi tiết: [Từ điển chỉ số](08-tu-dien-chi-so.md#live-free--new-free-free-postings).

## 7. Revenue by job category

![Doanh thu theo danh mục](img/sp-5-revenue-category.jpg)

- Doanh thu xuất hoá đơn (chưa VAT) theo danh mục ngành nghề, so với cùng kỳ năm trước.
- **Cách chia (Estimated):** mỗi hoá đơn được chia đều cho các job post trong đơn hàng và danh mục của các job đó.
- **Unattributed:** phần doanh thu không gắn được vào danh mục nào.
- Nhãn bên phải:
  - **↑ / ↓ %**: tăng / giảm so với cùng kỳ năm trước;
  - **New**: năm trước không có doanh thu ở danh mục này.
- "job posts to date" là tổng số tin của danh mục tính đến hiện tại.
- Lưu ý: tổng trên chart đang thấp hơn tổng hoá đơn trên trang Invoices (đang chờ dev xác minh, mục S0 trong danh sách xác minh số liệu).
