import type { PageDoc } from '../docs'

/* Viết 25/12/2026 từ "Hướng dẫn sử dụng Admin" (user-guide-admin.zip, file 01 và 02),
   ảnh chụp production 25/12/2026, kỳ This month (01/12 → 25/12). File nguồn ở
   _source-files/ (không commit). Ảnh đã làm mờ sẵn trong bộ nguồn: public/shots/dashboards/.

   Trang Service thay cho trang Product cũ (dashboard-product → dashboard-service):
   Product dashboard đã đổi tên thành Service, đường dẫn /dashboards/service.

   Cố ý KHÔNG đưa lên trang (việc của ticket / dev, không phải hướng dẫn):
   - Mã ticket quy tắc gắn nhãn CV IT / Non-IT (SRM-2291) và câu "số có thể thay đổi".
   - Revenue by job category: tổng thấp hơn tổng hoá đơn ở Invoices (mục S0 xác minh số liệu).
   Khi dev chốt điểm trên thì bổ sung vào §8 của Sales planning.

   25/12/2026 chiều (user-guide-update.zip, câu trả lời của Phong): Service › CVs used to apply có
   số tháng 12; phễu Reached stage chỉ có dữ liệu từ 21/12, Current stage đủ dữ liệu cũ; nhóm
   Unverified = chưa xác minh email / số điện thoại.

   25/12/2026 (user-guide-admin (2).zip, câu trả lời SRM-2323 của anh Long): thêm quy tắc kỳ trước
   thiếu ngày thì ẩn cả kỳ, Live postings = cuối ngày đã kết thúc (không so với trang Jobs), khối
   lưu ý tháng 12/2026 ở §7. Ranking › New customer chưa xác nhận quy tắc 12 tháng cho Ranking
   (chỉ xác nhận cho card Companies) — bỏ quy tắc khỏi §3 của Ranking cho tới khi dev xác nhận.

   29/12/2026 (user-guide-admin (3).zip): Ranking › Proposal amount dùng quy tắc Value của báo giá
   (SRM-2332). Không đưa lên: SRM-2326 (Applications per paid posting sắp chỉ đếm đơn vào job trả
   phí) — [Đang xác minh], chưa deploy.

   Ranking (call-ranking) viết 25/12/2026 từ user-guide-admin (1).zip, file 09, ảnh
   public/shots/ranking/. Cố ý KHÔNG đưa lên trang: công thức Total sales activity
   (theo số trên màn hình = Call + Social chat + Meeting × 10, chỉ tiêu = chỉ tiêu Call +
   chỉ tiêu Social chat, không cộng Meeting, không có Talk) — đang chờ dev xác nhận. Khi
   chốt thì thêm vào §4 và vào Từ điển chỉ số.

   Sales (dashboard-sales) viết 29/12/2026 từ user-guide-admin (4).zip, file 14 (ảnh production
   29/12/2026, tên đã làm mờ sẵn: public/shots/dashboards/sd-*). Thay trang tóm tắt cũ trong
   docs.ts (phễu bán, cơ cấu hoạt động — không còn trên dashboard mới). Người đã nghỉ tính vào
   team cũ: SRM-2329, từ 29/12/2026. By status: nhãn Declined chưa rõ ứng với trạng thái nào của
   báo giá (trang Quotations không có Declined) — không giải thích. */

const shotIn = (dir: string) => (file: string, caption: string, note?: string) => ({
  kind: 'shot' as const,
  src: `/shots/${dir}/${file}`,
  where: 'Admin' as const,
  caption,
  ...(note ? { note } : {}),
})
const shot = shotIn('dashboards')
const rshot = shotIn('ranking')

