# Dashboard › Ranking

**Đường dẫn:** Admin › Dashboards › Ranking (`/dashboards/ranking`)

**Dùng để:** xếp hạng nhân viên sales theo hoạt động bán hàng, xem doanh thu, đơn đặt hàng (PO) và mức hoàn thành KPI của từng người, từng team.

> Ảnh chụp trên hệ thống thật, kỳ 2026-12. Tên nhân viên đã được làm mờ.

Dòng mô tả dưới tiêu đề: *"Ranked by total sales activity (KPI calls: answered for 5s or more)"*. Nghĩa là bảng xếp theo **tổng hoạt động bán hàng**, và chỉ cuộc gọi **được nghe máy từ 5 giây trở lên** mới tính là cuộc gọi KPI.

## 1. Thanh công cụ

- **Day / Month / Range:** xem theo ngày, theo tháng hoặc một khoảng ngày tự chọn.
- **Ô chọn kỳ:** ví dụ `2026-12`.
- **All teams:** lọc theo team (HCM Sales Team 1, HCM Sales Team 2, …).
- **Enter KPI & Day off:** mở trang **KPI targets** để nhập chỉ tiêu và ngày nghỉ (xem mục 5).
- **Export CSV:** xuất bảng đang xem.
- Nút cột (biểu tượng ▥): ẩn / hiện cột.

Mỗi team có một dòng **All team** cộng tổng các thành viên.

## 2. Tab Business results

![Business results](img/rank-1-business-results.jpg)

| Cột | Ý nghĩa |
|---|---|
| **Day-offs** | Số ngày nghỉ trong kỳ (nhập ở KPI targets, có thể lẻ 0.5). |
| **KPI Rev** | Chỉ tiêu doanh thu được giao cho người đó trong kỳ (Revenue allocated ở KPI targets). |
| **Opportunities › Quantity** | Số cơ hội bán hàng (báo giá) trong kỳ. Ô **TOTAL** cho phép chọn xem theo từng loại / trạng thái cơ hội. |
| **Opportunities › Proposal amount** | Tổng giá trị đề xuất của các cơ hội đó. |
| **Billing revenue › Quantity** | Số hoá đơn đã xuất trong kỳ. |
| **Billing revenue › New customer** | Số hoá đơn cho **khách mới**. Có vẻ dùng cùng quy tắc với Companies: khách chưa có hoá đơn > 0 ₫ trong 12 tháng gần nhất **[Đang xác minh]**. |
| **Billing revenue › Rev** | Doanh thu đã xuất hoá đơn, chưa VAT. |
| **Billing revenue › Rev %** | Rev ÷ KPI Rev. Ví dụ 26,350,000 ÷ 98,656,433 = 26.71%. |

Định nghĩa chi tiết: [Từ điển chỉ số › Ranking](08-tu-dien-chi-so.md#7-dashboard--ranking).

## 3. Tab Purchase Order

![Purchase Order](img/rank-2-purchase-order.jpg)

- **Quantity:** số đơn đặt hàng (PO) của người đó trong kỳ.
- **Amount (excl. VAT):** tổng giá trị PO, chưa VAT.
- Ô **TOTAL**: chọn xem theo loại PO.
- Tháng 12/2026: tổng **16 PO / 174,710,000 ₫**.

**Lưu ý:** PO khác Billing revenue. PO là đơn đặt hàng; Billing revenue là hoá đơn đã xuất. Một người có thể có PO trong tháng nhưng hoá đơn xuất sau (hoặc ngược lại), nên hai số không nhất thiết bằng nhau.

## 4. Tab Process index

![Process index](img/rank-3-process-index.jpg)

Mỗi chỉ số hiện **thực tế / chỉ tiêu** và **%** hoàn thành. Nhãn **Member / Manager** cạnh tên cho biết vai trò trong team.

| Cột | Ý nghĩa |
|---|---|
| **Ranking index** | Thứ hạng, xếp theo **Total sales activity** (số tuyệt đối, cao nhất = 1). |
| **Day-offs** | Ngày nghỉ trong kỳ. |
| **Call** | Cuộc gọi KPI (được nghe máy ≥ 5 giây) / chỉ tiêu. |
| **Talk (minutes)** | Số phút đàm thoại / chỉ tiêu. |
| **Social chat** | Số cuộc chat qua mạng xã hội / chỉ tiêu. |
| **Meeting** | Số buổi gặp khách / chỉ tiêu tháng. |
| **Total sales activity** | Tổng hoạt động / chỉ tiêu. |

**Cách tính chỉ tiêu:** Calls, Talk, Social chat = định mức mỗi ngày × số ngày làm việc thực tế (ngày làm việc của tháng − ngày nghỉ). Meeting tính theo tháng.

Ví dụ tháng 12/2026 có 23 ngày làm việc, người nghỉ 2 ngày → 21 ngày: Call 30 × 21 = 630; Talk 30 × 21 = 630; Social chat 15 × 21 = 315; Meeting 2.

**Màu ô %:** xanh = đạt hoặc gần đạt; vàng = trung bình; đỏ = thấp.

**[Đang xác minh] Total sales activity:** theo số trên màn hình:
- thực tế = Call + Social chat + Meeting × 10 (vd. 676 + 81 + 9 × 10 = 847);
- chỉ tiêu = chỉ tiêu Call + chỉ tiêu Social chat (vd. 630 + 315 = 945), không có Meeting.

Talk (minutes) không nằm trong tổng. Chờ dev xác nhận công thức và việc chỉ tiêu không cộng Meeting.

## 5. KPI targets (nút Enter KPI & Day off)

![KPI targets](img/rank-4-kpi-targets.jpg)

**Chọn:** Month và Team.

**Rates (định mức):**
- Work day: số ngày làm việc của tháng.
- Calls / day: 30.
- Talk minutes / day: 30.
- Social chats / day: 15.
- Meetings / month: 2.

**Totals › Team commitment (VND / month):** chỉ tiêu doanh thu cam kết của cả team. Phải chọn một team mới nhập được. *Allocated* = tổng chỉ tiêu doanh thu đã chia cho từng người bên dưới.

**Per salesperson:**
- Working days.
- Days off.
- Days worked (= Working days − Days off).
- Calls, Talk (min), Chats, Meetings: chỉ tiêu tự tính từ định mức.
- Revenue allocated: chỉ tiêu doanh thu cá nhân, chính là **KPI Rev** ở tab Business results.

Bấm **Save** để lưu. Người có Working days = N/A là chưa được nhập cho tháng đó và sẽ không có chỉ tiêu.
