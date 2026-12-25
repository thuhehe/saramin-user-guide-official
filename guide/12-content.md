# Content: Collections, Zones, Site navigation, Site footer, Policies, Notices & events, FAQ, Inquiries

Nhóm **Content** quản lý nội dung hiển thị trên trang người tìm việc (saramin.vn) và trang tuyển dụng: danh sách job, trang chiến dịch, menu, footer, trang chính sách, thông báo / sự kiện, FAQ và các yêu cầu khách gửi về.

> Ảnh chụp trên hệ thống thật ngày 25/12/2026. Email, tên người gửi và tên tài khoản Admin đã được làm mờ. Các màn hình sửa chỉ được mở để chụp, không có thay đổi nào được lưu.

**Quy tắc chung:**
- Phần lớn nội dung có 2–3 ngôn ngữ: VI, EN, KO.
- Thay đổi lên site sau **1–2 phút** kể từ khi lưu.
- Nút **Preview** mở bản xem trước trên site; **Cancel** bỏ thay đổi.

---

## 1. Collections

**Đường dẫn:** `/content/collections`. **Dùng để:** tạo danh sách job (hoặc công ty) đã lưu, dùng trong menu và Zones. Mỗi collection có địa chỉ công khai `saramin.vn/bo-suu-tap/{slug}`.

![Collections](img/ct-1-collections.jpg)

**Các cột:**
- Collection: tên + địa chỉ.
- Lists: Jobs hoặc Companies.
- Membership: cách chọn thành viên.
- Status.
- Last updated.

Hiện có 3 collection:

| Collection | Lists | Membership |
|---|---|---|
| MB Bank featured jobs | Jobs | **Pinned: 14** (chọn tay 14 job) |
| Korean companies | Jobs | **Filters: 2 · Newest first** (tìm theo 2 điều kiện, mới nhất trước) |
| MB Bank jobs | Jobs | **Filters: 1 · No saved order** |

![Sửa collection](img/ct-2-collection-edit.jpg)

**Màn hình sửa:**
- **Address:** slug, cố định sau khi publish.
- **Lists:** Jobs / Companies.
- **Membership:**
  - **Saved search:** tự lấy job khớp bộ lọc.
  - **Hand-picked:** chọn tay từng job, đúng thứ tự, không tự thêm.
  - Lists và Membership cố định sau khi tạo.
- **Name:** VI và EN, bắt buộc.
- **Description:** tối đa 500 ký tự.
- **Pinned items:** tìm job theo tên hoặc công ty để thêm, dùng mũi tên để sắp xếp, nút thùng rác để bỏ.

**Khung bên phải:**
- **Preview:** số job hiện tại. Dòng bị gắn cờ (job hết hạn / ẩn) không hiện trên site.
- **Actions:** dòng xanh *"Live on the public site"* kèm link công khai.
- **Timestamps.**

---

## 2. Zones

**Đường dẫn:** `/content/zones`. **Dùng để:** tạo trang chiến dịch tuyển dụng có thương hiệu riêng, địa chỉ `saramin.vn/khu-tuyen-dung/{slug}`.

![Zones](img/ct-3-zones.jpg)

| Zone | Lists | Banner | Status |
|---|---|---|---|
| MB Bank tuyển dụng (`/mb-bank`) | Job list: /mb-bank-jobs · Featured: /mb-bank-featured | Uploaded | Published |
| Korean Companies (NIPA) (`/nipa`) | Job list: /korean-companies · không có featured list (phần đó bị ẩn) | Uploaded | Published |

![Sửa zone](img/ct-4-zone-edit.jpg)

**Màn hình sửa:**
- **Address & title:**
  - address cố định sau khi tạo;
  - title VI / EN;
  - **Owner company:** không bắt buộc; dùng làm link website công ty dự phòng.
