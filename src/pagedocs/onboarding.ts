import type { PageDoc } from '../docs'

/* Viết 10/12/2026 từ "Onboarding ứng viên: toàn bộ luồng" (bản 10/12/2026, ảnh STG)
   và bộ ảnh gốc anh-goc-onboarding-stg.zip. File nguồn để ở _source-files/ (không commit).

   Ảnh: public/shots/onboarding/, cắt từ ảnh STG. Đã làm mờ tên, email, SĐT của tài khoản
   test (17-cv-tu-tao) và phần đầu CV mẫu trong khung xem trước (03-tai-cv). Ảnh banner
   (21) cắt bỏ thẻ CV bên dưới, vì ảnh gốc chụp đúng lúc lỗi "đã có CV mà banner vẫn hiện".

   Cố ý KHÔNG đưa lên trang (là việc của spec / ticket, không phải hướng dẫn):
   - So sánh với Saramin KR (mục 12 của tài liệu nguồn) và danh sách ticket (mục 13).
   - Ai chốt, ngày chốt (phương án B 03/12, phương án A 08/12, "không đổi file" 08/12).
   - Epic [Đọc CV] chọn kỹ năng theo loại (S3, chấm điểm, ảnh 15): đang làm, chưa chạy.
     Khi chạy thì thay danh sách kỹ năng ở §9.
   - Lỗi banner Get onboard vẫn hiện sau khi ứng viên tự tạo CV: đang sửa.
   - Mục 11 nguồn (Admin và phần liên quan): Missing skills đã đưa vào §9; các dòng khác
     là task đang làm.

   Chưa đối chiếu code (máy này không có SARAMIN_BUILD).

   10/12/2026: wizard mới không còn câu "hiện có N việc phù hợp" ở bước 3, 4. Đã xoá trang
   Onboarding job count (matching.ts), dòng của nó trong bảng tổng quan Matching, và rule
   "Con số onboarding và trang tìm việc" (rules.ts, rules-detail.ts). Đừng thêm lại. */

