import type { PageDoc } from '../docs'

/* Viết 10/12/2026, đối chiếu svn-be origin/dev 3bacd2973 và saramin-vn-admin
   origin/dev e480a1b2 (cả hai đã nằm trên origin/main: svn-be v1.0.114+, admin v1.0.80+).

   Nguồn trong code:
   - svn-be 6143c6eb5 (04/12): StaffNoticePublisher.notifyPage, StaffPage,
     StaffPageReaderLookup (người đọc = giữ quyền read của trang, mọi scope trừ own,
     tài khoản active), CompanySignupService.verify / .assign,
     CompanyClaimService.raise, InquirySubmitService.persist.
   - svn-be faaf3b798 (07/12): ProductInquirySubmitService — Product inquiry báo cho
     người đọc trang Email inquiries (cùng quyền inquiry:read).
   - admin 3ee5557b (04/12): notification-bell.tsx, use-staff-notice-toasts.tsx
     (thẻ bật lên: 8 giây, tối đa 3 thẻ), use-staff-notifications.ts (hỏi 15 giây một
     lần, dừng khi tab ẩn, hỏi lại khi quay về), staff-notice-display.ts (câu chữ và
     nơi mở ra), staffNotifications.json.
   - Xoá sau 30 ngày: svn-be docs/DEBT.md D-NOTI-31. Giới hạn 5 liên hệ / ngày:
     InquirySubmitService.DAILY_LIMIT.

   Trang này là hướng dẫn cho người dùng admin của khách: chuông báo gì, ai được báo,
   test thế nào. Không mã ticket, không tên người, không tên bảng / tên hàm.

   ẢNH CHỤP: bell-01-dropdown.jpg chụp 10/12/2026 trên stg-admin (trang Products, tài
   khoản staging, 4 thông báo đều đã đọc). CÒN THIẾU: (1) một ảnh có chấm đỏ và dòng
   chưa đọc; (2) đầu mục 5 — một thẻ bật lên ở góc dưới bên phải, khoanh đỏ. Cả hai cần
   một việc mới thật đến lúc đang mở Admin (ví dụ gửi một liên hệ test trên staging).

   Ghi nhận khi đọc code, không đưa lên trang:
   - Hàng chờ CV review không có thông báo (bỏ khỏi phạm vi ngày 04/12).
   - Bốn loại thông báo hàng chờ không có dòng trong event catalog, nên không tạo
     được Automation rule gửi email cho chúng.
   - Người đọc bị giới hạn theo team vẫn được báo về sign-up / claim mà danh sách
     của họ có thể không hiện (DEBT D-NOTI-31, chấp nhận có chủ đích). */