- **Topbar › Partner logo:** PNG / SVG nền trong, cao khoảng 30px, hiện cạnh logo Saramin.
- **Banner** (bắt buộc để publish):
  - tối đa nhiều slide, đổi slide mỗi 5 giây;
  - Desktop 1920 × 600 px, giữ chữ và logo trong 1260 px ở giữa;
  - Mobile 720 × 600 px (không bắt buộc);
  - Alt text;
  - Banner link: https://, dùng chung cho mọi slide.
- **Partners, Top block, Search bar, Featured jobs, Job list, Bottom block, Company link:** các khối của trang.

**Khung Page order** bên phải cho biết thứ tự các khối trên trang:
1. Topbar.
2. Banner.
3. Top block.
4. Search bar.
5. Featured jobs.
6. Job list.
7. Bottom block.
8. Company link.

**Actions:**
- **Unpublish:** gỡ trang khỏi site.
- **Archive:** lưu trữ.

---

## 3. Site navigation

**Đường dẫn:** `/content/navigation`. **Dùng để:** bật / tắt, sắp xếp các mục trong menu đầu trang (trang người tìm việc), menu NTD và các tab của Help center.

**Mỗi dòng có:**
- **Points at:** mục này dẫn tới đâu.
  - **Built-in:** trang có sẵn của hệ thống.
  - **Site page:** một trang cụ thể.
  - **Zone:** một trang Zones.
- **Visible / PC / Mobile:** bật / tắt toàn bộ, hoặc riêng trên máy tính / điện thoại.
- **Order:** mũi tên lên / xuống.
- **Menu ⋮.**
- Nút **New item** để thêm mục (trừ tab Help center).

### 3.1 Mega menu

![Mega menu](img/ct-5-nav-mega.jpg)

Menu chính trên trang người tìm việc. Dòng thông báo: *"4 of 16 rows are hidden from the site"*.

| Nhóm | Mục con | Trạng thái |
|---|---|---|
| **Jobs** | By location, By job role, By industry, HOT 100 | Hiện |
| **Korea** | — | Hiện |
| **Global** | — | Hiện |
| **Companies** | — | **Ẩn** |
| **Tools** | Create a CV, Gross ↔ Net calculator | Hiện |
| | Salary insights, Manage resumes | **Ẩn** |
| **Personality test** | Site page `/tools/personality-test` | Hiện |
| **MB Bank** | Zone `/zones/mb-bank` | Hiện |
| **NIPA** | Zone `/zones/nipa` | **Ẩn** |

### 3.2 Tool cards

![Tool cards](img/ct-6-nav-tools.jpg)

Các thẻ công cụ trong menu, mỗi thẻ có tiêu đề và một dòng mô tả:
- **Gross ↔ Net:** Convert gross and net pay.
- **CV builder:** Build a CV recruiters can read.
- **Saved jobs:** The jobs you bookmarked.
- **My applications:** Track where you applied.

Cả 4 đều đang hiện.

### 3.3 Support & MY

![Support & MY](img/ct-7-nav-support-my.jpg)

- **Support** (`/help`), mục con:
  - Help center;
  - Terms of service;
  - Privacy policy;
  - **Notices** (`/help/notices`);
  - **Events** (`/help/events`).
- **My** (`/my-profile`), mục con:
  - My applications;
  - Saved jobs;
  - Settings;
  - Events.

Notices và Events là 2 trang mới thêm cùng tính năng **Notices & events** (mục 6). Tất cả đang hiện.

### 3.4 Employer menu

![Employer menu](img/ct-8-nav-employer.jpg)

Menu trên trang tuyển dụng, tất cả đang hiện:
- Business home.
- Jobs.
- Talent pool.
- Candidates.
- Recruitment products.
- Employer sign in.
- Employer sign up.

### 3.5 Help center

![Help center](img/ct-9-nav-help.jpg)

Bật / tắt các tab của trang Help center. Tab này chỉ bật / tắt và đổi thứ tự được, không thêm mục mới.

- **How can we help?**
- **Notices/Events:**
  - Notice;
  - Events/Benefits: Ongoing events, Closed events, Announcement of winners, Event inquiries.
- **Terms & policies.**

Tất cả đang hiện.

---

## 4. Site footer

