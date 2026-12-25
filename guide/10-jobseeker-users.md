# Users › Jobseeker users

**Đường dẫn:** Admin › Users › Jobseeker users (`/users/jobseeker-users`)

**Dùng để:** tra cứu tài khoản người tìm việc, xem trạng thái và cách đăng nhập, gửi link đặt lại mật khẩu, khoá hoặc xoá tài khoản.

> Ảnh chụp trên hệ thống thật. Tên, email và số điện thoại đã được làm mờ.

## 1. Card tổng quan và danh sách

![Danh sách Jobseeker users](img/js-1-danh-sach.jpg)

Rê chuột vào ⓘ trên mỗi card để xem giải thích.

| Card | Ý nghĩa (theo tooltip) |
|---|---|
| **Accounts** | Toàn bộ tài khoản từ trước tới nay (*all time*). |
| **Active** | Tài khoản đăng nhập được (*can sign in*). |
| **Inactive** | Tài khoản **chưa kích hoạt** (*not activated yet*). Chủ yếu là tài khoản chuyển từ hệ thống cũ và chưa đăng nhập lại; một phần là tài khoản HQ tạo nhưng người dùng chưa mở thư mời. |
| **Deactivated** | Tài khoản bị HQ khoá (*blocked by HQ*). |
| **New this month** | Tài khoản tạo trong tháng này (*joined this month*). |

**Lưu ý:** "Inactive" ở đây **không** có nghĩa là "lâu không hoạt động". Đây chính là nhóm "Unverified" trên Dashboard Service. Xem [Từ điển chỉ số › Jobseeker users](08-tu-dien-chi-so.md#8-users--jobseeker-users).

**Tab:** All, Active, Deactivated, Deleted, Inactive.

**Thanh công cụ:**
- Tìm theo tên, email hoặc số điện thoại.
- Lọc theo cách đăng nhập (All sign-in methods: Email, Google, Facebook, LinkedIn, Apple).
- Lọc theo khoảng ngày tham gia.
- Sort.
- Export Excel.

**Các cột:**
- Jobseeker.
- Email.
- Verified number: số điện thoại đã xác thực.
- Legacy phone: số điện thoại từ hệ thống cũ.
- Sign-in methods.
- CVs: số CV.
- Applied: số đơn đã nộp.
- Status.
- Joined.
- Last activity.

## 2. Menu trên mỗi dòng

![Menu dòng](img/js-2-menu.jpg)

- **View detail:** mở trang chi tiết.
- **Deactivate:** khoá tài khoản. Người dùng không đăng nhập được nữa.

## 3. Trang chi tiết

![Chi tiết (phần trên)](img/js-3-chi-tiet-a.jpg)

**Đầu trang:** tên, email và trạng thái, cùng 3 nút:
- **Send password reset:** gửi email đặt lại mật khẩu.
- **Deactivate:** khoá tài khoản.
- **Delete:** xoá tài khoản.

**Joined / Last activity:** ngày tham gia và lần hoạt động gần nhất.

**Profile information** (sửa được bằng nút Edit):
- Full name.
- Email (login).
- Phone.
- Gender.
- Date of birth.
- Nationality.
- Current location.
- Photo.

**Work preference** (sửa được):
- Job category › Job role.
- Location.
- Industry.
- Contract type.
- Monthly salary.
- Total work experience.
- Highest education.

![Chi tiết (phần dưới)](img/js-4-chi-tiet-b.jpg)

**Account status:** trạng thái tài khoản hiện tại.

**Marketing consent:** đồng ý nhận email / SMS quảng cáo, kèm lần cập nhật gần nhất và nguồn cập nhật.

**CVs / resumes:** các CV của người dùng, gồm:
- CV status;
- có bật tìm kiếm CV (CV search) hay không;
- số đơn đã nộp bằng CV đó;
- ngày thêm.

**Blocked employers (x / 50):** các NTD mà người dùng đã chặn, tối đa 50.

**Applications:** các đơn đã nộp, gồm job, công ty, giai đoạn (stage) và ngày nộp.

**Talent Pool unlocks:** các lần NTD mở khoá CV của người này.
- Tab All / Active / Expired.
- Cột: công ty, CV, người mở, thời điểm mở, hạn xem, trạng thái.