export const ADMIN_BELL_PAGE_DOCS: Record<string, PageDoc> = {
  'admin-bell': {
    story:
      'Là nhân viên dùng trang Admin, tôi muốn biết **chuông báo cho tôi những việc gì, ai được báo, bấm vào thì mở ra đâu**, và **tự test được từng loại thông báo**.',
    blocks: [
      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '1. Tóm lại' },
      {
        kind: 'p',
        text: 'Chuông ở góc trên bên phải trang Admin báo cho từng nhân viên khi có việc mới. Bốn trang có việc mới là báo: **Sign-ups**, **Claim requests**, **Email inquiries** và **Product inquiries**.',
      },
      {
        kind: 'list',
        heading: 'Ba điều cần nhớ',
        items: [
          '**Ai xem được trang nào thì được báo việc mới của trang đó.** Không cần khai danh sách người phụ trách ở đâu cả.',
          '**Người tự làm ra việc thì không được báo** về việc của chính mình.',
          'Thông báo đến lúc đang mở Admin sẽ **bật lên một thẻ ở góc dưới bên phải**. Thẻ tắt rồi thì thông báo vẫn nằm trong chuông.',
        ],
      },
      {
        kind: 'table',
        heading: 'Trước đây và bây giờ',
        cols: ['Hạng mục', 'Trước đây', 'Bây giờ'],
        rows: [
          ['Việc mới ở Sign-ups, Claim requests, Email inquiries, Product inquiries', 'Không báo. Phải tự mở trang để xem', '**Báo lên chuông** cho mọi người xem được trang đó'],
          ['Một sign-up được giao cho một nhân viên', 'Không báo', '**Báo** cho người được giao'],
          ['Thông báo đến lúc đang mở Admin', 'Chỉ có chấm đỏ trên chuông', 'Chấm đỏ, **và một thẻ bật lên** ở góc dưới bên phải'],
          ['Độ trễ', 'Tối đa khoảng 60 giây', 'Tối đa khoảng **15 giây**'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '2. Chuông nằm ở đâu, đọc thế nào' },
      {
        kind: 'shot',
        src: '/shots/admin-bell/bell-01-dropdown.jpg',
        where: 'Admin',
        caption: 'Chuông nằm trên thanh đầu trang, bên trái tên tài khoản (khung đỏ nhỏ), và có ở **mọi trang** của Admin. Bấm chuông thì mở danh sách thông báo (khung đỏ lớn).',
        note: 'Ảnh chụp ngày 10/12/2026 trên môi trường staging. Cả bốn thông báo trong ảnh đều **đã đọc**, nên chuông không có chấm đỏ và không dòng nào nền xanh.',
      },
      {
        kind: 'table',
        cols: ['Bạn thấy', 'Nghĩa là'],
        rows: [
          ['**Chấm đỏ** trên chuông', 'Có ít nhất một thông báo chưa đọc. Chuông chỉ hiện chấm, **không hiện số**'],
          ['Dòng **nền xanh nhạt, chữ đậm**, có chấm xanh ở đầu', 'Thông báo chưa đọc'],
          ['Dòng nền trắng, chữ thường', 'Thông báo đã đọc'],
          ['Dòng chữ nhỏ bên dưới, ví dụ *5 minutes ago*', 'Thông báo đến cách đây bao lâu. Rê chuột vào để xem ngày giờ chính xác'],
          ['Nút **Mark all as read**', 'Đánh dấu đã đọc toàn bộ. Chấm đỏ biến mất'],
          ['Nút **Load more** ở cuối danh sách', 'Danh sách hiện 20 thông báo mới nhất. Bấm để xem 20 cái cũ hơn'],
        ],
      },
      {
        kind: 'list',
        items: [
          '**Bấm vào một thông báo:** thông báo thành đã đọc, và Admin mở đúng màn hình cần xử lý.',
          'Mỗi người chỉ thấy thông báo **của riêng mình**. Bạn đọc một thông báo thì người khác vẫn thấy thông báo của họ là chưa đọc.',
          'Thông báo **tự xoá sau 30 ngày**. Không có trang nào khác lưu lại danh sách này.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '3. Chuông báo những việc gì' },
      {
        kind: 'table',
        heading: 'Việc mới ở bốn trang',
        cols: ['Việc xảy ra', 'Dòng chữ trên chuông', 'Ai được báo', 'Bấm vào thì mở'],
        rows: [
          ['Nhà tuyển dụng đăng ký trên site công ty **và đã bấm link xác minh email**', '*New employer sign-up waiting in Sign-ups*', 'Mọi người xem được trang **Sign-ups**', '*CRM → Sign-ups*, lọc sẵn trạng thái **New**'],
          ['Một nhân viên giao một sign-up cho bạn (nút **Hand over**)', '*{Tên người giao} assigned a sign-up to you*', '**Chỉ người được giao**', '*CRM → Sign-ups*, lọc sẵn trạng thái **New**'],
          ['Sales gửi yêu cầu nhận một công ty Free data (nút **Ask for this company**)', '*{Tên sales} asked to claim {tên công ty}*', 'Mọi người xem được **tất cả yêu cầu** ở trang **Claim requests**, trừ chính sales đó', 'Hồ sơ công ty đó, tab **Claims & Assignments** — nơi duyệt yêu cầu'],
          ['Khách gửi biểu mẫu *Liên hệ qua email* trên site', '*New email inquiry*', 'Mọi người xem được trang **Email inquiries**', 'Trang chi tiết của liên hệ đó'],
          ['Khách gửi yêu cầu mua hàng (*Purchase inquiry*) từ trang sản phẩm', '*New product inquiry*', 'Mọi người xem được trang **Email inquiries**', 'Trang chi tiết của Product inquiry đó'],
        ],
        note: 'Các thông báo này **chỉ hiện trên chuông, không gửi email**. Riêng liên hệ qua email và Product inquiry vẫn gửi email tới hộp thư nhận đã khai trong *Settings*, như trước.',
      },
      {
        kind: 'table',
        heading: 'Các thông báo đã có từ trước, vẫn chạy như cũ',
        cols: ['Việc xảy ra', 'Ai được báo', 'Bấm vào thì mở'],
        rows: [
          ['Một báo giá cần bạn duyệt chiết khấu', 'Người duyệt được chỉ định', 'Báo giá đó'],
          ['Chiết khấu bạn xin đã được duyệt hoặc bị từ chối', 'Sales xin duyệt', 'Báo giá đó'],
          ['Yêu cầu nhận công ty của bạn đã được duyệt hoặc bị từ chối', 'Sales gửi yêu cầu', 'Hồ sơ công ty đó'],
          ['Bạn được giao phụ trách một công ty', 'Sales được giao', 'Hồ sơ công ty đó'],
          ['PO (đơn hàng) của bạn đã xuất hoá đơn, hoặc đã hết hạn', 'Sales phát hành PO', 'PO đó'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '4. Ai được báo' },
      {
        kind: 'p',
        text: 'Hệ thống không có danh sách “người phụ trách trang”. **Người phụ trách một trang là những người xem được danh sách của trang đó.** Quyền xem được cấp trong *Organisation → Roles & permissions*, ở ô **Read** của từng trang.',
      },
      {
        kind: 'table',
        cols: ['Trang', 'Dòng trong Roles & permissions', 'Được báo', 'Không được báo'],
        rows: [
          ['Sign-ups', '*Sign-ups* ▸ **Read**', 'Người xem được mọi sign-up, hoặc sign-up của cả team', 'Người chỉ xem được sign-up **giao cho chính mình**'],
          ['Claim requests', '*Claim requests* ▸ **Read**', 'Người xem được **mọi** yêu cầu', 'Sales chỉ xem được yêu cầu **của chính mình**'],
          ['Email inquiries và Product inquiries', '*Email inquiries* ▸ **Read**', 'Mọi người có quyền này', '—'],
        ],
        note: 'Theo thiết lập mặc định, role *sale_member* chỉ xem sign-up được giao cho mình và yêu cầu nhận công ty của mình, nên **không** nhận hai loại thông báo chung đó. Họ vẫn nhận thông báo khi được giao một sign-up.',
      },
      {
        kind: 'list',
        heading: 'Bốn luật đi kèm',
        items: [
          '**Không báo cho người tự làm.** Sales gửi yêu cầu nhận công ty không nhận thông báo về yêu cầu của mình. Tự giao sign-up cho chính mình cũng không nhận.',
          '**Tài khoản đã tắt (Inactive) không nhận** thông báo.',
          '**Đổi role có hiệu lực ngay** với thông báo kế tiếp. Thông báo đã phát trước lúc đổi thì không gửi bù, cũng không thu lại.',
          '**Mỗi việc báo một lần.** Sign-up chỉ báo lúc khách xác minh email. Yêu cầu nhận công ty chỉ báo lúc sales gửi; lúc Admin duyệt bước 1 thì không báo ai.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '5. Thẻ bật lên ở góc dưới bên phải' },
      {
        kind: 'table',
        cols: ['Câu hỏi', 'Trả lời'],
        rows: [
          ['Khi nào thẻ bật lên', 'Khi thông báo đến **trong lúc bạn đang mở Admin**'],
          ['Thông báo đến lúc chưa mở Admin', '**Không bật thẻ.** Mở Admin lên sẽ thấy chấm đỏ, thông báo nằm sẵn trong chuông'],
          ['Thẻ hiện bao lâu', '8 giây rồi tự tắt. Thông báo vẫn còn trong chuông, vẫn là chưa đọc'],
          ['Bấm vào thẻ', 'Thông báo thành đã đọc, và mở đúng màn hình — giống bấm trong chuông'],
          ['Nhiều thông báo đến cùng lúc', 'Từ 1 đến 3 cái: mỗi cái một thẻ. Từ 4 cái trở lên: **2 thẻ mới nhất**, và một thẻ thứ ba ghi *“N more new notification(s) in the bell”*'],
          ['Độ trễ', 'Admin hỏi có gì mới **15 giây một lần**. Thẻ có thể đến chậm tối đa chừng đó'],
          ['Đang xem tab khác của trình duyệt', 'Admin tạm ngừng hỏi. Quay lại tab Admin là hỏi ngay, và bật thẻ cho những gì đến trong lúc đó'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '6. Cách test' },
      {
        kind: 'list',
        heading: 'Chuẩn bị',
        items: [
          '**Tài khoản A — người nhận.** Role có tick **Read** ở cả ba dòng *Sign-ups*, *Claim requests*, *Email inquiries*. Ví dụ một tài khoản HQ Admin.',
          '**Tài khoản B — người thao tác.** Xin được công ty Free data và giao được sign-up. Ví dụ một tài khoản quản lý sales.',
          '**Tài khoản C — người không có quyền.** Role **không** tick *Email inquiries ▸ Read*.',
          'Mở A, B, C trên ba trình duyệt khác nhau, hoặc ba cửa sổ ẩn danh riêng. **Giữ tab Admin của A luôn hiện trên màn hình.**',
          'Một địa chỉ email **chưa từng đăng ký** nhà tuyển dụng, và mở được hộp thư đó.',
          'Một công ty đang nằm trong **Free data**, chưa có ai gửi yêu cầu nhận.',
          'Mỗi email, mỗi máy chỉ gửi được **5 liên hệ qua email một ngày**. Các bước dưới đây dùng 2 lượt.',
        ],
      },
      {
        kind: 'table',
        heading: 'Các bước, và kết quả đúng',
        cols: ['Bước', 'Làm gì', 'Kết quả đúng'],
        rows: [
          ['1', 'A đăng nhập Admin', 'Thấy chuông ở góc trên bên phải, cạnh tên tài khoản'],
          ['2', 'Trên site nhà tuyển dụng, đăng ký một tài khoản công ty mới. **Chưa** bấm link trong email xác minh', 'A **chưa nhận gì**. Trang *Sign-ups* cũng chưa có dòng này'],
          ['3', 'Mở email xác minh, bấm link', 'Trong khoảng 15 giây, A thấy thẻ *New employer sign-up waiting in Sign-ups* bật lên ở góc dưới bên phải. Chuông có **chấm đỏ**'],
          ['4', 'A bấm vào thẻ', 'Mở *CRM → Sign-ups*, đang lọc **New**, có dòng vừa đăng ký. Mở chuông: thông báo đó đã hết nền xanh'],
          ['5', 'B mở *Sign-ups* → giao dòng đó cho A (*Hand this lead to someone* → chọn A → **Hand over**)', 'A nhận *{tên B} assigned a sign-up to you*. **B không nhận gì**'],
          ['6', 'B mở công ty Free data đã chuẩn bị → **Ask for this company** → điền và gửi', 'A nhận *{tên B} asked to claim {tên công ty}*. **B không nhận gì**'],
          ['7', 'A bấm chuông → bấm thông báo đó', 'Mở hồ sơ công ty, đúng tab **Claims & Assignments**, thấy yêu cầu đang chờ duyệt'],
          ['8', 'Trên site ứng viên, gửi biểu mẫu *Liên hệ qua email*', 'A nhận *New email inquiry*; bấm vào thì mở trang chi tiết của liên hệ đó. **C không nhận gì**'],
          ['9', 'Trên site nhà tuyển dụng, mở một trang sản phẩm → bấm nút mua → điền và gửi hộp *Purchase inquiry*', 'A nhận *New product inquiry*; bấm vào thì mở trang chi tiết của Product inquiry đó'],
          ['10', 'A **đóng** tab Admin. Gửi thêm một liên hệ qua email. A mở lại Admin', '**Không có thẻ bật lên.** Chuông có chấm đỏ; mở chuông thấy thông báo mới ở đầu danh sách'],
          ['11', 'A bấm chuông → **Mark all as read**', 'Chấm đỏ biến mất. Mọi dòng hết nền xanh'],
          ['12', 'Không bắt buộc. A chuyển sang một tab khác của trình duyệt. Trong lúc đó tạo **4 việc mới** bất kỳ ở các bước trên. A quay lại tab Admin', 'Bật lên **3 thẻ**: 2 thông báo mới nhất, và một thẻ *2 more new notification(s) in the bell*'],
        ],
        note: 'Bước 3, 6 và 8 là ba bước chính: mỗi bước chứng minh một trang đã báo được việc mới cho người phụ trách.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '7. Thấy thế này thì chưa phải lỗi' },
      {
        kind: 'table',
        cols: ['Thấy thế này', 'Vì sao'],
        rows: [
          ['Khách đăng ký xong mà chưa có thông báo', 'Đúng. Chỉ báo sau khi khách **xác minh email**. Trước đó dòng cũng chưa hiện ở *Sign-ups*'],
          ['Người gửi yêu cầu nhận công ty, hoặc người giao sign-up, không nhận thông báo', 'Đúng. Không báo cho người tự làm ra việc đó'],
          ['Admin duyệt bước 1 một yêu cầu nhận công ty mà không ai được báo', 'Đúng. Chỉ yêu cầu **mới** mới báo. Kết quả cuối cùng báo cho sales gửi yêu cầu'],
          ['Chuông có chấm đỏ nhưng không có số', 'Đúng. Chuông không đếm'],
          ['Mở Admin lên thấy chấm đỏ mà không có thẻ nào bật', 'Đúng. Thẻ chỉ bật cho thông báo đến **trong lúc đang mở** Admin'],
          ['Thẻ đến chậm hơn sự việc vài giây', 'Admin hỏi 15 giây một lần'],
          ['Để tab Admin ở phía sau, quay lại mới thấy thẻ', 'Đúng. Tab đang ẩn thì Admin tạm ngừng hỏi'],
          ['Thẻ tắt rồi, không bấm kịp', 'Thông báo vẫn nằm trong chuông, vẫn là chưa đọc'],
          ['Giao lại một sign-up cho đúng người đang giữ nó, hoặc bỏ giao', 'Không ai được báo. Chỉ báo khi sign-up **đổi sang người khác**'],
          ['Nhận thông báo sign-up hoặc yêu cầu nhận công ty, nhưng mở trang không thấy dòng đó', 'Tài khoản của bạn chỉ xem được dữ liệu của team mình. Chuông báo mọi việc mới của trang, kể cả dòng nằm ngoài team'],
          ['Không nhận được email nào cho các thông báo ở mục 3', 'Đúng. Các thông báo này chỉ hiện trên chuông'],
          ['Hàng chờ *CV review* có CV mới mà chuông không báo', 'Đúng. *CV review* không báo lên chuông'],
          ['Thông báo cũ biến mất', 'Thông báo tự xoá sau 30 ngày'],
          ['Gửi liên hệ qua email bị từ chối ở lần thứ 6 trong ngày', 'Mỗi email, mỗi máy gửi tối đa 5 liên hệ một ngày. Đổi email và mạng khác, hoặc chờ sang ngày'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '8. Bạn cần làm gì tiếp' },
      {
        kind: 'list',
        items: [
          'Chạy 12 bước ở mục 6 trên môi trường test.',
          'Bước nào ra kết quả khác cột *Kết quả đúng*, và không nằm trong bảng mục 7: ghi lại **số bước**, **tài khoản đang dùng**, **giờ xảy ra**, kèm ảnh chụp màn hình, rồi gửi cho đội dự án.',
          'Soát lại *Organisation → Roles & permissions*: role nào đang tick **Read** ở *Sign-ups*, *Claim requests*, *Email inquiries* thì người giữ role đó sẽ nhận thông báo. Bỏ tick nếu không muốn họ nhận — lưu ý bỏ tick thì họ cũng không còn xem được trang đó.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '9. Từ khó' },
      {
        kind: 'table',
        cols: ['Từ', 'Nghĩa'],
        rows: [
          ['Chuông', 'Biểu tượng cái chuông trên thanh đầu trang Admin, nơi chứa thông báo của riêng từng nhân viên'],
          ['Thẻ bật lên', 'Ô thông báo nhỏ tự hiện ở góc dưới bên phải màn hình rồi tự tắt'],
          ['Sign-up', 'Một yêu cầu đăng ký tài khoản do nhà tuyển dụng tự điền trên site công ty, chờ nhân viên Saramin xử lý'],
          ['Free data', 'Danh sách công ty chưa có sales phụ trách'],
          ['Yêu cầu nhận công ty (Claim request)', 'Sales xin được phụ trách một công ty trong Free data. Qua hai bước duyệt'],
          ['Liên hệ qua email (Email inquiry)', 'Biểu mẫu để khách gửi câu hỏi cho Saramin ngay trên site'],
          ['Product inquiry', 'Yêu cầu mua hàng khách gửi từ một trang sản phẩm trên site nhà tuyển dụng'],
          ['Role', 'Vai trò của một tài khoản Admin, quyết định tài khoản đó xem và làm được gì'],
          ['Read', 'Ô quyền “được xem” của một trang trong bảng Roles & permissions'],
          ['PO (Purchase order)', 'Đơn hàng, tạo ra khi khách đồng ý một báo giá'],
        ],
      },
      { kind: 'p', text: 'Cập nhật 10/12/2026.' },
    ],
  },
}