**Đường dẫn:** `/content/footer`. **Dùng để:** sửa footer chung của trang người tìm việc và trang tuyển dụng.

![Footer › Links](img/ct-10-footer-links.jpg)

### Links

Các link trên cùng của footer, từ trái sang phải. Mỗi link có:
- nhãn VI / EN / KO;
- URL VI / EN / KO (đường dẫn `/…` là trang trên site chính; link khác thì dán đầy đủ `https://`; để trống EN / KO thì dùng link VI);
- ô **Choose a page:** chọn nhanh một trang trong Policies;
- **Visible**, Order, nút xoá;
- **Add link**, **Reset**, **Save links**.

Hiện có 6 link:
1. Giới thiệu công ty.
2. Điều khoản dịch vụ.
3. Chính sách bảo mật.
4. Quy chế hoạt động sàn.
5. Giải quyết khiếu nại.
6. Trung tâm hỗ trợ.

![Footer › Info, Email & social, Copyright](img/ct-11-footer-info.jpg)

### Info

Các dòng chữ xám dưới link, soạn bằng trình soạn thảo, 3 ngôn ngữ:
- tổng đài chăm sóc khách hàng và giờ làm việc;
- địa chỉ văn phòng;
- số đăng ký kinh doanh;
- dòng "không dành cho người dùng tại EEA".

### Email & social

- **Email button text:** VI / EN / KO.
- **Email:** địa chỉ email, link `https://` hoặc đường dẫn `/…`. Hiện là `/help/email-inquiry`, tức nút mở form Email inquiries (mục 8).
- **Facebook / LinkedIn / YouTube URL:** để trống thì ẩn biểu tượng.

### Copyright

Dòng cuối footer, 3 ngôn ngữ.

Bấm **Save settings** để lưu phần Info, Email & social và Copyright.

---

## 5. Policies

**Đường dẫn:** `/content/pages`. **Dùng để:** quản lý các trang độc lập (Pages) và văn bản pháp lý có phiên bản (Legal documents).

### 5.1 Pages

![Policies › Pages](img/ct-12-policies-pages.jpg)

**Các cột:**
- Title: kèm ngôn ngữ đã có.
- Slug.
- **In Help:** có hiện trong Help center không.
- Published.
- Order.
- Updated.

| Trang | Slug | In Help |
|---|---|---|
| Điều khoản dịch vụ (*Legal document*) | terms-of-service | Shown |
| Chính sách bảo mật (*Legal document*) | privacy | Shown |
| Quy chế hoạt động (VI · EN · KO) | operating-regulations | Shown |
| Giải quyết khiếu nại | complaint-resolution | Shown |
| Giới thiệu công ty | about-us | Hidden |

Trang có nhãn **Legal document** không sửa nội dung ở đây mà sửa trong tab Legal documents.

### 5.2 Legal documents

![Policies › Legal documents](img/ct-13-policies-legal.jpg)

Gồm 2 nhóm: **Jobseeker policy** và **Company policy**. Company policy hiện chưa có văn bản nào.

| Văn bản (Jobseeker) | Phiên bản đang áp dụng | Áp dụng từ | Số phiên bản |
|---|---|---|---|
| Terms of use | VI 1.3 · EN 1.4 | 26/11/2026 13:23 | 11 |
| Privacy policy | VI 1.2 · EN 1.2 | 26/11/2026 13:34 | 8 |
| Data processing consent (apply) | VI / EN 0.0-PLACEHOLDER | 01/01/2026 | 4 |

- **Data processing consent (apply)** có nhãn *"Placeholder — no legal text loaded yet"*: chưa có nội dung pháp lý thật.
- Nhãn phiên bản màu cam (Terms of use) có vẻ báo VI và EN đang ở 2 số phiên bản khác nhau; màu xanh là 2 ngôn ngữ cùng phiên bản. **[Đang xác minh]**

![Danh sách phiên bản](img/ct-14-policy-versions.jpg)