export const ONBOARDING_PAGE_DOCS: Record<string, PageDoc> = {
  'jobseeker-onboarding': {
    story:
      'Là người đọc tài liệu này, tôi muốn đi một mạch **từ lúc ứng viên đăng ký xong tới CV đầu tiên của họ**: mỗi màn hỏi gì, hệ thống làm gì với câu trả lời và với file CV, và **khi nào Onboarding coi là xong**.',
    blocks: [
      /* ── §1 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§1 · Tóm lại' },
      {
        kind: 'table',
        note: 'Đọc hết bảng này là đủ hình dung cả luồng. Các mục dưới đi đúng thứ tự ứng viên gặp.',
        cols: ['Bước', 'Hệ thống làm gì', 'Ra cái gì', 'Đọc chi tiết ở'],
        rows: [
          ['Vào Onboarding', 'Đưa ứng viên **chưa có CV** vào luồng ngay sau khi đăng ký, hoặc ở lần đăng nhập sau', 'Màn mở đầu, rồi màn câu hỏi đầu', '§2, §3'],
          ['Câu hỏi đầu', 'Hỏi *“Bạn có file CV không?”*', '**Luồng tải CV** hoặc **luồng tự điền**', '§3'],
          ['Tải và đọc CV (chỉ luồng tải CV)', 'AI đọc file, lần lượt 6 mục', 'Gợi ý cho bước 1, 2 · biết bước 3, 4 có phải hỏi không', '§4, §5'],
          ['Bước 1–5', 'Hỏi mong muốn công việc, khu vực, kinh nghiệm, học vấn, lương', 'Câu trả lời để tạo CV và gợi ý job', '§6, §7, §8'],
          ['Tự tạo CV', 'Tạo **Saramin CV đầu tiên** từ câu trả lời, cộng dữ liệu đọc từ file nếu có', 'CV chính, **ứng tuyển được ngay**', '§9'],
          ['Trang Recommend job', 'Gợi ý job theo câu trả lời; lần đầu bấm job thì nhắc hoàn thiện CV', 'Màn cuối của Onboarding, chỉ xem 1 lần', '§10'],
          ['Sau Onboarding', 'Chặn vào lại khi đã có CV; mời làm tiếp khi chưa có', 'Alert hoặc banner', '§11'],
        ],
      },
      { kind: 'diagram', id: 'onboarding' },

      /* ── §2 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§2 · Ai được đưa vào Onboarding' },
      {
        kind: 'table',
        cols: ['Ứng viên', 'Kết quả'],
        rows: [
          ['Mới đăng ký', 'Vào Onboarding ngay'],
          ['Tài khoản cũ, **chưa có CV**, chưa làm Onboarding', 'Lần đăng nhập tới vào Onboarding'],
          ['Tài khoản cũ, **đã có CV** (bất kỳ CV nào trong thư viện), chưa làm Onboarding', 'Không vào. Mở link Onboarding thì hiện alert *“Bạn đã hoàn tất Onboarding”*, bấm OK về trang chủ ứng viên; tài khoản được đánh dấu đã xong'],
          ['Đã xong Onboarding **bản cũ** nhưng chưa có CV', 'Giữ như cũ: **không** tự tạo CV, không hiện popup'],
        ],
      },
      {
        kind: 'list',
        heading: 'Khi nào Onboarding coi là xong',
        items: [
          '**Có CV đầu tiên là xong**, bằng bất kỳ cách nào: đi hết bước 5 (CV tự tạo), tự tạo Saramin CV ở trang CV, hoặc tải file lên thư viện CV.',
          'Từ lúc đó **không còn lối vào Onboarding** (§11).',
        ],
      },

      /* ── §3 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§3 · Màn mở đầu và câu hỏi đầu', path: '/welcome' },
      {
        kind: 'shot',
        src: '/shots/onboarding/01-man-mo-dau.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Màn mở đầu *“Chỉ 1 phút nhập thông tin đơn giản…”*. Hiện khi ứng viên vào Onboarding, **tự chuyển** sang câu hỏi đầu sau giây lát. Giống nhau ở cả hai luồng.',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/02-cau-hoi-dau.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Câu hỏi đầu *“Bạn có file CV không?”*. **Có, tải file CV lên** → trang tải CV (§4). **Không có file CV** → bước 1, hỏi đủ 5 bước, không có gợi ý (§6).',
      },

      /* ── §4 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§4 · Tải CV (chỉ luồng tải CV)' },
      {
        kind: 'shot',
        src: '/shots/onboarding/03-tai-cv.png',
        size: 'md',
        where: 'Jobseeker site',
        caption: 'Đã chọn một file PDF: một dòng file (tên, dung lượng, **Đổi file**, **✕**) và khung **xem trước**. Ô đồng ý đã tick nên nút **Tải lên và tiếp tục** bật.',
        note: 'Phần đầu CV mẫu trong khung xem trước đã làm mờ.',
      },
      {
        kind: 'table',
        cols: ['Thành phần', 'Quy tắc'],
        rows: [
          ['Số file', '**1 file**, chỉ CV / Resume. Chọn file thứ hai thì **thay** file cũ'],
          ['Định dạng, dung lượng', 'PDF / DOC / DOCX, tối đa **10MB**. Sai định dạng hoặc quá dung lượng: báo lỗi dưới khung, không tải lên'],
          ['File .doc (Word cũ)', 'Không xem trước được, hiện *“Không xem trước được file này”*. Vẫn tải lên và đọc bình thường'],
          ['Ô đồng ý cho AI đọc CV', '**Bắt buộc**, mặc định chưa tick'],
          ['Nút **Tải lên và tiếp tục**', 'Tắt khi chưa có file **hoặc** chưa tick đồng ý'],
          ['Link *Tôi không có file CV → tự điền*', 'Sang bước 1, luồng tự điền'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/04-file-doc.png',
        size: 'md',
        where: 'Jobseeker site',
        caption: 'File .doc: không có xem trước, nhưng vẫn tải lên được khi đã tick ô đồng ý.',
      },
      {
        kind: 'list',
        heading: 'File gốc đi đâu',
        items: [
          '**Không** vào thư viện CV, không dùng để ứng tuyển, không đính kèm vào Saramin CV. File đính kèm chỉ chọn lúc ứng tuyển.',
          '**Tự xoá sau 7 ngày.**',
          'Vì file gốc không phải một CV trong thư viện, **tải file ở đây không làm Onboarding xong**. Chỉ xong khi đi hết bước 5.',
        ],
      },

      /* ── §5 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§5 · Đọc CV' },
      {
        kind: 'shot',
        src: '/shots/onboarding/05-doc-cv-xong.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Trang đọc CV khi đã đọc xong: đủ 6 mục, đều *Đã tìm thấy*. Đây là **một màn trong luồng, không phải popup**; thường mất 10–30 giây.',
      },
      {
        kind: 'p',
        text: '6 mục được đọc **lần lượt**. Mục đang đọc có vòng xoay; đọc xong thì hiện xanh *Đã tìm thấy* hoặc đỏ *Không tìm thấy*. **Mục đỏ không chặn luồng**, nó chỉ quyết định bước nào phải hỏi thêm. Đọc xong cả 6 mục, màn giữ khoảng 1 giây rồi **tự sang bước 1**.',
      },
      {
        kind: 'table',
        heading: '5a · Mỗi mục xanh khi nào, đỏ thì sao',
        cols: ['Mục', 'Xanh khi', 'Đỏ khi', 'Ảnh hưởng'],
        rows: [
          ['Tải file', 'File hợp lệ, đọc được chữ', 'Ảnh scan không đọc được, file không phải CV…', 'Đỏ: xử lý như đọc lỗi (5c)'],
          ['Thông tin cơ bản', '**Luôn xanh** khi đọc xong (các trường đều không bắt buộc)', '–', 'Không hỏi thêm'],
          ['Kinh nghiệm làm việc', 'Có ít nhất 1 dòng đủ **công ty + ngày bắt đầu + (ngày kết thúc hoặc đang làm)**', 'Không dòng nào đủ', 'Xanh: bỏ qua bước 3. Đỏ: hỏi bước 3'],
          ['Học vấn', 'Có ít nhất 1 dòng đủ **trình độ + tên trường**', 'Không dòng nào đủ', 'Xanh: bỏ qua bước 4. Đỏ: hỏi bước 4'],
          ['Kỹ năng', 'Lưu được ít nhất 1 kỹ năng vào CV', 'Không lưu được kỹ năng nào', 'Không hỏi thêm'],
          ['Mong muốn công việc', 'Gợi ý được ít nhất 1 vị trí hoặc 1 khu vực', 'Không gợi ý được gì', 'Đỏ: bước 1, 2 không có dòng gợi ý'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/06-doc-cv-thieu-kinh-nghiem.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'CV không có dòng kinh nghiệm nào đủ công ty + thời gian: mục *Kinh nghiệm làm việc* đỏ. Luồng vẫn đi tiếp, và bước 3 sẽ hiện.',
      },
      {
        kind: 'table',
        heading: '5b · Kết quả đọc quyết định bước 3, 4',
        note: 'Bước 1, 2, 5 **luôn hỏi**. Thanh tiến trình đếm theo số bước thật sự hiện: bỏ cả bước 3, 4 thì là 1/3, 2/3, 3/3. Bấm **Quay lại** ở bước ngay sau một bước bị bỏ qua thì về bước gần nhất có hiện (đang ở bước 5, bỏ qua 3 và 4 → về bước 2).',
        cols: ['Kinh nghiệm', 'Học vấn', 'Bước 3', 'Bước 4'],
        rows: [
          ['Xanh', 'Xanh', 'Bỏ qua', 'Bỏ qua'],
          ['Đỏ', 'Xanh', 'Hiện', 'Bỏ qua'],
          ['Xanh', 'Đỏ', 'Bỏ qua', 'Hiện'],
          ['Đỏ', 'Đỏ', 'Hiện', 'Hiện'],
        ],
      },
      {
        kind: 'table',
        heading: '5c · Khi đọc không xong',
        cols: ['Trường hợp', 'Kết quả'],
        rows: [
          ['File không đọc được, hoặc AI lỗi', 'Màn *“Không đọc được file của bạn”* + nút **Tiếp tục** (không tự chuyển) → bước 1, hỏi đủ 5 bước, không gợi ý'],
          ['Đọc quá **90 giây**', 'Xử lý như đọc lỗi'],
          ['Ứng viên đã dùng hết **10 lượt** đọc CV trong ngày', 'Không đọc file. Cùng màn *“Không đọc được file của bạn”*, thêm dòng báo đã hết lượt hôm nay + nút **Tiếp tục** → bước 1, hỏi đủ 5 bước, không gợi ý'],
          ['Bấm **Huỷ và tự điền**', 'Dừng đọc → bước 1, hỏi đủ 5 bước. Dữ liệu đã đọc **không được giữ**'],
          ['Đóng tab hoặc thoát', 'Lần sau vào lại từ màn câu hỏi đầu'],
          ['Muốn đổi sang file khác sau khi đã đọc', '**Không làm được giữa luồng.** Dùng *Huỷ và tự điền*, hoặc sau Onboarding sửa trên Saramin CV / dùng *Đọc CV* trong thư viện CV'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/07-khong-doc-duoc.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Màn *Không đọc được file* (bản tiếng Anh), trường hợp đã hết lượt đọc CV trong ngày.',
      },

      /* ── §6 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§6 · Bước 1 · Mong muốn công việc và bước 2 · Khu vực' },
      {
        kind: 'shot',
        src: '/shots/onboarding/08-buoc1-goi-y.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Bước 1, luồng tải CV: các ô **để trống**, dòng *Gợi ý dựa trên CV của bạn* nằm dưới ô Vị trí công việc. Nút Tiếp tục tắt vì trường bắt buộc còn trống.',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/09-buoc1-da-chon.png',
        size: 'md',
        where: 'Jobseeker site',
        caption: 'Đã bấm 2 gợi ý: chúng được thêm vào ô Vị trí công việc, còn gợi ý thì chuyển xám, có ✓.',
      },
      {
        kind: 'table',
        cols: ['Trường', 'Bắt buộc', 'Chọn tối đa', 'Gợi ý từ CV (luồng tải CV)'],
        rows: [
          ['Vị trí công việc', 'Có', '5', 'Tối đa 5, lấy từ chức danh các dòng kinh nghiệm, quy về danh mục vị trí'],
          ['Lĩnh vực', '**Không** (có ô *Tôi sẵn sàng làm việc ở mọi lĩnh vực*)', '3', '**Không gợi ý**: CV thường chỉ có tên công ty, không đủ để suy ra lĩnh vực'],
          ['Hình thức làm việc', 'Có', '3', '**Không gợi ý, không chọn sẵn**: CV không cho biết ứng viên muốn hình thức nào'],
          ['Khu vực (bước 2)', 'Có, ít nhất 1 (hoặc ô *Tôi sẵn sàng làm việc ở mọi địa điểm*)', '3', 'Tối đa 2, theo thứ tự: **địa chỉ ứng viên → nơi làm của công việc gần nhất → công việc trước đó**. Không suy từ tên trường hay tên công ty'],
        ],
      },
      {
        kind: 'list',
        heading: '6a · Gợi ý từ CV',
        items: [
          '**Gợi ý không được điền sẵn vào ô.** Bước 1, 2 hỏi điều ứng viên **muốn làm sắp tới**, còn CV chỉ cho biết những gì đã làm.',
          'Bấm *+ …* để thêm một gợi ý. Bỏ giá trị đó khỏi ô thì gợi ý bấm lại được.',
          '**Ứng viên không tự chọn thì không lưu giá trị nào.**',
          'Gợi ý không quy được về danh mục thì không hiện. Trường không có gợi ý nào thì không có dòng gợi ý.',
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/10-buoc2-goi-y.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Bước 2, luồng tải CV: gợi ý *+ Hà Nội* lấy từ CV. Chưa chọn khu vực nào nên Tiếp tục tắt.',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/11-buoc2-moi-dia-diem.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Tick *Tôi sẵn sàng làm việc ở mọi địa điểm*: khu vực đã chọn chỉ còn *Tất cả nơi làm việc*, Tiếp tục bật.',
      },
      {
        kind: 'list',
        heading: '6b · Ô “mọi lĩnh vực” và “mọi địa điểm”',
        items: [
          'Tick thì Lĩnh vực hiện *Tất cả lĩnh vực*, Khu vực chỉ còn *Tất cả nơi làm việc*. Giá trị đã chọn trước đó bị thay.',
          'Chọn một giá trị cụ thể (kể cả bấm gợi ý) thì ô tự **bỏ tick**. Khi đang tick, gợi ý và danh sách tỉnh **vẫn bấm được**.',
          '*Mọi địa điểm* tính là đã điền Khu vực, và không tính vào giới hạn 3.',
          'Gợi ý job (trang Recommend job, email Job alert) **không lọc** theo khu vực / lĩnh vực đã chọn “mọi”.',
          'Nhà tuyển dụng lọc Talent pool theo khu vực / lĩnh vực mong muốn: ứng viên chọn “mọi” **vẫn hiện**, vì khớp mọi giá trị.',
        ],
      },
      {
        kind: 'p',
        text: 'Ở mọi bước, trường bắt buộc còn trống thì **nút Tiếp tục tắt**. Không có thông báo lỗi đỏ.',
      },

      /* ── §7 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§7 · Bước 3 · Kinh nghiệm và bước 4 · Học vấn' },
      {
        kind: 'p',
        text: 'Luồng tự điền luôn hỏi hai bước này. Luồng tải CV chỉ hỏi bước nào CV còn thiếu (§5, bảng 5b).',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/12-buoc3-fresher.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Chọn *Chưa, tôi là fresher*: hiện ghi chú có thể bổ sung kinh nghiệm thực tập vào CV sau, Tiếp tục bật.',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/13-buoc3-co-kinh-nghiem.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Chọn *Có, tôi đã có kinh nghiệm*, tick *Tôi đang làm việc tại đây*: ngày kết thúc khoá, hiện *Hiện tại*.',
      },
      {
        kind: 'table',
        heading: '7a · Bước 3 · Kinh nghiệm',
        cols: ['Trường', 'Hiện khi', 'Bắt buộc', 'Ghi chú'],
        rows: [
          ['Bạn đã có kinh nghiệm làm việc chưa?', 'Luôn', 'Có', 'Chọn fresher thì sang thẳng bước 4. Lựa chọn fresher **được lưu** và dùng cho checklist ở §10'],
          ['Tổng số năm kinh nghiệm', 'Chọn *Có*', 'Có', '2 ô **năm** và **tháng**'],
          ['Công ty gần nhất', 'Chọn *Có*', 'Có', 'Nhập tay'],
          ['Tôi đang làm việc tại đây', 'Chọn *Có*', 'Không', 'Tick thì khoá ngày kết thúc'],
          ['Ngày bắt đầu (MM/YYYY)', 'Chọn *Có*', 'Có', 'Không sau tháng hiện tại'],
          ['Ngày kết thúc (MM/YYYY)', 'Chọn *Có*, không tick đang làm', 'Có', 'Không trước ngày bắt đầu, không sau tháng hiện tại'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/14-buoc3-3-tren-4.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Luồng tải CV, CV không có kinh nghiệm nhưng có học vấn: bước 3 hiện với thanh **3/4**.',
        note: 'Hệ thống **không tự đánh dấu fresher** khi CV không có kinh nghiệm. Ứng viên tự chọn nếu đúng.',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/15-buoc4-hoc-van.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Bước 4: **Trình độ học vấn cao nhất** (danh sách THPT, Trung cấp, Cao đẳng, Đại học, Thạc sĩ, Tiến sĩ…) và **Tên trường** (nhập tay, tối đa 200 ký tự). Cả hai bắt buộc.',
        note: 'Bước 4 không hỏi chuyên ngành.',
      },

      /* ── §8 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§8 · Bước 5 · Lương mong muốn' },
      {
        kind: 'shot',
        src: '/shots/onboarding/16-buoc5-luong.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Bước 5 luôn hỏi. Nhập lương theo VND hoặc USD; tick **Thương lượng** thì ô lương khoá. Ảnh ở luồng tải CV đã bỏ qua bước 3, 4 nên thanh là 3/3.',
      },
      {
        kind: 'p',
        text: 'Bấm Tiếp tục ở bước 5 là lúc **duy nhất** câu trả lời được lưu và CV được tạo (§9). Trước đó không có bước nào được lưu dở.',
      },

      /* ── §9 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§9 · Tự tạo CV đầu tiên' },
      {
        kind: 'list',
        items: [
          'Xong bước 5, hệ thống tạo **CV đầu tiên** của ứng viên, là một **Saramin CV**. Tên CV đặt tự động như khi tạo Saramin CV bằng tay.',
          'CV này **tự là CV chính** và **ứng tuyển được ngay**. Để ứng tuyển, CV chỉ cần ít nhất 1 dòng Học vấn và 1 dòng Kinh nghiệm; ứng viên chọn fresher thì không cần Kinh nghiệm.',
          '**Không bắt buộc** giới tính, ngày sinh, quốc tịch, tình trạng hôn nhân, chuyên ngành.',
          'Ứng viên được chuyển thẳng tới trang Recommend job (§10). Lúc này **chưa hiện popup** nào.',
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/17-cv-tu-tao.png',
        size: 'md',
        where: 'Jobseeker site',
        caption: 'Saramin CV tạo sau Onboarding của một tài khoản test chọn fresher: tên CV kết thúc bằng *“– Chưa có kinh nghiệm”*, 1 dòng Học vấn, *Tổng kinh nghiệm 0 tháng*, chưa có dòng Kinh nghiệm.',
        note: 'Tên, email, số điện thoại của tài khoản test đã làm mờ.',
      },
      {
        kind: 'table',
        heading: '9a · Luồng tự điền: câu trả lời vào đâu trên CV',
        cols: ['Câu trả lời', 'Vào CV'],
        rows: [
          ['Vị trí, lĩnh vực (hoặc mọi lĩnh vực), hình thức, khu vực (hoặc mọi địa điểm), lương', 'Điều kiện làm việc mong muốn (work preference)'],
          ['Kinh nghiệm (chọn *Có*)', '1 dòng Kinh nghiệm: công ty, từ, đến / đang làm, **Chức danh để trống**. Tổng kinh nghiệm lấy năm + tháng đã nhập'],
          ['Fresher', 'Không tạo dòng Kinh nghiệm'],
          ['Học vấn', '1 dòng Học vấn: trình độ, tên trường, **Chuyên ngành để trống**'],
        ],
      },
      {
        kind: 'list',
        items: [
          '**Chức danh và Chuyên ngành để trống vẫn ứng tuyển được**, và mở CV xem không báo lỗi. Chỉ khi ứng viên sửa dòng đó và bấm Lưu thì mới bị nhắc điền.',
          'Vì sao không lấy vị trí ở bước 1 làm Chức danh? Bước 1 là việc ứng viên **muốn làm**, không phải chức danh họ **đã làm**.',
        ],
      },
      {
        kind: 'table',
        heading: '9b · Luồng tải CV: dữ liệu lấy từ file',
        note: 'Câu trả lời ở các bước vẫn vào CV như bảng 9a. Bảng này là phần **thêm** từ file.',
        cols: ['Phần', 'Lấy gì', 'Ghi chú'],
        rows: [
          ['Họ tên, email, SĐT', '**Không ghi đè**', 'Giữ dữ liệu đã nhập và xác thực lúc đăng ký'],
          ['Ngày sinh, giới tính', 'Chỉ khi **tài khoản chưa có** (ví dụ đăng ký qua Google / Facebook)', 'Cập nhật vào Profile và CV. Ngày sinh chỉ lấy khi đủ ngày-tháng-năm; giới tính chỉ khi CV ghi rõ Nam / Nữ'],
          ['Kinh nghiệm', '**Mọi** dòng đủ công ty + ngày bắt đầu + (ngày kết thúc hoặc đang làm). Lấy thêm chức danh, mô tả nếu có', '*Present*, *Hiện tại*… nghĩa là đang làm. Chỉ có năm bắt đầu thì lấy tháng 1 năm đó'],
          ['Tổng kinh nghiệm', 'Cộng thời gian các dòng kinh nghiệm; khoảng trùng chỉ tính 1 lần', 'Lưu vào ô năm + tháng'],
          ['Học vấn', '**Mọi** dòng đủ trình độ (quy được về danh mục) + tên trường. Lấy thêm chuyên ngành, thời gian, GPA, mô tả nếu có', 'Trình độ cao nhất lưu vào hồ sơ'],
          ['Kỹ năng', 'Xem 9c', ''],
          ['Ngoại ngữ', 'Ngôn ngữ; trình độ nếu CV ghi rõ', 'Chứng chỉ ngoại ngữ (IELTS, TOPIK, JLPT…) vào mục Chứng chỉ'],
          ['Chứng chỉ', 'Tên, nơi cấp, ngày cấp', ''],
          ['Dự án', 'Tên, từ, đến / đang diễn ra, mô tả (tối đa 5000 ký tự), liên kết', 'Không có tên dự án thì bỏ dòng đó'],
          ['Giới thiệu bản thân, Giải thưởng, Hoạt động', 'Vào đúng mục trên Saramin CV', ''],
          ['Người tham chiếu, Sở thích', '**Không lấy**', ''],
        ],
      },
      {
        kind: 'list',
        items: [
          'Dòng **không đủ tối thiểu** thì không lưu, và không ảnh hưởng dòng khác.',
          'Mục không đọc được thì **để trống**: không bắt nhập, không thêm bước. Ứng viên bổ sung sau trên Saramin CV.',
          'Chỉ đổ vào các mục **đang có** trên form Saramin CV, không thêm mục mới.',
        ],
      },
      {
        kind: 'list',
        heading: '9c · Kỹ năng',
        items: [
          'Lấy kỹ năng ở **mục Kỹ năng** của CV, và ở các dòng có nhãn *Skills:*, *Tools:*… dưới từng công việc / dự án.',
          'Tối đa **20 kỹ năng** mỗi CV.',
          'Kỹ năng không khớp danh mục được đưa vào **Admin › Master data › Missing skills** với nguồn *CV Onboarding*. Admin **Approve** thì kỹ năng tự được thêm vào CV. Xem `/trang/master-data`, §10.',
        ],
      },

      /* ── §10 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§10 · Trang Recommend job và popup “CV chưa hoàn thiện”' },
      {
        kind: 'shot',
        src: '/shots/onboarding/18-recommend-job.png',
        size: 'md',
        where: 'Jobseeker site',
        caption: 'Trang *“Dựa trên thông tin bạn nhập, đây là những việc phù hợp nhất!”*: nút **Lưu ☆** trên từng thẻ job, *Xem thêm tin phù hợp* để sang trang tiếp, nút **Hoàn tất CV & ứng tuyển** ở cuối.',
        note: 'Đây là **màn cuối** của Onboarding và **chỉ xem được 1 lần**. Cách chọn job giữ như trước: xem `/trang/recommended-jobs` và `/trang/onboarding-role-strip`.',
      },
      {
        kind: 'table',
        heading: '10a · Bấm gì thì ra gì',
        note: 'Mọi nút mở job hoặc mở CV đều mở **tab mới**, để ứng viên không mất trang này.',
        cols: ['Thao tác', 'Kết quả'],
        rows: [
          ['Bấm một job **lần đầu**, CV còn thiếu **ít nhất 1 / 6 mục** (10b)', 'Hiện popup *CV của bạn chưa hoàn thiện!*'],
          ['Bấm một job lần đầu, CV **đủ 6 mục**', 'Không popup, mở job ở tab mới'],
          ['Popup › **Xem tin tuyển dụng**', 'Đóng popup, mở job ở tab mới'],
          ['Popup › **Hoàn thiện CV**', 'Mở CV vừa tạo ở tab mới'],
          ['Popup › **✕**', 'Đóng, ở lại trang'],
          ['Bấm job **lần thứ hai trở đi** (kể cả sau khi bấm ✕)', 'Mở thẳng job, không popup'],
          ['Nút **Hoàn tất CV & ứng tuyển**', 'Mở CV vừa tạo ở tab mới'],
          ['Bấm **☆ Lưu** trên thẻ job', 'Chỉ lưu job, **không** tính là bấm job'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/19-popup-cv-chua-hoan-thien.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Popup khi bấm job lần đầu: 5 / 6 mục đạt (tick xanh), *Chi tiết học vấn* chưa đạt (tick xám).',
      },
      {
        kind: 'table',
        heading: '10b · Checklist 6 mục',
        note: 'Tính trên CV tự tạo, theo dữ liệu **mới nhất lúc bấm job**: ứng viên đã sửa CV ở tab khác thì checklist tính theo bản đã sửa. Chứng chỉ, Ngoại ngữ, Kỹ năng, Dự án **không** nằm trong checklist.',
        cols: ['Mục', 'Tick khi'],
        rows: [
          ['Thông tin cơ bản', 'Đủ các trường bắt buộc của Thông tin cơ bản trên form Saramin CV. Ngày sinh, giới tính không bắt buộc nên không xét'],
          ['Học vấn (trình độ & trường)', 'Có ít nhất 1 dòng Học vấn có trình độ + tên trường'],
          ['Chi tiết học vấn', 'Dòng đó có thêm chuyên ngành + thời gian học. Trình độ không cần chuyên ngành (THPT, Khác…) thì chỉ cần thời gian học'],
          ['Kinh nghiệm làm việc', 'Có ít nhất 1 dòng Kinh nghiệm có công ty + ngày bắt đầu, **hoặc** ứng viên đã chọn fresher'],
          ['Chi tiết kinh nghiệm làm việc', '**Mọi** dòng Kinh nghiệm có chức danh + mô tả. Fresher tính là đạt'],
          ['Giới thiệu bản thân', 'Không để trống'],
        ],
      },
      {
        kind: 'p',
        text: 'Popup chỉ xét **1 lần cho mỗi tài khoản**, và được ghi nhận ở phía server: đăng nhập lại hay đổi máy cũng không hiện lại.',
      },

      /* ── §11 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§11 · Thoát giữa chừng và sau khi đã xong' },
      {
        kind: 'table',
        cols: ['Trường hợp', 'Kết quả'],
        rows: [
          ['Thoát trước khi xong bước 5 (kể cả lúc đang đọc CV)', 'Không lưu bước nào. Lần sau đăng nhập hoặc quay lại: vào lại **từ màn câu hỏi đầu**'],
          ['Bỏ ngang, **chưa có CV**', 'Lần đăng nhập sau vẫn được đưa vào Onboarding. *CV management* và *My dashboard* hiện banner mời làm tiếp'],
          ['Bỏ ngang, rồi **tự tạo CV** (Saramin CV hoặc tải file lên thư viện)', 'Onboarding coi là xong **ngay khi lưu CV**: banner *Get onboard* / *Check now* ẩn, khối Work preference hiện (có thể trống, ứng viên tự bấm *Edit work preference*)'],
          ['Đã có CV, rồi F5, bấm Back, hoặc mở thẳng `/welcome`', 'Alert *“Bạn đã hoàn tất Onboarding”*, bấm OK về trang chủ ứng viên'],
          ['Đăng xuất rồi đăng nhập lại khi đã có CV', 'Không hiện Onboarding'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/21-banner-get-onboard.png',
        size: 'md',
        where: 'Jobseeker site',
        caption: 'Banner *Complete the ongoing onboarding process…* với nút **Get onboard** ở *CV management*. Chỉ hiện khi ứng viên **chưa có CV**.',
      },
      {
        kind: 'shot',
        src: '/shots/onboarding/20-alert-da-hoan-tat.png',
        size: 'sm',
        where: 'Jobseeker site',
        caption: 'Alert *Bạn đã hoàn tất Onboarding*. Đây chỉ là lớp chặn dự phòng cho người mở thẳng đường dẫn hoặc F5; bấm các nút trên giao diện thì không gặp nó.',
      },

      /* ── §12 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§12 · Đổi ngôn ngữ giữa luồng' },
      {
        kind: 'table',
        note: 'Mọi màn Onboarding có bản tiếng Việt và tiếng Anh. Đổi ngôn ngữ **chỉ đổi chữ**, giữ nguyên màn và dữ liệu. Tên vị trí, lĩnh vực, tỉnh / thành đổi theo ngôn ngữ mới nếu danh mục có bản đó. CV vẫn chỉ tạo **1 lần**, ở cuối bước 5.',
        cols: ['Đang ở màn', 'Khi đổi ngôn ngữ'],
        rows: [
          ['Câu hỏi đầu', 'Ở lại màn này'],
          ['Tải CV', 'Giữ file đã chọn (tên, dung lượng, xem trước) và ô đồng ý'],
          ['Đang đọc CV', '**Không đọc lại**: mục đã xong giữ kết quả, đọc tiếp các mục còn lại'],
          ['Đọc lỗi', 'Ở lại màn lỗi, nút Tiếp tục vẫn dùng được'],
          ['Bước 1–5', 'Ở lại đúng bước; giữ thanh tiến trình, lựa chọn, gợi ý và trạng thái gợi ý đã chọn'],
        ],
      },

      { kind: 'p', text: 'Cập nhật 10/12/2026.' },
    ],
  },
}
