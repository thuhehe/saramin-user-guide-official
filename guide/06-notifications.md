# Notifications

**Đường dẫn:** Admin › Notifications. Gồm 5 trang:
- Automation rules
- Send manually
- Delivery history
- Message templates
- Zalo ZNS templates

**Dùng để:** cấu hình email / Zalo tự động gửi theo sự kiện, gửi thông báo thủ công và theo dõi lịch sử gửi.

## 1. Automation rules: quy tắc gửi tự động

![Automation rules](img/noti-1-automation-rules.jpg)

Mỗi dòng là một quy tắc: **khi sự kiện xảy ra thì gửi nội dung này qua kênh này**.

| Cột | Ý nghĩa |
|---|---|
| **Rule name** | Tên quy tắc. Mã như [JS 10], [CO 13] theo danh sách email đã thống nhất (JS: ứng viên, CO: công ty). |
| **Type** | Đối tượng nhận: Jobseeker, Company, Admin (nhân viên). |
| **Event** | Sự kiện kích hoạt (vd. ứng viên tạo CV đầu tiên, đơn bị thu hồi). |
| **Channels** | Kênh gửi (hiện tại là Email). |
| **Message** | Dùng template hay nhập trực tiếp. |
| **Active** | Đang bật hay tắt. |

- Lọc theo **Type** và **Duplicate active rules**, ô này để phát hiện 2 quy tắc cùng bật cho một sự kiện.
- **New rule:** tạo quy tắc mới.
- **⋮** trên từng dòng: **Edit**, **Deactivate** (tắt), **Delete**.
- Quy tắc đánh dấu **Required email** (vd. xác thực email, đặt lại mật khẩu) là email bắt buộc của hệ thống.

### Sửa một quy tắc

![Sửa quy tắc](img/noti-2-sua-rule.jpg)

**Trigger:**
- Rule name, Trigger event, Channels, Active, Type.
- Chọn sự kiện có đúng 1 template thì template được chọn tự động.
- Quy tắc mới mặc định **tắt**, cần bật Active để bắt đầu gửi.

**CC / BCC**, chọn một trong 3:
- dùng mặc định trong General settings;
- tự đặt cho quy tắc này;
- không CC / BCC.

**Message:**
- **Direct input** (tự nhập) hoặc **Use template**.
- Chọn banner đầu email.

**Preview** bên phải xem trước email, **Timestamps** cho biết lần tạo và sửa cuối. Bấm **Save** để lưu, **Cancel** để huỷ.

## 2. Send manually: gửi thủ công

![Send manually](img/noti-3-send-manually.jpg)

**Audience:**
- Channel: hiện chỉ Email.
- **Target**, chọn một trong 4:
  - All candidates;
  - All company users;
  - Specific members;
  - Imported list.
- CC / BCC: mỗi người nhận một email riêng; CC / BCC nhận một bản cho mỗi người nhận.
- **Force send:** bỏ qua lựa chọn nhận tin marketing của người nhận. Chỉ dùng cho thông báo khẩn hoặc bắt buộc.

**Message:**
- Direct input hoặc Use template; chọn banner.
- Nhập tiêu đề và nội dung cho **tiếng Việt, tiếng Anh, tiếng Hàn**.
- Bấm vào biến (vd. {{memberName}}, {{email}}) để chèn tên / email người nhận.
- **Preview** để xem trước, **Send** để gửi, **Reset** để xoá nội dung.

## 3. Delivery history: lịch sử gửi

![Delivery history](img/noti-4-delivery-history.jpg)

> Đã làm mờ địa chỉ người nhận và tên ứng viên trong tiêu đề email.

Mỗi dòng là một lần gửi:

| Cột | Ý nghĩa |
|---|---|
| **Queued at** | Thời điểm vào hàng đợi. |
| **Status** | **Queued:** đang chờ. **Sent:** đã gửi. **Failed:** lỗi. |
| **Source** | Gửi từ quy tắc tự động (Rule) hay gửi thủ công. |
| **Type** | Đối tượng nhận. |
| **Channel** | Kênh gửi. |
| **Recipient** | Người nhận. |
| **Subject** | Tiêu đề. |
| **Reason** | Lý do lỗi nếu có. |
| **Tries** | Số lần thử gửi. |

Tìm theo địa chỉ hoặc tiêu đề, dùng **Filter** để lọc. **⋮** để xem chi tiết.

## 4. Message templates: mẫu nội dung

![Message templates](img/noti-5-message-templates.jpg)

- Mẫu email dùng cho quy tắc tự động và gửi thủ công.
- Các cột:
  - Name, **Code** (mã kỹ thuật), Type, Channel;
  - Subject (EN);
  - **State**: Active hoặc Retired (ngừng dùng).
- Template **System** là email hệ thống.
- Trong tiêu đề / nội dung, phần {{...}} là biến được thay bằng dữ liệu thật khi gửi.
- **New template** để tạo mẫu mới; **⋮** để sửa hoặc ngừng dùng.

## 5. Zalo ZNS templates

![Zalo ZNS templates](img/noti-6-zalo-zns.jpg)

**Zalo connection:**
- trạng thái kết nối Zalo Official Account;
- token còn hạn đến khi nào, lần làm mới token gần nhất;
- **Re-authorise** để kết nối lại.

**Bảng hành động:**
- **Action:** việc cần gửi Zalo (vd. OTP đăng ký, OTP đăng nhập, OTP đặt lại mật khẩu, OTP xoá tài khoản).
- **Template ID:** mã template đã đăng ký trên Zalo. "Not configured" là chưa cấu hình.
- **Parameter mapping:** ghép tên tham số của hệ thống với tên tham số trong template Zalo (vd. otp → code).
  - Không ghép thì dùng tên gốc của template.
- **Enabled:** bật / tắt gửi.
- **Last updated:** lần sửa cuối.
- Sửa xong bấm **Save** trên dòng đó. **New action** để thêm hành động.