**Bấm vào tên văn bản** để xem mọi phiên bản theo từng ngôn ngữ:
- Version, Heading, Published from, Status (Published / Superseded).
- Phiên bản đã publish **không bao giờ được sửa**. Muốn sửa thì tạo **New version**, để bản ghi "người dùng đã đồng ý phiên bản nào" luôn đúng.

---

## 6. Notices & events

**Đường dẫn:** `/content/notices`. **Dùng để:** đăng thông báo, trang sự kiện và thông báo người trúng giải trên Help center (`/help/notices`, `/help/events`).

![Notices & events](img/ct-15-notices.jpg)

**Các cột:**
- **Type:** Notice / Event / Winner announcement.
- **Filed under / Kind:** danh mục (với Notice) hoặc loại sự kiện (Regular / Prize event).
- **Shown to:** Jobseekers / Employers / Everyone.
- **Title:** kèm ngôn ngữ.
- **Winner announcement:** bài công bố người trúng giải gắn với sự kiện.
- **Pinned.**
- **Status.**
- **Published.**
- **Views:** lượt xem.

Hiện có 1 bản ghi: Event "Ứng tuyển việc làm Non-IT – Trúng ngay quà xịn". Chi tiết:
- Regular event, hiện cho Jobseekers;
- được ghim (Pinned);
- Published từ 22/12/2026;
- 81 lượt xem.

![Bộ lọc](img/ct-16-notices-filter.jpg)

**Filter:**
- Type.
- Status.
- Audience.
- Category.
- Event kind: All / Regular event / Prize event.

![Menu dòng](img/ct-17-notices-menu.jpg)

**Menu dòng:**
- Edit.
- Unpublish.
- Archive.
- Remove from the top: bỏ ghim.
- Delete.

![Sửa bản ghi](img/ct-18-notice-edit.jpg)

**Màn hình sửa:**
- **Type:** Notice / Event / Winner announcement. Cố định sau khi tạo. Event có ảnh và thời gian chạy; Notice được xếp vào danh mục.
- **Event kind:**
  - Regular event: không có người trúng giải.
  - Prize event: có 1 bài công bố người trúng giải.
- **Shown to:** "Everyone" hiện ở **cả** tab người tìm việc và tab NTD, không tạo tab thứ ba.
- **Pin to the top:** bản ghi ghim hiện đầu trang đầu tiên.
- **Event card:**
  - ảnh thẻ, tối thiểu 616 × 318;
  - **Runs from / Runs until:**
    - không nhập ngày = luôn chạy;
    - chỉ nhập ngày bắt đầu = chạy tới khi tắt;
    - nhập cả hai = chạy cố định, rời lưới sự kiện vào ngày sau ngày kết thúc.
- **Title & body:** ngôn ngữ nào đã điền thì phải có cả tiêu đề và nội dung.
- **Publication** (khung phải): Unpublish / Archive / Delete và Timestamps.

---

## 7. FAQ

**Đường dẫn:** `/content/faq`. Có 2 tab.

### 7.1 Company information

![FAQ › Company information](img/ct-19-faq-company.jpg)

Câu hỏi thường gặp hiện trên trang **Thông tin công ty** của NTD, ví dụ:
- vì sao cần xác thực doanh nghiệp;
- cần gửi giấy tờ gì;
- xem kết quả ở đâu.

Có **17 câu**: 11 Published, 6 Archived.

- Tab trạng thái: All / Published / Draft / Review / Archived.
- Kéo tay cầm ≡ hoặc dùng mũi tên để đổi thứ tự.
- Cột Languages: VI / EN / KO.

### 7.2 Help centre

![FAQ › Help centre](img/ct-20-faq-help.jpg)

Chia 2 đối tượng: **Jobseekers** và **Employers**.

**Categories** (cột trái): danh mục câu hỏi. Chọn một danh mục để sửa câu hỏi của nó; kéo để đổi thứ tự hiện chip.

- **Jobseekers:**
  - Tạo và quản lý hồ sơ (3);
  - Thông tin tài khoản, ID & mật khẩu (3);
  - Ứng tuyển & quản lý hồ sơ ứng tuyển (2);
  - Tìm kiếm & quản lý tin tuyển dụng (Draft, 0);
  - Đăng ký & huỷ tài khoản (2).
