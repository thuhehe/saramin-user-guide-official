# System › Master data

**Đường dẫn:** Admin › System › Master data (`/system/master-data`)

**Dùng để:** quản lý các danh mục dùng chung trên toàn hệ thống: ngành nghề, kỹ năng, cấp bậc, địa điểm…. Dữ liệu ở đây là các lựa chọn trong form đăng tin, hồ sơ ứng viên, bộ lọc tìm kiếm và dashboard.

## 1. Các tab danh mục

![Job taxonomy](img/md-1-job-taxonomy.jpg)

Các tab:
- **Job taxonomy:** ngành nghề / vai trò.
- Industries.
- Job levels.
- Job types.
- Contract types.
- Benefits.
- **Skills:** danh mục kỹ năng.
- **Missing skills:** kỹ năng có trong CV nhưng chưa có trong danh mục.
- **Ignored skills:** kỹ năng đã bỏ qua.
- Company highlights.
- Countries.
- Business forms.
- Job badges.
- Education levels.
- Language levels.
- Years of experience.
- Nationalities.
- Locations.

**Thao tác chung:**
- tìm theo mã hoặc tên;
- **Import / Export:** nhập / xuất file;
- **New:** thêm mới;
- **⋮** trên từng dòng: sửa / xoá;
- kéo biểu tượng ≡ hoặc dùng mũi tên ở cột **Order** để đổi thứ tự trong nhóm.

## 2. Job taxonomy

![Job taxonomy mở rộng](img/md-2-taxonomy-mo-rong.jpg)

**Các cột:**
- Name (VI)
- Name (EN)
- **Code:** mã dùng trong hệ thống.
- **Open jobs:** số tin đang mở thuộc danh mục.
- Suggested skills.

**Cách dùng:**
- Bấm **›** để mở nhóm con (vd. Phát triển IT & Dữ liệu → Nghề · Vị trí, Chuyên môn hóa, Tech stack…).
- "26/42 with jobs" là 26 trên 42 mục con đang có tin.
- Số **đỏ (0)** là danh mục không có tin nào đang mở.

**Liên quan IT / Non-IT:** nhóm **IT Development & Data** là căn cứ gắn nhãn Job IT và CV IT trên các dashboard và màn Recruitment.

## 3. Missing skills: bổ sung kỹ năng còn thiếu

![Missing skills](img/md-3-missing-skills.jpg)

- Danh sách kỹ năng xuất hiện trong CV thật nhưng chưa có trong danh mục, sắp theo số CV có kỹ năng đó.
- Dòng trông giống câu văn (không phải kỹ năng) được ẩn sẵn; bấm **Show them** để xem.

**Các cột:**
- **Skill in the CV:** kỹ năng ghi trong CV.
- **CVs:** số CV có kỹ năng này.
- **What to add:** thêm thành kỹ năng mới (New skill) hoặc gộp vào kỹ năng có sẵn.
- **Name (EN / VI):** tên tiếng Anh; bấm **+ Add Vietnamese name** để thêm tên tiếng Việt.
- **Type:** loại kỹ năng (vd. Professional skill).
- **Other spellings:** các cách viết khác sẽ được gộp chung.

**Xử lý:**
- **Approve:** đưa vào danh mục.
- **Ignore:** bỏ qua; chuyển sang tab Ignored skills.
- Chọn nhiều dòng rồi bấm **Approve (n)** / **Ignore (n)** ở trên để xử lý hàng loạt.
