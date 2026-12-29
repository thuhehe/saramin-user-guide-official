import type { PageDoc } from '../docs'

/* Viết 25/12/2026 từ "08 · Từ điển chỉ số" (bản 25/12/2026, kiểm trên production cùng ngày).
   File nguồn ở _source-files/08-tu-dien-chi-so.md (không commit).

   Cố ý KHÔNG đưa lên trang (theo quyết định 25/12 — các điểm còn chờ dev để ngoài trang):
   - Applications › Overdue (24h+): production còn đếm theo cách cũ (đơn chưa gửi quá 24 giờ);
     trang ghi định nghĩa đã thống nhất (theo CV status), giống trang Applications §3.1.
   - Revenue by job category thấp hơn tổng hoá đơn ISSUED ở Invoices (tháng 12: 70,200,000 ₫).
   - S2: Live postings so với số job Open ở trang Jobs (job ẩn, job chưa tới ngày đăng) — chưa có
     trả lời. (Đã đưa lên trang: không so card với trang Jobs ở cùng lúc — S7, đã xác nhận.)
   - Applications › New hiện luôn bằng Total applications — chờ định nghĩa.
   - Applications › Waiting on employer (C1b): đã chốt "đơn đã gửi quá 7 ngày mà NTD chưa chuyển
     bước; không tính Not this time; vẫn tính đơn đã xem còn ở Application Received", tooltip mới —
     chờ deploy (card sẽ giảm khoảng 42). Production còn tính cả đơn đã từ chối.
   - Applications › New (C1): ẩn khi lọc theo ngày, bỏ hẳn nếu không lọc cũng bằng Total — chờ
     deploy, và anh Long chưa trả lời New hiện gì khi không lọc ngày.
   - Ranking › New customer: quy tắc "không có hoá đơn > 0 ₫ trong 12 tháng" mới xác nhận cho card
     Companies, chưa xác nhận cho Ranking [Đang xác minh] — không ghi quy tắc ở §9.
   - Mã ticket quy tắc gắn nhãn CV IT (SRM-2291) và SRM-2323.
   - Applications › New / Waiting on employer: đã chốt (ẩn New khi lọc theo ngày; Waiting bỏ đơn
     "Not this time") nhưng chưa deploy — chưa viết, giữ ngoài trang tới khi lên production.
   - Free / Paid postings: câu ghi chú cố định dưới chart (chỉ tháng 12/2026) — không trích, vì
     chưa chắc đã lên production; trang chỉ ghi sự thật đã xác nhận (S3, S4, S5).
   - Ranking › Total sales activity: công thức theo số trên màn hình (Call + Social chat +
     Meeting × 10; chỉ tiêu không cộng Meeting) — chờ dev xác nhận.
   - Số liệu ngày 25/12 (Accounts 1,066,563…, Seats 4,610…, 16 PO…): ví dụ trong md, không đưa
     làm định nghĩa.

   Cập nhật lần 6 (user-guide-admin (4).zip, 29/12/2026): §15 Dashboard Sales — Invoice value,
   Quotation value, Sales activities, kỳ trước Month / Quarter / H1 / H2 / Year. Không đưa số
   kiểm tra (HCM Sales Team 1 = 32,450,000 ₫).

   Cập nhật lần 5 (user-guide-admin (3).zip, 29/12/2026): §14 Quotations — Value (Accepted › sao
   Consider › option đầu tiên, trước VAT, sau chiết khấu; SRM-2332, đã deploy 29/12); §9 Proposal
   amount dùng Value. Không đưa lên: SRM-2326 (Applications per paid posting sắp chỉ đếm đơn vào
   job trả phí, lịch sử tính lại) — [Đang xác minh]; số kiểm tra staging (16 báo giá, 98,900,000 ₫).

   Cập nhật lần 4 (user-guide-update.zip, câu trả lời của Phong): nhãn IT lấy bản hiện tại khi
   bản đầu chưa có nhãn, gắn nhãn CV cũ bằng AI; ghi chú CV đã xoá ở New CVs per day đã sửa;
   CVs used to apply đã sửa; phễu Reached / Current; Decided và Rejected đếm lượt duyệt; mốc
   Avg time to decide; Talent pool New = All khi lọc Added; Untouched 90+ days; Jobseeker users
   Inactive → Unverified, Accounts = Active + Unverified + Deactivated + Deleted.
   Không đưa lên: cách tính lại Avg time to decide [Đang xác minh] (loại CV cũ chưa từng scan,
   hoặc chỉ tính CV mới); số 112 CV bị tính Non-IT trước khi sửa; 6 CV lệch trước khi sửa.

   Cập nhật lần 3 (user-guide-admin (2).zip, SRM-2323): S3/S4/S5 lưu ý tháng 12, S6 kỳ trước,
   S7 Live postings, thêm §13 Jobs và Companies (D1, G1) và dòng đối chiếu Companies.

   Cập nhật 25/12/2026 từ bản thứ hai (user-guide-admin (1).zip): thêm §9 Ranking, §10 Jobseeker
   users, §11 Company users, §12 Content và 3 dòng đối chiếu (tài khoản ứng viên, tài khoản
   nhà tuyển dụng, doanh thu sales). Inactive (nay là Unverified) = chưa xác minh.
   Khi dev chốt điểm nào thì thêm vào đúng dòng của nó. */

const COLS = ['Chỉ số', 'Hiện ở', 'Định nghĩa · cách tính', 'Phải khớp với · chênh lệch đúng']
const kw = (name: string, words: string) => `${name}\n*${words}*`