- **Employers:**
  - Đăng & quản lý tin tuyển dụng (4);
  - Dịch vụ trả phí & thanh toán (Draft, 0);
  - Kho ứng viên (1);
  - Thông tin tài khoản & doanh nghiệp, ID & mật khẩu (2);
  - Đăng ký & huỷ tài khoản (1);
  - Quản lý ứng viên & phỏng vấn (1);
  - Dịch vụ thành viên khác (Draft, 0).

**Recommended searches:** các chip gợi ý dưới ô tìm kiếm Help center, áp dụng cho cả 2 đối tượng. Hiện có: Tạo CV, Ứng tuyển, Tình trạng xem CV, Tài khoản.

**Danh sách câu hỏi** (bên phải):
- Question.
- Languages.
- Status.
- **Home block:** On = hiện ở khối câu hỏi trên trang chủ Help center.
- Updated.
- Order.

---

## 8. Email inquiries

**Đường dẫn:** `/content/inquiries`. **Dùng để:** xem các yêu cầu khách gửi từ form email trên site và cài đặt form.

![Email inquiries › List](img/ct-21-inquiries.jpg)

**List, các cột:**
- Sent.
- **Type:** Jobseeker / Company.
- **Reason:** lý do khách chọn.
- Title.
- Sender email.
- Sender type.
- File: có đính kèm hay không.
- **Status:** New / In progress / …
- **Reply:** Waiting for reply / Answered.

Tìm theo tiêu đề hoặc email; có Filter. Hiện có 4 yêu cầu.

![Email inquiries › Settings](img/ct-22-inquiries-settings.jpg)

**Settings:**
- **Receiving email:** mọi yêu cầu gửi về địa chỉ này, trừ khi lý do có địa chỉ riêng.
- **CC:** nhiều địa chỉ, cách nhau bằng dấu phẩy.
- **Terms page:** trang chính sách gắn vào ô đồng ý của form (đang là "Giải quyết khiếu nại").
- **Inquiry reasons:** danh sách lý do theo 2 nhóm. Mỗi lý do có tên VI / EN, thứ tự, Active, Receiving email riêng (nếu có).
  - **Jobseeker:**
    - Account & login support;
    - Profile & resume (có email nhận riêng);
    - Applications & application status;
    - Report a suspicious job posting;
    - Report employer misconduct;
    - Privacy & personal data;
    - Technical issue;
    - Events;
    - Feedback & suggestions.
  - **Company:**
    - Company registration & verification;
    - Posting job listings;
    - Services & pricing;
    - Payment & invoices;
    - Account management;
    - Partnership & advertising;
    - Technical issue;
    - Report a violation / complaint;
    - Events.

---

## 9. Product inquiries

**Đường dẫn:** `/content/product-inquiries`. **Dùng để:** xem yêu cầu mua hàng (Purchase Inquiry) NTD gửi từ các trang sản phẩm trên trang tuyển dụng: Talent Pool, Jobs posting, Recruit packages, …

![Product inquiries › List](img/ct-23-product-inquiries.jpg)

**List, các cột:**
- Sent.
- **Page:** trang khách gửi yêu cầu.
- **Product:** tên + mã sản phẩm.
- Price.
- Company.
- Contact.
- Email.
- Phone.
- Sender type.
- Status.

**Lọc:**
- Page.
- Status.
- Khoảng ngày.
- Tìm theo công ty / người liên hệ.

Hiện có 2 yêu cầu (14/12/2026, Jobs posting, gói Platinum 9,000,000 ₫).

![Product inquiries › Settings](img/ct-24-product-inquiries-settings.jpg)

**Settings (popup Purchase Inquiry):**
- **Consent text:** VI / EN / KO, tối đa 2000 ký tự. Để trống thì dùng câu mặc định của site.
- **Receiving emails:** tối đa 10 địa chỉ. Để trống thì gửi về Receiving email của Email inquiries › Settings.
