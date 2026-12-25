# Users › Company users

**Đường dẫn:** Admin › Users › Company users (`/users/company-users`)

**Dùng để:** xem toàn bộ tài khoản đăng nhập của các công ty khách hàng (người dùng trang tuyển dụng), gửi lại thư mời, đổi vai trò, khoá hoặc xoá tài khoản.

> Ảnh chụp trên hệ thống thật. Tên và email người dùng đã được làm mờ.

## 1. Card tổng quan

![Danh sách Company users](img/cu-1-danh-sach.jpg)

| Card | Ý nghĩa (theo tooltip ⓘ) |
|---|---|
| **Seats** | Toàn bộ tài khoản đăng nhập (*all login users*). |
| **Active** | Đã vào được hệ thống và đang được bật (*onboarded and enabled*). |
| **Invited** | Đã được mời nhưng **chưa đặt mật khẩu** (*password not set yet*). |
| **Cancelled** | Thư mời bị huỷ trước khi người được mời đăng ký (*invite cancelled before sign-up*). |
| **Disabled** | Bị tắt quyền truy cập (*access switched off*). |
| **Companies** | Số công ty có ít nhất 1 tài khoản (*with at least one seat*). |
| **New this month** | Tài khoản tạo trong tháng này (*seats created this month*). |

**Vì sao Invited rất lớn (4,418 so với 60 Active)?** Khoảng 4,413 tài khoản là tài khoản NTD chuyển từ hệ thống cũ, chưa đặt mật khẩu mới trên hệ thống mới. Chỉ khoảng 5 là thư mời thật gửi trong hệ thống mới. Xem [Từ điển chỉ số › Company users](08-tu-dien-chi-so.md#9-users--company-users).

**Tab:**
- All.
- Active.
- Invited.
- Cancelled.
- Disabled.
- Deleted: tài khoản đã xoá, không tính vào Seats.

## 2. Danh sách

- **Group by company** (bật mặc định):
  - gom người dùng theo công ty;
  - mỗi nhóm hiện tên công ty, mã CO-…, số người dùng và số đang Invited.
- **Sort:**
  - mặc định Company A–Z;
  - trong mỗi công ty, Company Admin đứng trước, rồi theo tên.
- **Tìm kiếm:** theo tên, email hoặc công ty.
- **Export Excel.**

**Các cột:**
- **Member:** tên + email.
- **Role:** Company Admin hoặc vai trò do công ty tự tạo.
- **Status:** Invited, Active, … Dòng đỏ **(Invite expired)** nghĩa là thư mời đã hết hạn, cần gửi lại.
- **Email verified:** đã xác thực email hay chưa.
- **Last active.**
- **Joined.**

![Bộ lọc](img/cu-2-bo-loc.jpg)

**Filter:**
- Company.
- Role.
- Joined: khoảng ngày.

## 3. Menu trên mỗi dòng

![Menu dòng](img/cu-3-menu.jpg)

- **View detail:** mở trang công ty (CRM) ở tab **Users**.
- **Change role:** đổi vai trò của người dùng.
- **Resend invite:** gửi lại thư mời (dùng cho Invited / Invite expired).
- **Disable access:** tắt quyền đăng nhập.
- **Delete account:** xoá tài khoản.

## 4. Trang chi tiết (CRM › Company › tab Users)

![Tab Users của công ty](img/cu-4-chi-tiet-users-tab.jpg)

Bấm **View detail** sẽ mở hồ sơ công ty trong CRM, ở tab **Users**.

**Phần đầu:** thông tin công ty, gồm:
- tình trạng (Churn, Unverified, …);
- mã CO, CRM ID;
- mã số thuế, website;
- Tier, Customer since, Open jobs, Team, Job quota;
- Sales owner.

**Login users — who can sign in to the Company site:** tài khoản đăng nhập trang tuyển dụng của công ty. Các tài khoản này do HR Manager của khách hàng quản lý, có thể là người Sales chưa từng gặp.
- Có số "x active · y invited".
- Nút **Invite user** để mời thêm.

**Roles — what the customer's own users can do:** vai trò và quyền của người dùng phía khách hàng.
- **Company Admin** (nhãn *Super admin*):
  - luôn có mọi quyền;
  - chỉ đổi được tên;
  - không xoá được.
- **Add role:** tạo vai trò mới và tick quyền theo nhóm:
  - **Job posts:** View jobs, Post jobs, Edit jobs.
  - **Applications:** View applications & CVs, Manage applications.
  - **Resume search:** Search resumes, View / unlock resume detail.
  - **Company information:** Edit company information.
- Tick một quyền sẽ tự tick quyền cần có trước nó.
- Vai trò chỉ áp dụng trên trang của khách hàng (trang tuyển dụng), không ảnh hưởng tới Admin.