export const METRICS_PAGE_DOCS: Record<string, PageDoc> = {
  'metrics-dictionary': {
    story:
      'Là người đọc tài liệu này, tôi muốn tra **một con số trên Admin nghĩa là gì, đếm theo ngày nào, và phải bằng số nào ở màn khác** — để biết hai số lệch nhau là lỗi hay là đúng.',
    how: [
      'Tìm bằng **Ctrl + F** theo tên trên màn hình (tiếng Anh), tên tiếng Việt, hoặc từ khoá in nghiêng dưới tên mỗi chỉ số.',
      'Thấy hai số lệch nhau: đọc cột **Phải khớp với · chênh lệch đúng** của chỉ số đó, rồi **§8** (bảng đối chiếu) trước khi báo lỗi.',
    ],
    siteLinks: [
      { label: 'Sales', path: '/dashboards/sales' },
      { label: 'Sales planning', path: '/dashboards/sales-planning' },
      { label: 'Service', path: '/dashboards/service' },
      { label: 'Applications', path: '/recruitment/applications' },
      { label: 'All Jobseeker CVs', path: '/recruitment/jobseeker-cvs' },
      { label: 'Talent pool', path: '/recruitment/talent-pool' },
      { label: 'Ranking', path: '/dashboards/ranking' },
      { label: 'Jobseeker users', path: '/users/jobseeker-users' },
      { label: 'Company users', path: '/users/company-users' },
      { label: 'Jobs', path: '/recruitment/jobs' },
      { label: 'Companies', path: '/crm/companies' },
      { label: 'Quotations', path: '/crm/quotations' },
    ],
    blocks: [
      { kind: 'h', text: '§1 · Tóm lại' },
      {
        kind: 'table',
        note: 'Đọc **§2** trước: mọi chỉ số đều theo các quy tắc chung ở đó, nên các mục sau không lặp lại. Các trang hướng dẫn từng màn mô tả cách dùng màn hình; định nghĩa con số nằm ở trang này.',
        cols: ['Mục', 'Gồm', 'Đọc chi tiết ở'],
        rows: [
          ['Quy tắc chung', 'Mốc ngày, kỳ trước, As of, CV đã xoá, dữ liệu hệ thống cũ, trạng thái CV, nhãn IT / Non-IT', '§2'],
          ['Sales planning', 'Đơn, CV mới, job đang mở, doanh thu theo danh mục', '§3'],
          ['Service', 'Tài khoản, CV, phễu đơn, job mới, nguồn truy cập', '§4'],
          ['Applications', '6 thẻ và cột CV status', '§5'],
          ['All Jobseeker CVs', '5 thẻ', '§6'],
          ['Talent pool', '5 thẻ và lượt mở khoá', '§7'],
          ['Bảng đối chiếu', 'Những số phải bằng nhau, và chênh lệch nào là đúng', '§8'],
          ['Ranking', 'Hoạt động bán hàng, chỉ tiêu, doanh thu, PO của nhân viên sales', '§9'],
          ['Jobseeker users', '5 card tài khoản ứng viên, cột CVs / Applied', '§10'],
          ['Company users', '7 card tài khoản nhà tuyển dụng, Invite expired', '§11'],
          ['Content', 'Lượt xem Notices & events, số job trong Collections, mục menu bị ẩn', '§12'],
          ['Jobs và Companies', 'Card Open, no applicants; card khách New / Existing / Churn risk / Unassigned', '§13'],
          ['Quotations', 'Value của báo giá (một option, trước VAT)', '§14'],
          ['Dashboard Sales', 'Invoice value, Quotation value, Sales activities; kỳ trước Month / Quarter / H1 / H2 / Year', '§15'],
        ],
      },

      /* ── §2 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§2 · Quy tắc chung' },
      {
        kind: 'table',
        cols: ['Quy tắc', 'Nội dung'],
        rows: [
          ['**Mốc ngày**', 'Mọi ngày tính theo **giờ Việt Nam (UTC+7)**. Mỗi chỉ số lọc theo **một** mốc riêng: ngày tạo / tải CV, ngày nộp đơn, ngày duyệt, ngày đăng job, hoặc ngày xuất hoá đơn. **Hai số dùng mốc ngày khác nhau thì không so trực tiếp được.**'],
          ['**Kỳ trước** (*Previous period*)', 'Khoảng liền trước, **cùng độ dài** với kỳ đang chọn: 01/12–25/12 so với 01/11–25/11. **Change** = (kỳ này − kỳ trước) ÷ kỳ trước. Kỳ trước thiếu dữ liệu — **dù chỉ vài ngày đầu** — thì **cả kỳ trước bị ẩn** (“—” hoặc *data incomplete*), không so một phần. Ví dụ chart job ghi từ 04/11/2026 nên kỳ 01/11–25/11 bị ẩn; từ tháng 01/2027 so với tháng 12/2026 mới đủ.'],
          ['**Cùng kỳ năm trước** (*Same period last year*)', 'Cùng ngày, cùng tháng của năm trước: 01/12/2026–25/12/2026 so với 01/12/2025–25/12/2025.'],
          ['**As of**', 'Thời điểm con số được đọc. Hai màn xem cách nhau vài phút có thể lệch vài đơn / CV vì dữ liệu mới vào — không phải lỗi.'],
          ['**CV đã xoá**', 'Dashboard và thẻ **New CVs** **vẫn đếm** CV bị xoá sau đó. Danh sách All Jobseeker CVs **ẩn** CV đã xoá, nên **thẻ = số dòng danh sách + số CV đã xoá**. Ngoại lệ: CV đã xoá mà còn đơn đang chờ duyệt thì vẫn hiện trong danh sách, kèm nhãn *Deleted*.'],
          ['**Dữ liệu hệ thống cũ**', 'CV và đơn chuyển từ hệ thống cũ có **From old system = Yes**. CV cũ đếm theo **ngày tạo gốc**. Đơn cũ **không tự gửi** cho nhà tuyển dụng khi CV được duyệt.'],
        ],
      },
      {
        kind: 'table',
        heading: 'Trạng thái CV',
        note: 'Trên dashboard, CV **chưa từng được quét** đếm là **Qualified**. Chi tiết từng trạng thái: **CV & application statuses**.',
        cols: ['Trạng thái', 'Nghĩa', 'Ai xử lý'],
        rows: [
          ['**Qualified**', 'CV đạt: gửi được cho nhà tuyển dụng và hiện trong Talent pool', '—'],
          ['**Waiting for scan**', 'Chờ hệ thống đọc. CV cũ chỉ được đọc lại khi ứng viên đăng nhập và sửa CV, hoặc dùng CV để ứng tuyển', 'Hệ thống (Admin vẫn duyệt thẳng được)'],
          ['**Not enough information**', 'Đọc được nhưng thiếu thông tin (vd thiếu học vấn)', 'Admin'],
          ['**Can’t read**', 'Hệ thống không đọc được file', 'Admin'],
          ['**Rejected**', 'Admin từ chối', '—'],
        ],
      },
      {
        kind: 'table',
        heading: 'Nhãn IT / Non-IT',
        note: 'CV và đơn mới được gắn nhãn ngay khi vào hệ thống. **CV cũ đang được gắn nhãn bằng AI**, theo thứ tự: Talent pool → CV từ 01/11/2025 → phần còn lại. CV chưa có nhãn đang tính là Non-IT, nên tỷ lệ IT hiện thấp (khoảng 6%) và **sẽ tăng dần** khi gắn xong. CV cũ không có thông tin nào thì để trống (“—”); không có nhóm hay bộ lọc “chưa có nhãn”.',
        cols: ['Nhãn', 'Căn cứ', 'Version nào'],
        rows: [
          ['**Job IT**', 'Job thuộc nhóm **IT Development & Data** trong **Master data › Job taxonomy** (§3). Còn lại là Job Non-IT', 'Nhãn của job **lúc ứng viên nộp**; không có thì nhãn **hiện tại**'],
          ['**CV IT**', 'Theo quy tắc gắn nhãn IT của CV', 'Dashboard: **version đầu tiên**; version đầu chưa có nhãn thì lấy nhãn **version hiện tại** · danh sách All Jobseeker CVs / Talent pool: **version mới nhất**'],
        ],
      },

      /* ── §3 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§3 · Sales planning', path: '/dashboards/sales-planning' },
      {
        kind: 'table',
        cols: COLS,
        rows: [
          [kw('**Applications per day**', 'đơn ứng tuyển theo ngày, số đơn'), 'Sales planning (chart đầu) · Service › Main KPI (cùng tên, cùng số)', 'Mọi đơn theo **ngày nộp**, gồm cả đơn đã rút và đơn đã bị gỡ. Ô *All / Job IT / Job Non-IT* lọc theo nhãn job. *This period* = tổng các ngày trong kỳ', 'Applications › **Total applications** · Service › CV delivery (**Sent + Not sent + Recalled**) · **Job IT + Job Non-IT**'],
          [kw('**New CVs per day**', 'CV mới theo ngày, số CV mới'), 'Sales planning · Service › Main KPI · thẻ New CVs (All Jobseeker CVs)', 'CV tải lên + Saramin CV, theo **ngày tải lên / ngày tạo**; CV cũ theo ngày tạo gốc. Một file tải lên được chuyển thành Saramin CV chỉ đếm **1 lần**', 'Thẻ **New CVs** · Service › **CV status** (tổng) · **Saramin CV + Uploaded CV** · **Used to apply + Never used** · **IT + Non-IT**. Cao hơn số dòng All Jobseeker CVs **đúng bằng số CV đã xoá**'],
          [kw('**Applications — Job IT / Job Non-IT**', 'đơn IT, đơn Non-IT'), 'Sales planning · Service › Main KPI', 'Đơn chia theo nhãn IT của **job** (§2)', 'Job IT + Job Non-IT = Applications per day · cột Job IT / Job Non-IT trên Applications'],
          [kw('**New CVs — IT / Non-IT**', 'CV IT, CV Non-IT'), 'Sales planning · Service › Main KPI · dòng phụ thẻ New CVs', 'CV mới chia theo nhãn IT của CV (**version đầu tiên**)', 'IT + Non-IT = New CVs per day'],
          [kw('**Live postings**', 'job đang mở, job đang đăng'), 'Sales planning', 'Job đang nhận hồ sơ **cuối mỗi ngày**. Live = Live paid + Live free + *Untiered* (job chưa xác định gói). Số trên thẻ là số **cuối ngày cuối cùng đã kết thúc** của kỳ (xem đến 25/12 thì là cuối ngày 24/12) — hôm nay chưa hết ngày nên chưa có số. Dữ liệu ghi từ **04/11/2026**', '**Không so** với số job Open trên trang Jobs ở cùng lúc: trang Jobs là số ngay lúc xem, thẻ là số cuối ngày hôm trước'],
          [kw('**Applications per paid posting**', 'đơn trên mỗi job trả phí'), 'Sales planning', 'Số đơn trong ngày ÷ số job trả phí đang mở trong ngày. Thẻ: **trung bình các ngày** trong kỳ. Ngày không có job trả phí thì để trống', 'Đầu tháng 12/2026 rất thấp (0.06–0.4) rồi tăng lại 2–4.7, vì Live paid giảm đột ngột (xem Live paid)'],
          [kw('**Live free / New free**', 'job miễn phí'), 'Sales planning › Free postings', '**Live free**: job miễn phí đang mở cuối ngày. **New free**: job bắt đầu lượt đăng miễn phí **đầu tiên** trong ngày. Thẻ: Live free của ngày cuối kỳ', '**Riêng tháng 12/2026:** job từ hệ thống cũ chuyển sang theo từng đợt tới **18/12**, nên Live free 01/12–17/12 **thấp hơn thực tế** (08/12 hiện 808, tính lại khoảng 2,540). **New free giảm mạnh từ 21/12** (150–310 xuống 5–37 mỗi ngày) vì sau đợt cuối chỉ còn job tạo trên hệ thống mới. Số cũ không tính lại'],
          [kw('**Live paid / New paid**', 'job trả phí'), 'Sales planning › Paid postings', 'Như Live free / New free, cho job trả phí', '**Riêng tháng 12/2026:** Live paid giảm từ 1,406 (01/12) xuống 92 (09/12) vì **1,326 job trả phí từ hệ thống cũ hết hạn cùng lúc** trong 06–10/12, trong đó 1,289 job Top Job Unlimited. Không phải doanh số giảm. Số cũ không tính lại'],
          [kw('**Invoiced revenue (excl. VAT)**', 'doanh thu, doanh thu theo ngành'), 'Sales planning › Revenue by job category · cùng số ở KPI achievement (Sales) và Business results (Ranking)', 'Doanh thu xuất hoá đơn trong kỳ, **chưa VAT, sau chiết khấu**, theo **ngày xuất hoá đơn**. Mỗi hoá đơn **chia đều** cho các job post trong đơn hàng và danh mục của chúng (nhãn *Estimated*). Hoá đơn 0 ₫ không tính', 'KPI achievement (Sales) · Ranking › Business results'],
          [kw('**Unattributed**', 'doanh thu chưa gán danh mục'), 'Revenue by job category (dòng cuối)', 'Phần doanh thu không chia được vào danh mục nào', '—'],
          [kw('**Same period last year · ↑ / ↓ % · New**', 'cùng kỳ năm trước, tăng trưởng doanh thu'), 'Revenue by job category', 'Doanh thu cùng kỳ năm trước · tăng / giảm của từng danh mục so với cùng kỳ năm trước · **New** = năm trước danh mục đó không có doanh thu', '—'],
          [kw('**Job posts to date**', 'số job của danh mục'), 'Revenue by job category', 'Tổng số job của danh mục **tính tới hiện tại** — không theo kỳ lọc', '—'],
        ],
      },

      /* ── §4 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§4 · Service', path: '/dashboards/service' },
      {
        kind: 'table',
        heading: 'Tab Users',
        cols: COLS,
        rows: [
          [kw('**Account status**', 'tài khoản ứng viên, Active, Unverified, Deactivated, Withdrawn, Deleted'), 'Service › Users', 'Tài khoản ứng viên **tạo trong kỳ**, theo trạng thái **hiện tại**. **Active** đang hoạt động · **Unverified** chưa xác thực · **Deactivated** Saramin khoá · **Withdrawn** ứng viên tự tắt, bật lại được · **Deleted** đã xoá — khôi phục được trong 72 giờ, sau đó chỉ còn bản ghi ẩn danh (**vẫn đếm**)', 'Tổng = **New accounts** (cùng kỳ) = Jobseeker users › **New this month** (khi chọn tháng này). Jobseeker users cũng gọi nhóm này là **Unverified** (trước 25/12/2026 ghi *Inactive*) (§10)'],
          [kw('**New accounts**', 'tài khoản mới, đăng ký mới, sign-ups'), 'Service › Users', 'Tài khoản ứng viên mới theo ngày / tuần / tháng, so với kỳ trước', 'Tổng Account status'],
          [kw('**Sign-up method**', 'cách đăng ký, Google, Facebook'), 'Service › Users', 'Tài khoản mới theo cách đăng ký: Email, Google, Facebook, LinkedIn, Apple. Tài khoản cũ suy ra từ cách đăng nhập', '—'],
          [kw('**Segments**', 'giới tính, phân nhóm ứng viên'), 'Service › Users', 'Tài khoản mới theo tiêu chí chọn (vd *Gender*), đặt *Active* cạnh *All accounts*', '—'],
        ],
      },
      {
        kind: 'table',
        heading: 'Tab CV',
        cols: COLS,
        rows: [
          [kw('**CV status · Qualified rate · Silent leak**', 'trạng thái CV, tỷ lệ đạt, CV thiếu thông tin'), 'Service › CV', 'CV **tạo trong kỳ**, theo trạng thái **hiện tại**. **Qualified rate** = Qualified ÷ tổng. **Silent leak** = (Not enough information + Can’t read) ÷ tổng', 'Tổng = New CVs per day · từng trạng thái = số CV cùng trạng thái trên All Jobseeker CVs (cùng kỳ tạo CV, **cộng CV đã xoá**)'],
          [kw('**CV delivery** (*Sent / Not sent / Recalled*)', 'đơn đã gửi nhà tuyển dụng, đơn chưa gửi, thu hồi, Effective applications'), 'Service › CV', 'Đơn **nộp trong kỳ**, theo việc CV có tới được nhà tuyển dụng không. **Effective applications (sent)** = Sent. **Not sent** gồm đơn có CV đang chờ duyệt và đơn bị Saramin từ chối ở hệ thống cũ', 'Sent + Not sent + Recalled = Applications per day = Applications › Total applications'],
          [kw('**CV source** (*Saramin CV / Uploaded CV / % Uploaded*)', 'nguồn CV, CV tải lên, CV tạo trên site'), 'Service › CV', 'CV mới theo cách tạo: tạo trên site (**Saramin CV**) hoặc tải file lên (**Uploaded CV**)', 'Saramin CV + Uploaded CV = New CVs per day · dòng phụ thẻ New CVs'],
          [kw('**CVs used to apply** (*Used to apply / Never used*)', 'CV đã dùng ứng tuyển, CV chưa dùng'), 'Service › CV', 'Trong số CV **tạo trong kỳ**, bao nhiêu CV đã được dùng nộp **ít nhất 1 lần**. Mỗi CV đếm 1 lần; đơn tính **đến hôm nay** (kể cả đơn nộp sau kỳ). Chia theo loại CV. Ví dụ tháng 12/2026: Uploaded 4,407 CV (3,193 đã dùng), Saramin CV 605 (217 đã dùng)', 'Used to apply + Never used = New CVs'],
        ],
      },
      {
        kind: 'table',
        heading: 'Tab Application',
        note: 'Chế độ **Reached stage** chỉ có dữ liệu **từ 21/12/2026** — ngày bắt đầu ghi lịch sử chuyển bước; không bổ sung được dữ liệu trước đó, card ghi *Recorded since 21/12*. Chế độ **Current stage** có đủ dữ liệu cũ.',
        cols: COLS,
        rows: [
          [kw('**Application funnel**', 'phễu ứng tuyển, Applied, Sent, Viewed, In Process, Final Acceptance, Failed'), 'Service › Application', 'Đơn **nộp trong kỳ** theo từng bước. **Reached stage**: đơn đã tới bước đó hoặc xa hơn, kể cả sau đó bị thu hồi, rút hoặc trượt. **Current stage**: bước hiện tại. **Failed**: đơn bị loại ở từng bước', 'Ở chế độ Reached, *Applied* nhỏ hơn Applications per day nếu kỳ bắt đầu trước 21/12/2026 — đúng thiết kế'],
          [kw('**Stage conversion**', 'tỷ lệ chuyển đổi, tỷ lệ xem'), 'Service › Application', '**Sent rate** = Sent ÷ Applied · **View rate** = Viewed ÷ Sent · **Move-on rate** = In Process ÷ Viewed · **Acceptance rate** = Final Acceptance ÷ In Process · **Fail rate** = Failed ÷ Sent', '—'],
          [kw('**Time between steps**', 'thời gian tuyển, Avg time to hire, Hires, Avg Saramin check'), 'Service › Application', 'Trung bình (**Mean**) và trung vị (**Median**) giữa các bước. **Avg time to hire**: từ Sent tới Final Acceptance · **Hires**: số đơn tới Final Acceptance · **Avg Saramin check**: từ Applied tới Sent. Đơn chưa tới bước sau thì không tính', '—'],
        ],
      },
      {
        kind: 'table',
        heading: 'Tab Main KPI và Jobs',
        cols: COLS,
        rows: [
          [kw('**New CV users per day**', 'người có CV đầu tiên, ứng viên mới có CV'), 'Service › Main KPI', 'Số **người** có CV đầu tiên trong ngày, kể cả CV tạo lúc Onboarding. Mỗi người đếm **1 lần**, vào ngày có CV đầu tiên', 'Luôn ≤ New CVs per day'],
          [kw('**New postings** (tab Jobs)', 'job mới, demand vs supply'), 'Service › Jobs, mọi chart trong tab', 'Job **đăng lần đầu trong kỳ và vẫn đang mở**. Mỗi job đếm 1 lần, ở danh mục chính — trừ chart địa điểm, nơi job đăng nhiều nơi đếm ở mỗi nơi', '—'],
          [kw('**Applications** (tab Jobs)', 'đơn vào job mới'), 'Service › Jobs', 'Đơn vào **các job mới của kỳ**, gồm cả đơn đã rút và bị gỡ', '**Khác** Applications per day — Main KPI đếm mọi đơn của kỳ, kể cả đơn vào job đăng trước kỳ'],
          [kw('**Jobs with applications · % · Applications per job**', 'tỷ lệ job có đơn, đơn trung bình mỗi job'), 'Service › Jobs', '**Jobs with applications**: job mới có ít nhất 1 đơn · **%** = Jobs with applications ÷ New postings · **Applications per job** = Applications ÷ New postings', '—'],
          [kw('**Views · Sent · Salary shown**', 'lượt xem job, job hiện lương'), 'Service › Jobs (Postings by category, New postings)', '**Views**: lượt xem job (**có tính cả bot**) · **Sent**: đơn đã gửi nhà tuyển dụng · **Salary shown**: job có hiện mức lương', '—'],
        ],
      },
      {
        kind: 'table',
        heading: 'Tab Source Attribution',
        cols: COLS,
        rows: [
          [kw('**Applications by source · Not recorded · Top sources**', 'nguồn ứng viên, source / medium, UTM'), 'Service › Source Attribution', 'Đơn (và đăng ký, CV mới) theo nguồn của **lần truy cập đầu tiên** của ứng viên. Đọc từ dữ liệu truy cập của chính hệ thống, không phải GA4, nên không có độ trễ. **Not recorded**: nộp trước khi bắt đầu ghi nguồn (**21/12/2026**), hoặc dữ liệu đã bị xoá', 'Tổng các nguồn = Applications per day. Pop-up Privacy Policy tắt từ **23/12/2026**: số GA4 trước và sau ngày này không so được — số trên dashboard này không bị ảnh hưởng'],
        ],
      },

      /* ── §5 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§5 · Applications', path: '/recruitment/applications' },
      {
        kind: 'table',
        note: 'Các thẻ tính theo kỳ ở ô **Applied** (ngày nộp).',
        cols: COLS,
        rows: [
          [kw('**Total applications**', 'tổng đơn, số đơn ứng tuyển'), 'Applications (thẻ)', 'Tổng số đơn nộp trong kỳ', 'Applications per day (Sales planning, Service) · số dòng tab **All**'],
          [kw('**Unique candidates**', 'số ứng viên, ứng viên khác nhau'), 'Applications (thẻ)', 'Số ứng viên khác nhau đã nộp trong kỳ', 'Luôn ≤ Total applications'],
          [kw('**Overdue (24h+)** — Applications', 'đơn quá hạn, đơn chờ lâu'), 'Applications (thẻ)', 'Đơn có CV **chưa Qualified / Rejected quá 24 giờ** (*Waiting for scan, Not enough information, Can’t read*), tính theo thời gian chờ của CV', '**Khác** Overdue của All Jobseeker CVs: đếm **đơn**, không đếm CV (1 CV nộp nhiều đơn); CV chưa dùng nộp không có ở đây; lọc theo **ngày nộp**, không theo ngày tạo CV. Mỗi đơn Overdue ở đây phải có CV đang ở *Needs review* bên All Jobseeker CVs'],
          [kw('**Avg time to rule**', 'thời gian kiểm tra đơn'), 'Applications (thẻ)', 'Trung bình từ lúc nộp tới lúc đơn có kết quả kiểm tra (gửi hoặc không gửi). **Không tính** đơn được gửi ngay lúc nộp; tính cả đơn hệ thống mới và đơn cũ', '—'],
          [kw('**CV status** (cột)', 'trạng thái CV của đơn'), 'Applications (cột, bộ lọc, trang chi tiết, file Excel)', 'Trạng thái **hiện tại** của **đúng version CV đã nộp**', 'CV status của version đó trên All Jobseeker CVs'],
        ],
      },

      /* ── §6 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§6 · All Jobseeker CVs', path: '/recruitment/jobseeker-cvs' },
      {
        kind: 'table',
        note: 'Các thẻ tính theo kỳ ở ô **Created / uploaded** (ngày tạo CV), trừ hai thẻ ghi *ngày duyệt*.',
        cols: COLS,
        rows: [
          [kw('**Overdue (24h+)** — All Jobseeker CVs', 'CV quá hạn, CV tồn đọng, CV chờ duyệt lâu'), 'All Jobseeker CVs (thẻ)', 'CV **chưa Qualified / Rejected quá 24 giờ**: *Waiting for scan, Not enough information, Can’t read*', 'Số CV ở tab **Needs review** cùng kỳ, **trừ** CV vào hàng chờ chưa tới 24 giờ'],
          [kw('**Decided**', 'CV đã duyệt'), 'All Jobseeker CVs (thẻ)', 'Số **lượt duyệt** có kết quả (Qualified / Rejected) trong kỳ, theo **ngày duyệt**. Tính cả CV tải lên bất kỳ lúc nào (kể cả CV cũ); CV duyệt 2 lần đếm 2 lần', '**Không so được** với tab Qualified / Rejected (lọc theo ngày tạo CV) — ⓘ của card cũng ghi vậy'],
          [kw('**Rejected** (*x / y*)', 'CV bị từ chối, tỷ lệ từ chối'), 'All Jobseeker CVs (thẻ)', 'Lượt từ chối ÷ lượt duyệt trong kỳ — đếm như **Decided**', 'Không so được với tab Rejected (lọc theo ngày tạo CV)'],
          [kw('**Avg time to decide**', 'thời gian duyệt CV'), 'All Jobseeker CVs (thẻ)', 'Trung bình từ lúc CV vào hàng chờ tới lúc có kết quả duyệt. Mốc bắt đầu = lúc **scan xong**; CV chưa từng scan thì lúc **tải CV**. Tính cả CV từ hệ thống cũ', 'Cao khi duyệt CV cũ. Tháng 12/2026 (90 lượt, trung bình 1,064 giờ): CV mới 8 lượt, 35 giờ · CV cũ đã scan 73 lượt, 237 giờ · CV cũ chưa từng scan 9 lượt, 8,682 giờ (khoảng 1 năm), vì mốc là ngày tạo CV bên hệ thống cũ'],
          [kw('**New CVs** (thẻ)', 'CV mới, tổng CV'), 'All Jobseeker CVs (thẻ)', 'CV mới trong kỳ, so kỳ trước, kèm IT · Non-IT và Saramin CV · Upload. Như New CVs per day — **có đếm CV đã xoá**', 'New CVs per day cùng kỳ · số dòng tab All **+ số CV đã xoá** trong kỳ (card và danh sách dùng chung một định nghĩa; ví dụ 25/12/2026: card 5,012, tab All 4,952)'],
        ],
      },

      /* ── §7 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§7 · Talent pool', path: '/recruitment/talent-pool' },
      {
        kind: 'table',
        note: 'Các thẻ tính theo kỳ ở ô **Added to Talent pool** (ngày CV vào kho).',
        cols: COLS,
        rows: [
          [kw('**Searchable** (*x / y*)', 'CV tìm kiếm được, CV hiển thị cho nhà tuyển dụng'), 'Talent pool (thẻ)', 'CV đang hiện cho nhà tuyển dụng tìm (*CV search status = Showing*) ÷ tổng CV vào kho trong kỳ', '—'],
          [kw('**Needs a look**', 'CV cần xem lại trong kho'), 'Talent pool (thẻ)', 'CV trong kho cần Admin xem lại: *Not enough information, Can’t read*', '—'],
          [kw('**New** — Talent pool', 'CV mới vào kho'), 'Talent pool (thẻ)', 'CV được đưa vào kho trong kỳ', 'Khi đã chọn kỳ ở ô **Added**, danh sách cũng lọc theo kỳ đó, nên **New = All** — đúng thiết kế'],
          [kw('**Untouched 90+ days**', 'CV lâu không cập nhật'), 'Talent pool (thẻ)', 'CV trong kho **90 ngày không được cập nhật, scan lại hay duyệt**', 'Kỳ ngắn hơn 90 ngày thì **luôn bằng 0**. Muốn xem thì chọn kỳ dài hơn 90 ngày'],
          [kw('**Filter data coverage**', 'độ phủ dữ liệu, tỷ lệ CV có dữ liệu lọc'), 'Talent pool (thẻ › *View 6 filters*)', 'Trong số CV tìm được, tỷ lệ CV có dữ liệu cho từng bộ lọc: *Job role · Industry · Location · Contract type · Salary · Nationality*. Tỷ lệ thấp = nhà tuyển dụng lọc theo tiêu chí đó sẽ bỏ sót nhiều CV', '—'],
          [kw('**Unlocks**', 'lượt mở khoá CV'), 'Talent pool (cột *Unlocks*, tab *Unlocked by companies* ở trang chi tiết)', 'Số lần nhà tuyển dụng đã mở khoá CV. **Active**: còn hạn xem · **Expired**: đã hết hạn', 'Saramin từ chối một CV đã được mở khoá: **không hoàn** lượt mở khoá'],
        ],
      },

      /* ── §8 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§8 · Bảng đối chiếu: các số phải bằng nhau' },
      {
        kind: 'table',
        note: 'So **cùng kỳ, cùng thời điểm** (§2 · As of). Lệch nằm ngoài cột cuối mới là lỗi.',
        cols: ['Nhóm', 'Các số phải bằng nhau', 'Chênh lệch đúng'],
        rows: [
          ['**Đơn ứng tuyển**', 'Applications › Total applications = Applications per day (Sales planning) = Applications per day (Main KPI) = CV delivery (Sent + Not sent + Recalled) = Job IT + Job Non-IT = tổng Applications by source', 'Tab Jobs › Applications nhỏ hơn (chỉ đơn vào job mới của kỳ). Application funnel (chế độ Reached) nhỏ hơn nếu kỳ bắt đầu trước 21/12/2026'],
          ['**CV mới**', 'Thẻ New CVs = New CVs per day (Sales planning, Main KPI) = CV status (tổng) = Saramin CV + Uploaded CV = IT + Non-IT = Used to apply + Never used', 'Danh sách All Jobseeker CVs thấp hơn **đúng bằng số CV đã xoá**'],
          ['**Tài khoản mới**', 'Service › New accounts = Account status (tổng) = Jobseeker users › New this month', '—'],
          ['**CV chờ duyệt**', 'Thẻ Overdue (All Jobseeker CVs) ≈ tab Needs review', 'Tab Needs review có thêm CV vào hàng chờ chưa tới 24 giờ'],
          ['**CV status**', 'CV status trên Applications = CV status của cùng CV / version trên All Jobseeker CVs', '—'],
          ['**Đơn 7 ngày**', 'Jobs › Applications · 7 days = Applications (lọc 7 ngày gần nhất)', '—'],
          ['**Doanh thu**', 'Revenue by job category = KPI achievement (Sales) = Ranking › Business results', '—'],
          ['**Doanh thu sales**', 'Ranking › Business results › Rev (All team) = tổng Rev của các thành viên', 'Khác Purchase Order: PO là đơn đặt hàng, Rev là hoá đơn đã xuất'],
          ['**Tài khoản ứng viên**', 'Jobseeker users › Accounts = Active + Unverified + Deactivated + Deleted', 'Chưa có card Deleted, nên cộng 3 card sẽ thiếu đúng số tài khoản Deleted'],
          ['**Tài khoản nhà tuyển dụng**', 'Company users › Seats = Active + Invited + Cancelled + Disabled', 'Tab Deleted không tính vào Seats'],
          ['**Công ty khách hàng**', 'CRM › Companies › New + Existing + Churn risk + Unassigned = tổng số công ty', '—'],
        ],
      },
      /* ── §9 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§9 · Ranking', path: '/dashboards/ranking' },
      {
        kind: 'table',
        note: 'Chỉ tiêu Call, Talk, Social chat = **định mức mỗi ngày × ngày làm việc thực tế** (ngày làm việc của tháng − ngày nghỉ). Định mức nhập ở **KPI targets**.',
        cols: COLS,
        rows: [
          [kw('**Ranking index**', 'xếp hạng sales, process index'), 'Ranking › Process index', 'Thứ hạng của nhân viên sales theo **Total sales activity** (số tuyệt đối, cao nhất = 1)', '—'],
          [kw('**Call**', 'cuộc gọi KPI, số cuộc gọi'), 'Ranking › Process index', 'Cuộc gọi **được nghe máy từ 5 giây trở lên**. Chỉ tiêu: Calls / day (30) × ngày làm việc thực tế', '—'],
          [kw('**Talk (minutes)** · **Social chat** · **Meeting**', 'phút đàm thoại, chat, gặp khách'), 'Ranking › Process index', 'Chỉ tiêu: Talk 30 phút / ngày và Social chat 15 / ngày, nhân ngày làm việc thực tế; Meeting **2 / tháng**, không nhân theo ngày. **%** = thực tế ÷ chỉ tiêu', '—'],
          [kw('**Day-offs** · **Working days** · **Days worked**', 'ngày nghỉ, ngày công'), 'Ranking (cột Day-offs), KPI targets', 'Working days: ngày làm việc của tháng. Days off: nhập tay, có thể lẻ 0.5. Days worked = Working days − Days off', 'Người có Working days = **N/A** chưa được nhập, nên **không có chỉ tiêu**'],
          [kw('**KPI Rev** · **Rev** · **Rev %**', 'chỉ tiêu doanh thu, doanh thu sales, tỷ lệ đạt'), 'Ranking › Business results', '**KPI Rev**: chỉ tiêu doanh thu cá nhân trong kỳ (*Revenue allocated* ở KPI targets). **Rev**: doanh thu đã xuất hoá đơn, chưa VAT. **Rev %** = Rev ÷ KPI Rev', 'Tổng Rev của mọi team = doanh thu hoá đơn trong kỳ (§3 · Revenue by job category). **Allocated** ở KPI targets = tổng KPI Rev của các thành viên; *Team commitment* là cam kết của cả team'],
          [kw('**Billing revenue › Quantity** · **New customer**', 'số hoá đơn, khách hàng mới'), 'Ranking › Business results', '**Quantity**: số hoá đơn đã xuất trong kỳ. **New customer**: số hoá đơn cho khách mới', '—'],
          [kw('**Opportunities › Quantity** · **Proposal amount**', 'cơ hội bán hàng, báo giá, giá trị đề xuất'), 'Ranking › Business results', 'Số báo giá **tạo trong kỳ** của từng người. **Proposal amount** = tổng **Value** của các báo giá đó (§14): mỗi báo giá lấy một option, trước VAT, sau chiết khấu. Ô **TOTAL** để chọn xem theo loại / trạng thái', 'Sales dashboard › Quotation của cùng team, cùng kỳ'],
          [kw('**Purchase Order › Quantity** · **Amount (excl. VAT)**', 'PO, đơn đặt hàng'), 'Ranking › Purchase Order', 'Số đơn đặt hàng và tổng giá trị chưa VAT trong kỳ', 'Khác Billing revenue: PO là đơn đặt hàng, hoá đơn có thể xuất ở kỳ khác'],
        ],
      },

      /* ── §10 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§10 · Jobseeker users', path: '/users/jobseeker-users' },
      {
        kind: 'table',
        cols: COLS,
        rows: [
          [kw('**Accounts** · **Active** · **Unverified** (trước đây: *Inactive*) · **Deactivated** · **New this month**', 'tài khoản ứng viên, người tìm việc, chưa xác thực, chưa kích hoạt, inactive'), 'Jobseeker users (card)', 'Theo tooltip. **Accounts**: mọi tài khoản từ trước tới nay. **Active**: đăng nhập được. **Unverified** (trước 25/12/2026 ghi *Inactive*): **chưa xác minh email hoặc số điện thoại** nên chưa đăng nhập được — chủ yếu là tài khoản chuyển từ hệ thống cũ chưa đăng nhập lại, một phần là tài khoản HQ tạo mà người dùng chưa mở thư mời. **Deactivated**: bị HQ khoá. **New this month**: tạo trong tháng này', 'New this month = Service › **New accounts** (kỳ tháng này). Unverified = nhóm **Unverified** trên Service. Accounts = Active + Unverified + Deactivated + Deleted; chưa có card Deleted nên cộng 3 card sẽ thiếu đúng số đó (§8)'],
          [kw('**CVs** · **Applied** (cột)', 'số CV của ứng viên, số đơn của ứng viên'), 'Jobseeker users (cột), trang chi tiết', '**CVs**: số CV của tài khoản. **Applied**: số đơn tài khoản đã nộp', 'Số dòng ở khối **CVs / resumes** và **Applications** trong trang chi tiết'],
        ],
      },

      /* ── §11 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§11 · Company users', path: '/users/company-users' },
      {
        kind: 'table',
        cols: COLS,
        rows: [
          [kw('**Seats** · **Active** · **Invited** · **Cancelled** · **Disabled**', 'tài khoản nhà tuyển dụng, người dùng công ty, thư mời'), 'Company users (card, tab)', 'Theo tooltip. **Seats**: mọi tài khoản đăng nhập của công ty khách hàng. **Active**: đã vào hệ thống và đang bật. **Invited**: chưa đặt mật khẩu. **Cancelled**: thư mời bị huỷ trước khi đăng ký. **Disabled**: bị tắt quyền truy cập. Invited gần như toàn bộ là **tài khoản nhà tuyển dụng chuyển từ hệ thống cũ** chưa đặt mật khẩu mới; chỉ vài tài khoản là thư mời thật', 'Seats = Active + Invited + Cancelled + Disabled. Tab **Deleted** không tính'],
          [kw('**Companies** · **New this month**', 'số công ty có tài khoản'), 'Company users (card)', '**Companies**: số công ty có ít nhất 1 tài khoản. **New this month**: tài khoản tạo trong tháng này', '—'],
          [kw('**Invite expired**', 'thư mời hết hạn'), 'Company users (cột Status), CRM › Company › Users', 'Tài khoản Invited có thư mời đã quá hạn. Dùng **Resend invite** để gửi lại', '—'],
        ],
      },

      /* ── §12 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§12 · Content' },
      {
        kind: 'table',
        cols: COLS,
        rows: [
          [kw('**Views**', 'lượt xem sự kiện, lượt xem thông báo'), 'Content › Notices & events (cột Views)', 'Số lượt xem bài trên Help center', '—'],
          [kw('**Pinned: n** · **Filters: n** · **Preview**', 'số job trong collection'), 'Content › Collections', '**Pinned: n**: collection chọn tay n job. **Filters: n**: collection lấy job theo n điều kiện. **Preview**: số job hiện có', 'Dòng bị gắn cờ trong Preview (job hết hạn / ẩn) **không hiện trên site**, nên site có thể ít hơn Preview'],
          [kw('**“x of y rows are hidden from the site”**', 'mục menu bị ẩn'), 'Content › Site navigation', 'Số mục menu đang tắt **Visible** trên tab đang xem', '—'],
        ],
      },

      /* ── §13 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§13 · Jobs và Companies' },
      {
        kind: 'table',
        cols: COLS,
        rows: [
          [kw('**Open, no applicants**', 'job chưa có đơn, job không có ứng viên'), 'Jobs (card *Overview*)', 'Job đang mở, **chưa có đơn nào**, và **đã đăng quá 7 ngày** (ghi chú *7+ days* trên card). Job mới đăng trong 7 ngày gần nhất không tính, vì chưa đủ thời gian để đánh giá', 'Card **thấp hơn** số job chưa có đơn trong danh sách; phần chênh là job mới đăng trong 7 ngày. Ví dụ 25/12/2026: card 1,315, danh sách 1,653'],
          [kw('**New** · **Existing** · **Churn risk** · **Unassigned**', 'khách mới, khách cũ, khách sắp mất, công ty chưa có sales'), 'CRM › Companies (card)', '**Existing**: công ty có hoá đơn **trên 0 ₫ trong 12 tháng gần nhất**. **New, Existing, Churn risk** chỉ đếm công ty **đã có Sales phụ trách**. **Unassigned**: công ty chưa được gán Sales', 'New + Existing + Churn risk + Unassigned = tổng số công ty. Nếu tính cả công ty chưa có Sales thì New và Churn risk sẽ lớn hơn — card thấp hơn là đúng'],
          [kw('**My customers**', 'khách của tôi'), 'CRM › Companies (card)', 'Công ty người đang đăng nhập phụ trách', 'Bằng **0** khi đăng nhập bằng tài khoản Admin dùng chung, vì tài khoản này không phụ trách công ty nào'],
        ],
      },

      /* ── §14 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§14 · Quotations', path: '/crm/quotations' },
      {
        kind: 'table',
        cols: COLS,
        rows: [
          [kw('**Value (excl. VAT)** — báo giá', 'giá trị báo giá, quotation value, ngôi sao Consider, option được chọn'), 'CRM › Quotations (cột Value, ô Value trang chi tiết) · thẻ Pipeline · Dashboard Sales › Quotation (§15) · Ranking › Proposal amount', 'Giá trị của **một** option, chọn theo thứ tự: option **Accepted** (đã Issue PO) › option **có sao Consider** › **option đầu tiên**. Các option là phương án thay thế, không cộng dồn. Tính **trước VAT, sau chiết khấu** (dòng *After discount*). Sắp xếp Highest / Lowest value, bộ lọc số tiền và dòng tổng của danh sách dùng cùng số này. Áp dụng từ 29/12/2026; số báo giá cũ đã tính lại', 'Cột Value = ô Value trang chi tiết = thẻ Pipeline của cùng báo giá. **Khác** *Total after VAT* của option (đã cộng VAT 8%)'],
        ],
      },

      /* ── §15 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§15 · Dashboard Sales', path: '/dashboards/sales' },
      {
        kind: 'table',
        note: 'Người đã nghỉ tính vào **team cũ** của họ, ở cả ba phần và file Export Excel — nên card trái và tổng card phải của cùng team luôn bằng nhau.',
        cols: COLS,
        rows: [
          [kw('**Invoice value** · **Invoices by day**', 'doanh thu hoá đơn, hoá đơn theo ngày, invoice'), 'Sales › Invoice', 'Tổng hoá đơn **đã xuất** trong kỳ, **trước VAT, sau chiết khấu**, theo **ngày xuất** (giờ Việt Nam). Không tính hoá đơn đã huỷ và hoá đơn 0 ₫', 'Invoice value (*This period*) = Total của Invoices by day, cùng team, cùng kỳ'],
          [kw('**Quotation value** · **Quotations by day**', 'giá trị báo giá, báo giá theo ngày, quotation'), 'Sales › Quotation', 'Tổng **Value** (§14) của báo giá **tạo trong kỳ**, mọi trạng thái (*Draft · Sent · Declined · Accepted · Expired*). Nhiều báo giá cho cùng khách thì **cộng dồn**', 'Quotation value = Total của Quotations by day = tổng các dòng **By status** = **Ranking › Proposal amount** (cùng team, cùng kỳ)'],
          [kw('**Sales activities** · **Sales activities by day**', 'hoạt động bán hàng, cuộc gọi, chat, gặp khách'), 'Sales › Sales Activities', 'Số hoạt động bán hàng trong kỳ: cuộc gọi, chat mạng xã hội, gặp khách', 'Sales activities (*This period*) = Total của Sales activities by day, cùng team, cùng loại hoạt động, cùng kỳ'],
          [kw('**Previous period** (*Month · Quarter · H1 · H2 · Year*)', 'kỳ trước, so sánh kỳ'), '3 card bên trái của Sales', '**Month · Quarter · Year**: so với **cùng số ngày** của kỳ liền trước (01/12–29/12 so với 01/11–29/11). **H1** so với H2 năm trước; **H2** so với H1 cùng năm', '—'],
        ],
      },

      { kind: 'p', text: 'Cập nhật 29/12/2026.' },
    ],
  },
}