export const DASHBOARDS_PAGE_DOCS: Record<string, PageDoc> = {
  /* ══ Sales ═════════════════════════════════════════════════════════════════ */
  'dashboard-sales': {
    story:
      'Là người đọc tài liệu này, tôi muốn biết **Sales dashboard đếm hoá đơn, báo giá và hoạt động bán hàng thế nào**, so kỳ trước ra sao, để đọc đúng số của từng team và từng người.',
    logic: [
      'Ba phần — **Invoice**, **Quotation**, **Sales Activities** — mỗi phần hai card: bên trái **so với kỳ trước**, bên phải **theo từng ngày**, chồng cột theo team hoặc theo người.',
      'Tiền luôn là **trước VAT, sau chiết khấu**. Hoá đơn tính theo **ngày xuất**; báo giá theo **ngày tạo**, mỗi báo giá lấy **một** option (§6).',
      '**Người đã nghỉ vẫn tính vào team cũ**, nên card bên trái và tổng card bên phải của cùng team luôn bằng nhau (§4).',
    ],
    how: [
      'Chọn **Period** và team ở thanh trên cùng — mọi card đổi theo.',
      'Muốn so với kỳ trước theo quý / nửa năm / năm: đổi ô **Month** trên card bên trái (§2).',
      'Muốn xem từng người: chọn một team ở thanh trên cùng, hoặc ở ô team của từng card (§3, §4).',
      'Cần số để gửi đi: **Export Excel** trên card đó (§8).',
    ],
    blocks: [
      { kind: 'h', text: '§1 · Tóm lại' },
      {
        kind: 'table',
        note: 'Định nghĩa và cách đối chiếu từng số: **Metrics dictionary** §15.',
        cols: ['Phần', 'Card bên trái (so kỳ trước)', 'Card bên phải (theo ngày)', 'Đếm cái gì', 'Đọc chi tiết ở'],
        rows: [
          ['Invoice', 'Invoice value', 'Invoices by day', 'Hoá đơn đã xuất, theo ngày xuất', '§5'],
          ['Quotation', 'Quotation value', 'Quotations by day', 'Báo giá tạo trong kỳ, mỗi báo giá một option', '§6'],
          ['Sales Activities', 'Sales activities', 'Sales activities by day', 'Cuộc gọi, chat mạng xã hội, gặp khách', '§7'],
        ],
      },

      { kind: 'h', text: '§2 · Bộ lọc chung và so kỳ trước', path: '/dashboards/sales' },
      shot('sd-1-invoice.jpg', 'Đầu trang Sales: **Period** và **All teams**, nút **Print** góc phải. Phần **Invoice**: *Invoice value* (trái, kỳ này đỏ, kỳ trước xanh) và *Invoices by day* (phải, chồng cột theo team).', 'Ảnh production 29/12/2026, kỳ This month. Tên tài khoản đã làm mờ.'),
      {
        kind: 'list',
        heading: 'Thanh trên cùng',
        items: [
          '**Period** — kỳ chung của cả trang, mặc định **This month**. Chọn *Today · This month · This quarter · Year to date*, hoặc **Time range** (từ ngày → đến ngày, bấm *Apply*).',
          '**All teams** — xem tất cả, hoặc một team (*HCM Sales Team 1 · HCM Sales Team 2 · KR Sales Team*).',
          'Đổi Period hoặc team ở đây thì **mọi card đổi theo**. Mỗi card vẫn có bộ lọc riêng để xem khác đi mà không ảnh hưởng card khác.',
          'Ngày tính theo **giờ Việt Nam**; một tuần tính **từ thứ Năm đến thứ Tư**. Dòng **As of …** dưới tên card là thời điểm số được đọc.',
        ],
      },
      { ...shot('sd-4-period.jpg', 'Ô **Period**: các kỳ có sẵn và **Time range**.'), size: 'sm' as const },
      {
        kind: 'table',
        heading: 'Card bên trái: ô chọn kiểu so sánh',
        note: 'Trên card: **This period · Previous period · Change** (tăng xanh, giảm đỏ). Hai đường vẽ chồng theo cùng vị trí ngày. **Month** vẽ theo ngày, **Quarter** theo tuần, **H1 · H2 · Year** theo tháng.',
        cols: ['Lựa chọn', 'Kỳ này', 'Kỳ trước'],
        rows: [
          ['**Month**', 'Tháng này đến hôm nay', 'Cùng số ngày của tháng trước (01/12–29/12 so với 01/11–29/11)'],
          ['**Quarter**', 'Quý này đến hôm nay', 'Cùng số ngày của quý trước'],
          ['**H1**', '01/01–30/06 năm nay', 'Nửa năm liền trước: 01/07–31/12 năm trước'],
          ['**H2**', '01/07–31/12 năm nay', 'Nửa năm liền trước: 01/01–30/06 cùng năm'],
          ['**Year**', 'Năm nay đến hôm nay', 'Cùng số ngày của năm trước'],
        ],
      },
      { ...shot('sd-5-so-sanh-ky.jpg', 'Ô chọn kiểu so sánh trên card bên trái.'), size: 'sm' as const },

      { kind: 'h', text: '§3 · Card theo ngày (bên phải)' },
      {
        kind: 'list',
        items: [
          'Cột chồng theo **team** khi xem All teams, theo **người** khi chọn một team.',
          '**Total · Teams** (hoặc **People**) **· Highest**: tổng kỳ, số team / người, team / người cao nhất. Dưới chart, **Total for the period** là thanh tổng của từng team / người.',
          'Bấm tên trong chú thích để ẩn / hiện team hoặc người đó.',
          'Màu: các sắc xanh dương; **No team** màu xám — người không thuộc team nào, ví dụ tài khoản Admin.',
          'Ô team của card: Invoice và Quotation chọn **theo team**; Sales Activities chọn được **team hoặc từng người** trong team.',
        ],
      },
      { ...shot('sd-6-chon-team-nguoi.jpg', '**Sales activities by day**: ô team mở ra, chọn được cả team lẫn từng người trong team.', 'Tên nhân viên đã làm mờ.'), size: 'md' as const },

      { kind: 'h', text: '§4 · Xem một team' },
      shot('sd-7-loc-team.jpg', 'Chọn **HCM Sales Team 1** ở thanh trên cùng: card bên phải chia theo **6 người** của team. *Invoice value* = *Invoices by day* = **32.5 M ₫**.', 'Tên nhân viên đã làm mờ.'),
      {
        kind: 'list',
        items: [
          'Người xếp theo tên (A → Z). Thành viên **không có số trong kỳ vẫn hiện**, với 0 ₫.',
          '**Người đã nghỉ** (tài khoản ngưng hoạt động) vẫn tính vào **team cũ**: có số trong kỳ thì hiện một dòng theo tên, chung danh sách với các thành viên; không có số thì không hiện. Áp dụng cho cả ba phần và file Export Excel.',
          'Nhờ vậy, với cùng team và cùng kỳ, **card bên trái luôn bằng tổng card bên phải**. Lệch nhau mới là lỗi.',
        ],
      },

      { kind: 'h', text: '§5 · Invoice' },
      {
        kind: 'list',
        items: [
          '**Invoice value**: tổng hoá đơn **đã xuất** trong kỳ, **trước VAT, sau chiết khấu**, theo **ngày xuất hoá đơn**.',
          'Không tính hoá đơn **đã huỷ** và hoá đơn **0 ₫**.',
        ],
      },

      { kind: 'h', text: '§6 · Quotation' },
      shot('sd-2-quotation.jpg', 'Phần **Quotation**: *Quotation value* (trái) và *Quotations by day* (phải), có thêm bảng **By status** (*Draft · Sent · Declined · Accepted · Expired*) — tổng các dòng bằng Total.'),
      {
        kind: 'list',
        items: [
          '**Quotation value**: tổng giá trị báo giá **tạo trong kỳ**, mọi trạng thái, **trước VAT, sau chiết khấu**.',
          'Mỗi báo giá lấy **một** option: *Accepted* (đã Issue PO) › option **có sao Consider** › **option đầu tiên** — xem **Quotations §3**. Các option không bao giờ cộng lại.',
          'Nhiều báo giá cho cùng một khách thì **cộng dồn** — báo giá v1 và v2 cho cùng deal đều được tính.',
          'Cùng team, cùng kỳ: Quotation value = **Ranking › Proposal amount**.',
        ],
      },

      { kind: 'h', text: '§7 · Sales Activities' },
      shot('sd-3-sales-activities.jpg', 'Phần **Sales Activities**: *Sales activities* (trái) và *Sales activities by day* (phải), ô **All activities** để xem từng loại.'),
      {
        kind: 'list',
        items: [
          'Đếm số hoạt động bán hàng: **cuộc gọi, chat mạng xã hội, gặp khách**. Ô **All activities** để xem tất cả hoặc từng loại.',
          'Card bên phải chồng cột được theo team, theo người hoặc theo loại hoạt động.',
        ],
      },

      { kind: 'h', text: '§8 · Export Excel và in' },
      {
        kind: 'list',
        items: [
          '**Export Excel** trên mỗi card: tải dữ liệu của card theo bộ lọc đang chọn, cùng quy tắc người đã nghỉ ở §4.',
          'Nút in trên mỗi card in riêng card đó; **Print** góc trên in cả trang.',
        ],
      },
      { kind: 'p', text: 'Cập nhật 29/12/2026.' },
    ],
  },

  /* ══ Sales planning ══════════════════════════════════════════════════════ */
  'dashboard-sales-planning': {
    story:
      'Là người đọc tài liệu này, tôi muốn biết **mỗi chart trên Sales planning đếm cái gì, theo ngày nào**, để so kỳ này với kỳ trước mà không hiểu sai con số.',
    blocks: [
      { kind: 'h', text: '§1 · Tóm lại' },
      {
        kind: 'table',
        note: 'Đọc bảng này là biết chart nào trả lời câu hỏi nào. Các mục dưới đi theo thứ tự chart trên màn hình, từ trên xuống.',
        cols: ['Chart', 'Đếm cái gì', 'Theo ngày nào', 'Đọc chi tiết ở'],
        rows: [
          ['Applications per day', 'Đơn ứng tuyển mỗi ngày, kỳ này so kỳ trước', 'Ngày nộp đơn (giờ Việt Nam)', '§3'],
          ['New CVs per day', 'CV mới: CV tải lên + Saramin CV', 'Ngày tải lên / ngày tạo', '§4'],
          ['Applications — Job IT / Job Non-IT · New CVs — IT / Non-IT', 'Hai chart trên, chia theo nhãn IT', 'Như hai chart trên', '§5'],
          ['Live postings · Applications per paid posting', 'Job đang nhận hồ sơ; số đơn trên một job trả phí', 'Cuối mỗi ngày', '§6'],
          ['Free postings · Paid postings', 'Job miễn phí / trả phí: đang mở và mới', 'Cuối mỗi ngày', '§7'],
          ['Revenue by job category', 'Doanh thu xuất hoá đơn (chưa VAT) theo danh mục ngành nghề', 'Ngày hoá đơn, so cùng kỳ năm trước', '§8'],
        ],
      },

      { kind: 'h', text: '§2 · Thanh công cụ và cách so kỳ', path: '/dashboards/sales-planning' },
      shot('sp-1-tong-quan.jpg', 'Đầu trang Sales planning: thanh **Period · Day / Week / Month · Filter**, nút **Print** góc phải, hai chart đầu là **Applications per day** và **New CVs per day**.'),
      {
        kind: 'table',
        cols: ['Điều khiển', 'Làm gì'],
        rows: [
          ['**Period**', 'Chọn kỳ xem: Hôm nay, Tuần này, Tháng này, Quý, Năm, hoặc tự chọn ngày. Mặc định **This month**.'],
          ['**Day / Week / Month**', 'Gom cột theo ngày, tuần hoặc tháng.'],
          ['**Filter**', 'Lọc theo khu vực và công ty.'],
          ['**Print**', 'In cả dashboard.'],
          ['Trên từng chart', 'Ô chọn kỳ riêng (mặc định theo Period chung), nút làm mới, **Export Excel** (tải dữ liệu của chart theo bộ lọc đang chọn), nút in riêng chart.'],
          ['Dòng **As of …**', 'Thời điểm số liệu được đọc.'],
        ],
      },
      {
        kind: 'p',
        text: 'Ba số **This period · Previous period · Change** so kỳ đang chọn với **kỳ liền trước có cùng độ dài**. Xem 01/12–25/12 thì kỳ trước là 01/11–25/11, không phải cả tháng 11 — nên đầu tháng không bị so với một tháng đầy đủ.',
      },

      { kind: 'h', text: '§3 · Applications per day' },
      {
        kind: 'list',
        items: [
          'Số đơn ứng tuyển mỗi ngày. **Đường đỏ** là kỳ này, **đường xanh** là kỳ trước.',
          'Đếm theo **ngày nộp đơn, giờ Việt Nam**, gồm cả đơn ứng viên đã rút và đơn đã bị gỡ. Chart trả lời “hôm đó có bao nhiêu lượt nộp”, không phải “còn bao nhiêu đơn sống”.',
          'Ô **All** phía trên chart: xem tất cả, hoặc chỉ Job IT / Job Non-IT (nhãn ở §5).',
        ],
      },

      { kind: 'h', text: '§4 · New CVs per day' },
      {
        kind: 'list',
        items: [
          'Số CV mới mỗi ngày: **CV tải lên + Saramin CV**.',
          'Đếm theo **ngày tải lên / ngày tạo, giờ Việt Nam**. CV chuyển từ hệ thống cũ đếm theo **ngày tạo gốc**, không theo ngày chuyển — nên ngày chuyển dữ liệu không tạo ra một đỉnh giả.',
          'Một file tải lên rồi được chuyển thành Saramin CV **chỉ đếm 1 lần**.',
        ],
      },

      { kind: 'h', text: '§5 · Chia theo IT / Non-IT' },
      shot('sp-2-it-nonit.jpg', '**Applications — Job IT / Job Non-IT** (trái) và **New CVs — IT / Non-IT** (phải): cột chồng, màu đậm là IT.'),
      {
        kind: 'table',
        cols: ['Chart', 'Nhãn lấy từ đâu', 'Còn lại'],
        rows: [
          ['**Applications — Job IT / Job Non-IT**', 'Nhãn IT của **job tại lúc ứng viên nộp**. Không có thì lấy nhãn **hiện tại** của job.', 'Job Non-IT'],
          ['**New CVs — IT / Non-IT**', 'Nhãn IT của **version đầu tiên** của CV.', 'Non-IT'],
        ],
        note: 'Nhãn IT đi theo nhóm **IT Development & Data** trong Job taxonomy (**Master data §3**). Một đơn là “Job IT” vì job, không vì CV — một CV Non-IT nộp vào job IT vẫn đếm là Job IT.',
      },

      { kind: 'h', text: '§6 · Live postings và Applications per paid posting' },
      shot('sp-3-live-postings.jpg', '**Live postings** (trái) và **Applications per paid posting** (phải). Kỳ trước hiện “—” vì chưa đủ dữ liệu.'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì', 'Số lớn trên card'],
        rows: [
          ['**Live postings**', 'Số job đang nhận hồ sơ **vào cuối mỗi ngày**.', 'Số của **ngày cuối kỳ đã kết thúc**. Đang xem đến 25/12 thì card hiện số cuối ngày 24/12 — hôm nay chưa hết ngày.'],
          ['**Applications per paid posting**', 'Số đơn trong ngày ÷ số job trả phí đang mở trong ngày. Ngày không có job trả phí nào thì để trống.', '**Trung bình cả kỳ**.'],
        ],
        note: 'Dữ liệu job bắt đầu ghi từ **04/11/2026**. Kỳ trước thiếu dữ liệu — **dù chỉ vài ngày đầu** — thì **cả kỳ trước bị ẩn** (“—” hoặc *data incomplete*), không so một phần, và không phải 0. Vì vậy kỳ 01/11–25/11 bị ẩn dù có dữ liệu từ 04/11; từ tháng 01/2027 so với tháng 12/2026 mới đủ.',
      },
      {
        kind: 'warn',
        text: '**Đừng so card Live postings với số job Open trên trang Jobs ở cùng lúc.** Trang Jobs là số **ngay lúc xem**; card là số **cuối ngày hôm trước**. Hai số lệch nhau là đúng.',
      },

      { kind: 'h', text: '§7 · Free postings và Paid postings' },
      shot('sp-4-free-paid.jpg', '**Free postings** (trái) và **Paid postings** (phải): đường đỏ là job đang mở, đường vàng là job mới.'),
      {
        kind: 'table',
        cols: ['Đường', 'Đếm cái gì'],
        rows: [
          ['**Live free / Live paid**', 'Job miễn phí / trả phí **đang mở cuối mỗi ngày**.'],
          ['**New free / New paid**', 'Job **bắt đầu lượt đăng miễn phí / trả phí đầu tiên** trong ngày. Gia hạn hay đăng lại không đếm lại.'],
        ],
        note: 'Số trên card là số job đang mở vào ngày cuối kỳ, giống Live postings (§6).',
      },
      {
        kind: 'list',
        heading: 'Riêng tháng 12/2026 — job chuyển từ hệ thống cũ làm hai chart này lệch, không phải lỗi',
        items: [
          '**Live free 01/12–17/12 thấp hơn thực tế.** Job từ hệ thống cũ được chuyển sang theo từng đợt tới **18/12/2026**, nên Live free nhảy lên mỗi khi có đợt mới. Ví dụ 08/12 hiện 808; tính lại thì khoảng 2,540.',
          '**New free giảm mạnh từ 21/12** (từ 150–310 xuống 5–37 job mỗi ngày): sau đợt chuyển cuối chỉ còn job tạo trên hệ thống mới.',
          '**Live paid giảm từ 1,406 (01/12) xuống 92 (09/12):** 1,326 job trả phí từ hệ thống cũ hết hạn cùng lúc trong 06–10/12/2026, trong đó 1,289 job Top Job Unlimited. Không phải doanh số giảm. Kéo theo **Applications per paid posting** (§6) đầu tháng rất thấp (0.06–0.4) rồi tăng lại 2–4.7.',
          'Số cũ **không tính lại**. Từ tháng 01/2027 không còn ảnh hưởng này.',
        ],
      },

      { kind: 'h', text: '§8 · Revenue by job category' },
      shot('sp-5-revenue-category.jpg', '**Revenue by job category**: hai số tổng (kỳ này, cùng kỳ năm trước), mỗi danh mục một thanh, nhãn % hoặc **New** bên phải, dòng **Unattributed** cuối bảng.'),
      {
        kind: 'list',
        items: [
          'Doanh thu **xuất hoá đơn, chưa VAT**, theo danh mục ngành nghề, so với **cùng kỳ năm trước** (không phải kỳ liền trước như các chart khác).',
          '**Cách chia (Estimated):** mỗi hoá đơn được chia **đều** cho các job post trong đơn hàng, rồi theo danh mục của các job đó. Vì chia đều nên đây là con số ước tính, không phải doanh thu thật của từng danh mục.',
          '**Unattributed:** phần doanh thu không gắn được vào danh mục nào.',
          'Nhãn bên phải: **↑ / ↓ %** là tăng / giảm so với cùng kỳ năm trước; **New** là năm trước danh mục này không có doanh thu.',
          '“job posts to date” là tổng số job của danh mục **tính đến hiện tại**, không riêng kỳ đang xem.',
        ],
      },
      { kind: 'p', text: 'Cập nhật 25/12/2026.' },
    ],
  },

  /* ══ Service ═════════════════════════════════════════════════════════════ */
  'dashboard-service': {
    story:
      'Là người đọc tài liệu này, tôi muốn biết **6 tab của Service dashboard đếm gì và theo mốc nào**, để đọc đúng số ứng viên, CV, đơn, job và nguồn truy cập của cả hệ thống.',
    blocks: [
      { kind: 'h', text: '§1 · Tóm lại' },
      {
        kind: 'table',
        note: 'Mỗi tab trả lời một câu hỏi. Số đơn ở tab **Application** và **Jobs** khác **Main KPI** là có lý do — xem cột cuối.',
        cols: ['Tab', 'Trả lời câu hỏi', 'Điểm dễ nhầm', 'Đọc chi tiết ở'],
        rows: [
          ['Users', 'Có bao nhiêu tài khoản ứng viên mới, trạng thái ra sao, đăng ký bằng gì', 'Trạng thái là trạng thái **hiện tại**, không phải lúc tạo', '§3'],
          ['CV', 'CV mới đạt bao nhiêu, có tới được nhà tuyển dụng không, có được dùng để nộp không', 'CV chưa từng được quét đếm là **Qualified**', '§4'],
          ['Application', 'Đơn đi tới bước nào, rơi ở đâu, mất bao lâu', 'Chỉ có dữ liệu **từ 21/12/2026**', '§5'],
          ['Main KPI', 'Đơn, CV mới, người có CV đầu tiên mỗi ngày', 'Cùng quy tắc với Sales planning', '§6'],
          ['Jobs (Demand vs Supply)', 'Job mới và đơn vào chúng, theo danh mục / địa điểm / gói', 'Chỉ job **đăng lần đầu trong kỳ và còn mở**', '§7'],
          ['Source Attribution', 'Ứng viên đến từ nguồn nào', 'Nguồn của **lần truy cập đầu tiên**; ghi từ 21/12/2026', '§8'],
        ],
      },

      { kind: 'h', text: '§2 · Bộ lọc chung và các tab', path: '/dashboards/service' },
      shot('svc-0-bo-loc-va-tab.jpg', 'Đầu trang Service: **Period · Day / Week / Month · Filter**, **Print** góc phải, rồi 6 tab. Đang mở tab **Users**.'),
      {
        kind: 'p',
        text: 'Thanh công cụ giống **Sales planning §2**: Period, Day / Week / Month, Filter, Print; mỗi chart có ô chọn kỳ riêng, nút làm mới, **Export Excel** và nút in.',
      },

      { kind: 'h', text: '§3 · Tab Users' },
      shot('svc-1-users.jpg', 'Tab **Users**: Account status (vòng tròn), New accounts (cột theo ngày), Sign-up method (bánh), Segments (thanh ngang theo giới tính).'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì'],
        rows: [
          ['**Account status**', 'Tài khoản ứng viên **tạo trong kỳ**, chia theo trạng thái **hiện tại**. Một tài khoản tạo tháng này rồi bị xoá sẽ nằm ở Deleted, không ở Active.'],
          ['**New accounts**', 'Số tài khoản mới theo ngày / tuần / tháng, so với kỳ trước.'],
          ['**Sign-up method**', 'Cách đăng ký: Email, Google, Facebook, LinkedIn, Apple. Tài khoản cũ không có dữ liệu này nên được **suy ra từ cách đăng nhập**.'],
          ['**Segments**', 'Tài khoản mới chia theo Giới tính (hoặc tiêu chí khác ở ô chọn), đặt **Active** cạnh **All accounts**.'],
        ],
      },
      {
        kind: 'table',
        heading: 'Các trạng thái trong Account status',
        cols: ['Trạng thái', 'Nghĩa là'],
        rows: [
          ['**Active**', 'Đang hoạt động.'],
          ['**Unverified**', 'Chưa xác minh email hoặc số điện thoại nên chưa đăng nhập được. Trang Jobseeker users dùng cùng tên này.'],
          ['**Deactivated**', 'Saramin khoá tài khoản.'],
          ['**Withdrawn**', 'Ứng viên tự tắt tài khoản; bật lại được.'],
          ['**Deleted**', 'Tài khoản đã xoá. Khôi phục được trong **72 giờ**; sau đó dữ liệu cá nhân bị xoá, chỉ còn bản ghi ẩn danh — **vẫn được đếm**, nên số tài khoản mới của một kỳ đã qua không tụt đi.'],
        ],
      },

      { kind: 'h', text: '§4 · Tab CV' },
      shot('svc-2-cv-a.jpg', 'Tab **CV**, nửa trên: **CV status** (vòng tròn + By month created) và **CV delivery** (Sent / Not sent / Recalled).'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì'],
        rows: [
          ['**CV status**', 'CV **tạo trong kỳ**, theo trạng thái **hiện tại**. **Qualified rate** = tỷ lệ CV Qualified. **Silent leak** = tỷ lệ *Not enough information* + *Can’t read* — CV ứng viên tưởng đã xong nhưng chưa tới được nhà tuyển dụng. Biểu đồ **By month created** chia theo tháng tạo CV. CV **chưa từng được quét** đếm là Qualified.'],
          ['**CV delivery**', 'Đơn **trong kỳ**, theo việc CV có tới được nhà tuyển dụng không. **Sent**: đã gửi. **Not sent**: chưa gửi — gồm đơn có CV đang chờ duyệt và đơn bị Saramin từ chối ở hệ thống cũ. **Recalled**: đã thu hồi.'],
        ],
        note: 'Các trạng thái CV và đơn được giải thích đầy đủ ở **CV & Application statuses**.',
      },
      shot('svc-2-cv-b.jpg', 'Tab **CV**, nửa dưới: **CV source** (Saramin CV / Uploaded CV theo ngày) và **CVs used to apply** (đã dùng / chưa dùng, chia theo loại CV).'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì'],
        rows: [
          ['**CV source**', 'CV mới chia theo cách tạo: **Saramin CV** (tạo trên site) và **Uploaded CV** (tải file lên). Cộng hai loại = **New CVs** ở Main KPI.'],
          ['**CVs used to apply**', 'Trong số CV tạo trong kỳ, bao nhiêu CV đã được dùng nộp **ít nhất 1 lần**. Mỗi CV đếm 1 lần; số đơn tính **đến hôm nay**, nên con số của một kỳ cũ vẫn tăng dần. Chia theo loại CV, mỗi loại có tỷ lệ đã dùng / chưa dùng. Ví dụ tháng 12/2026: Uploaded 4,407 CV (3,193 đã dùng), Saramin CV 605 (217 đã dùng).'],
        ],
      },

      { kind: 'h', text: '§5 · Tab Application' },
      shot('svc-3-application.jpg', 'Tab **Application**: **Application funnel** (trái, đang ở chế độ Reached stage), **Stage conversion** và **Time between steps** (phải). Ô **Job** ở góc trên phải để xem riêng một job.'),
      {
        kind: 'warn',
        text: 'Chế độ **Reached stage** chỉ có dữ liệu **từ 21/12/2026** — ngày hệ thống bắt đầu ghi lịch sử chuyển bước, và không bổ sung được dữ liệu trước đó (card ghi *Recorded since 21/12*). Vì vậy với kỳ bắt đầu trước 21/12, số đơn ở chế độ này **ít hơn Main KPI**; đó là thiết kế, không phải lỗi. Chế độ **Current stage** có đủ dữ liệu cũ.',
      },
      {
        kind: 'list',
        heading: 'Application funnel',
        items: [
          'Các bước: **Applied → Sent to employer → Viewed by employer → In Process → Final Acceptance**.',
          '**Reached stage**: đếm đơn **đã từng tới** bước đó hoặc xa hơn, kể cả sau đó bị thu hồi, rút hoặc trượt. Dùng để xem phễu thật.',
          '**Current stage**: đếm đơn theo bước **đang đứng**, có đủ dữ liệu cũ. Dùng để xem đơn đang đọng ở đâu.',
          'Dòng đỏ **“failed here”** là số đơn bị loại ở bước đó.',
        ],
      },
      {
        kind: 'table',
        heading: 'Stage conversion',
        cols: ['Tỷ lệ', 'Công thức'],
        rows: [
          ['Sent rate', 'Sent ÷ Applied'],
          ['View rate', 'Viewed ÷ Sent'],
          ['Move-on rate', 'In Process ÷ Viewed'],
          ['Acceptance rate', 'Final Acceptance ÷ In Process'],
          ['Fail rate', 'Failed ÷ Sent'],
        ],
      },
      {
        kind: 'p',
        text: '**Time between steps**: thời gian trung bình (**Mean**) và trung vị (**Median**) giữa các bước, kèm **Avg time to hire**, số **Hires** và **Avg Saramin check**. Đơn **chưa tới bước sau thì không tính** — một đơn đang chờ không kéo dài con số trung bình.',
      },

      { kind: 'h', text: '§6 · Tab Main KPI' },
      shot('svc-4-main-kpi-a.jpg', 'Tab **Main KPI**: **Applications per day** và **New CVs per day**, kỳ này (đỏ) so kỳ trước.'),
      {
        kind: 'p',
        text: '**Applications per day**, **New CVs per day**, **Applications — Job IT / Job Non-IT** và **New CVs — IT / Non-IT** đếm **cùng quy tắc với Sales planning §3–§5**.',
      },
      shot('svc-4-main-kpi-b.jpg', 'Cuối tab **Main KPI**: hai chart IT / Non-IT và **New CV users per day**.'),
      {
        kind: 'p',
        text: '**New CV users per day**: số **người** có CV đầu tiên trong ngày, kể cả CV tạo lúc Onboarding. Mỗi người chỉ đếm **1 lần**, vào ngày có CV đầu tiên; các CV sau của họ chỉ đếm ở New CVs per day. Vì vậy New CV users luôn ≤ New CVs.',
      },

      { kind: 'h', text: '§7 · Tab Jobs (Demand vs Supply)' },
      {
        kind: 'warn',
        text: '“New postings” ở tab này là **job đăng lần đầu trong kỳ và vẫn đang mở**. Số đơn ở tab này chỉ là đơn vào **các job đó**, nên khác Main KPI (đếm mọi đơn trong kỳ).',
      },
      shot('svc-5-jobs-a.jpg', '**Demand vs supply** (trái: job mới và đơn theo danh mục) và **New postings by location** (phải: top 10 tỉnh / thành).'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì'],
        rows: [
          ['**Demand vs supply**', 'Job mới và số đơn theo danh mục. Hiện **top 10** theo cách sắp xếp đã chọn; đủ danh mục trong **Export Excel**. Mỗi job đếm **1 lần, ở danh mục chính**. Kèm số Job IT / Non-IT, số job có đơn và % job có đơn.'],
          ['**New postings by location**', 'Top 10 tỉnh / thành có nhiều job nhất. Một job đăng ở nhiều nơi thì **đếm ở mỗi nơi** — nên cộng các thanh lại sẽ lớn hơn số job mới.'],
        ],
      },
      shot('svc-5-jobs-b.jpg', '**Postings by package** (trái) và **Postings by category** (phải, nhóm Job IT / Job Non-IT luôn nằm trên), dưới cùng là danh sách **New postings**.'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì'],
        rows: [
          ['**Postings by package**', 'Job mới và số đơn theo từng gói. Có ô tìm gói, lọc, và ẩn gói không có job.'],
          ['**Postings by category**', 'Job mới, số job có đơn, lượt xem, số đơn, số đã gửi, số job hiện lương. Nhóm theo Job IT / Job Non-IT, dòng nhóm luôn nằm trên. Lượt xem **có tính cả bot**.'],
          ['**New postings** (cuối trang)', 'Danh sách từng job mới. Lọc theo gói, danh mục, địa điểm; bấm tiêu đề cột để sắp xếp. **Export Excel** lấy đủ mọi dòng theo bộ lọc, không chỉ trang đang xem.'],
        ],
      },

      { kind: 'h', text: '§8 · Tab Source Attribution' },
      shot('svc-6-source-attribution.jpg', 'Tab **Source Attribution**: **Applications by source** (trái) và **Top sources** (phải). Thanh dài nhất cuối biểu đồ là **Not recorded**.'),
      {
        kind: 'table',
        cols: ['Chart', 'Đếm cái gì'],
        rows: [
          ['**Applications by source**', 'Đơn trong kỳ chia theo nguồn (source / medium) của **lần truy cập đầu tiên** của ứng viên — kênh đưa họ đến lần đầu, không phải kênh của lần nộp.'],
          ['**Top sources**', 'Số đăng ký, CV mới và đơn theo từng nguồn. Có tìm kiếm, lọc theo medium, sắp xếp theo cột.'],
        ],
      },
      {
        kind: 'list',
        items: [
          'Số liệu đọc từ dữ liệu truy cập **của chính hệ thống**, không phải GA4, nên không có độ trễ đồng bộ.',
          '**Not recorded**: ứng viên nộp trước khi hệ thống bắt đầu ghi nguồn (**21/12/2026**), hoặc dữ liệu đã bị xoá. Kỳ càng lùi về trước ngày đó thì dòng này càng lớn.',
          '**Visits** và **Conversion** cần dữ liệu phiên của GA4 nên dashboard này không hiển thị.',
        ],
      },
      { kind: 'p', text: 'Cập nhật 25/12/2026.' },
    ],
  },
  /* ══ Ranking ═════════════════════════════════════════════════════════════ */
  'call-ranking': {
    story:
      'Là người đọc tài liệu này, tôi muốn biết **Ranking xếp nhân viên sales theo cái gì và mỗi cột đếm gì**, và **chỉ tiêu của từng người được tính ra sao**.',
    logic: [
      'Xếp hạng nhân viên sales theo **tổng hoạt động bán hàng** (Total sales activity). Chỉ cuộc gọi **được nghe máy từ 5 giây trở lên** mới tính là cuộc gọi KPI.',
      'Chỉ tiêu Call, Talk, Social chat = **định mức mỗi ngày × số ngày làm việc thực tế** của người đó; Meeting tính theo tháng.',
    ],
    how: [
      'Chọn **Day / Month / Range** và kỳ, lọc team nếu cần → đọc 3 tab.',
      'Đầu tháng: bấm **Enter KPI & Day off** để nhập ngày làm việc, ngày nghỉ và chỉ tiêu doanh thu, nếu không cả tháng không có chỉ tiêu.',
    ],
    blocks: [
      { kind: 'h', text: '§1 · Tóm lại' },
      {
        kind: 'table',
        note: 'Đọc bảng này là biết tab nào trả lời câu hỏi nào. Định nghĩa từng con số và cách đối chiếu nằm ở **Metrics dictionary** §9.',
        cols: ['Phần', 'Trả lời câu hỏi', 'Đọc chi tiết ở'],
        rows: [
          ['Thanh công cụ', 'Xem kỳ nào, team nào; xuất CSV', '§2'],
          ['**Business results**', 'Mỗi người có bao nhiêu cơ hội, hoá đơn, doanh thu, đạt bao nhiêu % chỉ tiêu doanh thu', '§3'],
          ['**Purchase Order**', 'Mỗi người có bao nhiêu đơn đặt hàng (PO), giá trị bao nhiêu', '§4'],
          ['**Process index**', 'Thứ hạng theo hoạt động bán hàng: gọi, đàm thoại, chat, gặp khách so với chỉ tiêu', '§5'],
          ['**KPI targets**', 'Nhập định mức, ngày nghỉ, chỉ tiêu doanh thu cho từng người', '§6'],
        ],
      },

      { kind: 'h', text: '§2 · Thanh công cụ', path: '/dashboards/ranking' },
      {
        kind: 'table',
        cols: ['Điều khiển', 'Làm gì'],
        rows: [
          ['**Day / Month / Range**', 'Xem theo ngày, theo tháng, hoặc một khoảng ngày tự chọn.'],
          ['Ô chọn kỳ', 'Ví dụ `2026-12`.'],
          ['**All teams**', 'Lọc theo team (HCM Sales Team 1, HCM Sales Team 2, …).'],
          ['**Enter KPI & Day off**', 'Mở trang **KPI targets** (§6).'],
          ['**Export CSV**', 'Xuất bảng đang xem.'],
          ['Nút ▥', 'Ẩn / hiện cột.'],
        ],
      },
      { kind: 'p', text: 'Mỗi team có một dòng **All team** cộng tổng các thành viên.' },

      { kind: 'h', text: '§3 · Business results' },
      rshot('rank-1-business-results.jpg', 'Tab **Business results**: mỗi team một khối, dòng **All team** là tổng của team. Tên nhân viên đã làm mờ.'),
      {
        kind: 'table',
        cols: ['Cột', 'Ý nghĩa'],
        rows: [
          ['**Day-offs**', 'Số ngày nghỉ trong kỳ, nhập ở KPI targets, có thể lẻ 0.5.'],
          ['**KPI Rev**', 'Chỉ tiêu doanh thu của người đó trong kỳ — chính là **Revenue allocated** nhập ở KPI targets.'],
          ['**Opportunities › Quantity**', 'Số cơ hội bán hàng (báo giá) trong kỳ. Ô **TOTAL** để chọn xem theo từng loại / trạng thái cơ hội.'],
          ['**Opportunities › Proposal amount**', 'Tổng **Value** của các báo giá đó — mỗi báo giá lấy **một** option: Accepted › có sao Consider › option đầu tiên, trước VAT, sau chiết khấu (xem **Quotations §3**). Khớp với số báo giá trên Sales dashboard của cùng team, cùng kỳ.'],
          ['**Billing revenue › Quantity**', 'Số hoá đơn đã xuất trong kỳ.'],
          ['**Billing revenue › New customer**', 'Số hoá đơn cho **khách mới**.'],
          ['**Billing revenue › Rev**', 'Doanh thu đã xuất hoá đơn, **chưa VAT**.'],
          ['**Billing revenue › Rev %**', 'Rev ÷ KPI Rev. Ví dụ 26,350,000 ÷ 98,656,433 = 26.71%.'],
        ],
      },

      { kind: 'h', text: '§4 · Purchase Order' },
      rshot('rank-2-purchase-order.jpg', 'Tab **Purchase Order**: số PO và tổng giá trị chưa VAT của từng người.'),
      {
        kind: 'list',
        items: [
          '**Quantity:** số đơn đặt hàng (PO) của người đó trong kỳ.',
          '**Amount (excl. VAT):** tổng giá trị PO, chưa VAT.',
          'Ô **TOTAL**: chọn xem theo loại PO.',
        ],
      },
      {
        kind: 'warn',
        text: '**Số PO không bằng Billing revenue, và không phải lỗi.** PO là đơn đặt hàng; Billing revenue là hoá đơn đã xuất. Một PO ký trong tháng có thể xuất hoá đơn tháng sau (hoặc ngược lại), nên hai tab lệch nhau là bình thường. Doanh thu luôn đọc theo hoá đơn.',
      },

      { kind: 'h', text: '§5 · Process index' },
      rshot('rank-3-process-index.jpg', 'Tab **Process index**: mỗi chỉ số hiện **thực tế / chỉ tiêu** và **%**. Nhãn **Member / Manager** cạnh tên là vai trò trong team.'),
      {
        kind: 'table',
        cols: ['Cột', 'Ý nghĩa'],
        rows: [
          ['**Ranking index**', 'Thứ hạng, xếp theo **Total sales activity** (số tuyệt đối, cao nhất = 1).'],
          ['**Day-offs**', 'Ngày nghỉ trong kỳ.'],
          ['**Call**', 'Cuộc gọi KPI — **được nghe máy ≥ 5 giây** — / chỉ tiêu.'],
          ['**Talk (minutes)**', 'Số phút đàm thoại / chỉ tiêu.'],
          ['**Social chat**', 'Số cuộc chat qua mạng xã hội / chỉ tiêu.'],
          ['**Meeting**', 'Số buổi gặp khách / chỉ tiêu tháng.'],
          ['**Total sales activity**', 'Tổng hoạt động bán hàng / chỉ tiêu. Đây là cột dùng để xếp hạng.'],
          ['Các cột **%**', 'Thực tế ÷ chỉ tiêu. **Xanh** = đạt hoặc gần đạt, **vàng** = trung bình, **đỏ** = thấp.'],
        ],
      },
      {
        kind: 'example',
        heading: 'Ví dụ — chỉ tiêu tháng 12/2026 của một người nghỉ 2 ngày',
        scenario: 'Tháng 12/2026 có 23 ngày làm việc. Nhân viên nghỉ 2 ngày → **21** ngày làm việc thực tế.',
        cols: ['Chỉ số', 'Cách tính', 'Chỉ tiêu'],
        rows: [
          ['Call', '30 × 21', '**630**'],
          ['Talk (minutes)', '30 × 21', '**630** phút'],
          ['Social chat', '15 × 21', '**315**'],
          ['Meeting', 'theo tháng, không nhân theo ngày', '**2**'],
        ],
        note: 'Hai người cùng team có chỉ tiêu khác nhau nếu số ngày nghỉ khác nhau, nên so **%** chứ đừng so số tuyệt đối.',
      },

      { kind: 'h', text: '§6 · KPI targets (nút Enter KPI & Day off)' },
      rshot('rank-4-kpi-targets.jpg', 'Trang **KPI targets**: chọn Month và Team, định mức ở **Rates**, chỉ tiêu doanh thu team ở **Totals**, từng người ở **Per salesperson**.'),
      {
        kind: 'table',
        cols: ['Phần', 'Nhập gì'],
        rows: [
          ['**Month · Team**', 'Tháng và team đang nhập.'],
          ['**Rates** (định mức)', 'Work day: số ngày làm việc của tháng. Calls / day: 30. Talk minutes / day: 30. Social chats / day: 15. Meetings / month: 2.'],
          ['**Totals › Team commitment** (VND / tháng)', 'Chỉ tiêu doanh thu cam kết của cả team. Phải chọn một team mới nhập được. *Allocated* = tổng chỉ tiêu doanh thu đã chia cho từng người bên dưới.'],
          ['**Per salesperson**', 'Working days; Days off (có thể lẻ 0.5); Days worked = Working days − Days off; Calls, Talk (min), Chats, Meetings — chỉ tiêu tự tính từ định mức; **Revenue allocated** — chỉ tiêu doanh thu cá nhân, hiện thành **KPI Rev** ở Business results.'],
        ],
      },
      {
        kind: 'warn',
        text: 'Bấm **Save** để lưu. Người có Working days = **N/A** là chưa được nhập cho tháng đó và **không có chỉ tiêu** — các cột % của họ không có nghĩa cho tới khi nhập.',
      },
      { kind: 'p', text: 'Cập nhật 29/12/2026.' },
    ],
  },
}
