import type { PageDoc } from '../docs'

/* Viết 09/12/2026, đối chiếu svn-be origin/dev c87bc9c98 (commit ae6d0fb07:
   ProductService.requireBalanceKeysUntouchedIfInvoiced, Product.balanceKeyFieldsChangedIn,
   ProductRevisionService, QuoteRepositoryAdapter.findFollowingProduct,
   PurchaseOrderRepositoryAdapter.findAwaitingInvoiceCarrying, Invoice.following,
   LineMoney.ladderOf, LegacyJobGapReaderAdapter) và saramin-vn-admin origin/dev
   dc204fa6 (commit 0feee4d3: product-form-drawer.tsx, products.json, docs/features).
   Cả hai commit đã nằm trên origin/main (svn-be v1.0.115, admin v1.0.81).

   Trang này là hướng dẫn cho người dùng admin của khách: đã đổi gì, kỳ vọng gì,
   test thế nào. Không mã ticket, không tên người, không tên bảng / tên hàm.

   CHƯA CÓ ẢNH CHỤP: ngày viết, trình duyệt chụp ảnh đang đăng xuất khỏi cả ba
   môi trường admin. Cần bổ sung ít nhất (1) form product đã xuất hoá đơn với
   băng thông báo xanh và ô Type / Role bị khoá, khoanh đỏ; (2) tab Card artwork
   của Legacy job cleanup. Ảnh cũ /shots/ps/… của trang Products chụp băng VÀNG
   của luật khoá cũ, không dùng lại được.

   Ghi nhận khi đọc code, không đưa lên trang:
   - Báo giá đã Issued to PO mà thẻ deal bị đóng Lost: PO (còn Active) vẫn đổi
     theo product, còn báo giá thì không (Quote.following bỏ qua thẻ đã đóng).
   - Hạn kích hoạt của PO không tính lại khi product đổi activation window.
   - Con số "tối đa 5 phút" cho Home / Korea / Global lấy từ ghi chú test của dev;
     placement trên trang tìm kiếm đọc lại sau tối đa 30 giây (JobQueryInputs). */

export const PRODUCT_EDIT_INVOICED_PAGE_DOCS: Record<string, PageDoc> = {
  'product-edit-after-invoice': {
    story:
      'Là người quản lý danh mục sản phẩm, tôi muốn biết **sửa một product đã xuất hoá đơn thì cái gì đổi theo, cái gì giữ nguyên**, và **tự test được từng trường hợp**.',
    blocks: [
      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '1. Tóm lại' },
      {
        kind: 'p',
        text: 'Product đã xuất hoá đơn **giờ sửa được** — giá, tên, số ngày hiển thị, placement và các thiết lập khác.',
      },
      {
        kind: 'list',
        heading: 'Ba điều cần nhớ',
        items: [
          'Hoá đơn **đã xuất** giữ nguyên mọi con số.',
          'Báo giá (Quotation) và đơn hàng (PO) **chưa xuất hoá đơn** tự cập nhật theo thông tin mới của product.',
          'Job đang chạy đổi **vùng hiển thị** theo product, nhưng giữ **ngày hết hạn** cũ.',
        ],
      },
      {
        kind: 'table',
        heading: 'Trước đây và bây giờ',
        cols: ['Hạng mục', 'Trước đây', 'Bây giờ'],
        rows: [
          ['Sửa product đã xuất hoá đơn', 'Chỉ sửa được tên, mô tả, Selling unit, Status. Giá, số ngày, placement **bị khoá**', '**Sửa được gần hết.** Chỉ còn khoá Type, Role và Add-on type'],
          ['Thông báo trên form', 'Băng vàng *“This product has already been invoiced”*', 'Băng xanh *“This product has been invoiced. Issued invoices keep their original details. Quotations and POs that are not yet invoiced will be updated.”*'],
          ['Báo giá và PO chưa xuất hoá đơn', 'Giữ thông tin lúc tạo', '**Tự cập nhật** tên, đơn vị, đơn giá; tính lại tổng tiền'],
          ['Hoá đơn đã xuất', 'Không đổi', 'Không đổi'],
          ['Xoá product đã xuất hoá đơn', 'Không xoá được', 'Vẫn không xoá được'],
          ['*Legacy job cleanup* → tab *Card artwork*', 'Chỉ liệt kê job chuyển từ hệ thống cũ', 'Liệt kê **mọi job đang Open** còn thiếu ảnh, mô tả thẻ hoặc badge mà product có bán'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '2. Sửa được gì, vẫn khoá gì' },
      {
        kind: 'table',
        cols: ['Ô trên form product', 'Product đã xuất hoá đơn'],
        rows: [
          ['Name, mô tả, Selling unit, Status', 'Sửa được'],
          ['Selling price', '**Sửa được**'],
          ['Display duration (days)', '**Đổi số được.** Không chuyển được giữa “có số” và “để trống”'],
          ['Refresh policy', '**Sửa được**'],
          ['Placement slots', '**Thêm, bớt được**'],
          ['Các ô còn lại — trial, credit, validity, add-on đi kèm…', '**Sửa được**'],
          ['Type', 'Khoá'],
          ['Role (Main product / Add-on)', 'Khoá'],
          ['Add-on type', 'Khoá'],
          ['Product code', 'Không sửa được, như mọi product'],
          ['Nút Delete', 'Bị chặn. Không bán nữa thì chuyển Status sang *Inactive*'],
        ],
      },
      {
        kind: 'p',
        text: '**Vì sao Type, Role và Add-on type vẫn khoá:** quota (số lượt đã cấp cho khách) được tra theo đúng ba ô này. Đổi chúng thì hệ thống không còn tìm ra số dư của khách. Muốn bán một loại khác thì **tạo product mới**.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '3. Lưu product xong, chứng từ nào đổi theo' },
      {
        kind: 'p',
        text: 'Ranh giới là **số hoá đơn**. Chứng từ nào chưa đi tới một hoá đơn có số thì đổi theo product. Đã có số hoá đơn thì giữ nguyên.',
      },
      {
        kind: 'table',
        cols: ['Chứng từ', 'Trạng thái', 'Sau khi lưu product'],
        rows: [
          ['Báo giá', 'Draft, Sent', '**Đổi theo**'],
          ['Báo giá', 'Issued to PO, mà PO chưa xuất hoá đơn', '**Đổi theo**, cùng lúc với PO'],
          ['Báo giá', 'Expired, hoặc thẻ deal đã đóng Lost', 'Giữ nguyên'],
          ['Báo giá', 'Issued to PO, mà PO đã Invoiced', 'Giữ nguyên'],
          ['PO', 'Active, Draft invoice, Invoice requested', '**Đổi theo**'],
          ['PO', 'Invoiced, Expired, Cancelled', 'Giữ nguyên'],
          ['Hoá đơn', 'Nháp hoặc đã chuyển kế toán — **chưa có số**', '**Đổi theo** PO của nó'],
          ['Hoá đơn', 'Issued — **đã có số**', 'Giữ nguyên, cả trên màn hình lẫn PDF'],
          ['Quota của khách', 'Đã cấp', 'Giữ nguyên số lượng'],
          ['Quota của khách', 'Chưa cấp, vì PO chưa xuất hoá đơn', 'Tính lại theo product mới. Cấp khi hoá đơn Issued'],
        ],
      },
      {
        kind: 'table',
        heading: 'Trong một chứng từ, cái gì đổi và cái gì giữ',
        cols: ['Phần', 'Kết quả'],
        rows: [
          ['Tên product, đơn vị, đơn giá của dòng', '**Lấy theo product mới**'],
          ['Số lượng', 'Giữ nguyên'],
          ['% giảm của dòng, % giảm của cả option / PO, khoản giảm cố định (₫)', 'Giữ nguyên'],
          ['Thành tiền của dòng, tổng, VAT, tổng thanh toán', '**Tính lại** trên đơn giá mới'],
          ['Dòng quà tặng (gift)', 'Vẫn **0 ₫**, chỉ nhận tên mới'],
          ['Dòng là **package** có chứa product này', '**Không đổi** — giá package và quota của package giữ như cũ'],
          ['Trạng thái báo giá, trạng thái duyệt giảm giá, vị trí thẻ trên Pipeline', 'Giữ nguyên'],
        ],
      },
      {
        kind: 'example',
        heading: 'VD: đổi giá Top job từ 13.800.000 ₫ xuống 12.000.000 ₫',
        scenario: 'Một báo giá đang *Sent* có 2 × Top job, giảm 10% trên cả option.',
        cols: ['Dòng tính', 'Trước khi sửa product', 'Sau khi lưu product'],
        rows: [
          ['Đơn giá', '13.800.000 ₫', '**12.000.000 ₫**'],
          ['Số lượng', '2', '2'],
          ['Thành tiền', '27.600.000 ₫', '**24.000.000 ₫**'],
          ['Giảm 10%', '2.760.000 ₫', '**2.400.000 ₫**'],
          ['Còn lại trước VAT', '24.840.000 ₫', '**21.600.000 ₫**'],
        ],
        note: 'VAT và tổng thanh toán tính lại trên số mới. Tỷ lệ giảm 10% là của báo giá nên giữ nguyên; số tiền giảm đổi vì thành tiền đổi.',
      },
      {
        kind: 'warn',
        text: '**Đổi giá một product là đổi ngay mọi báo giá và PO chưa xuất hoá đơn đang chứa nó** — kể cả báo giá đã gửi cho khách. Bản PDF khách đang giữ vẫn là số cũ. Trước khi đổi giá, kiểm xem product đó đang nằm trên báo giá *Sent* hay PO *Active* nào.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '4. Job đang chạy đổi theo thế nào' },
      {
        kind: 'table',
        cols: ['Bạn sửa gì trên product', 'Job đang chạy của product đó'],
        rows: [
          ['**Thêm** một placement', 'Job **hiện ở vùng mới**. Trang chủ, Korea, Global: chậm tối đa 5 phút'],
          ['**Bớt** một placement', 'Job **rời vùng đó ngay**'],
          ['Đổi Display duration (days)', '**Không đổi.** Job đang chạy giữ ngày hết hạn cũ; job đăng sau mới theo số ngày mới'],
          ['Đổi Refresh policy', '**Không đổi** với job đang chạy'],
          ['Thêm placement có bán ảnh hoặc mô tả thẻ', 'Job đang chạy chưa có ảnh, mô tả. Chúng hiện trong *Legacy job cleanup* → *Card artwork* để bổ sung tay'],
        ],
      },
      {
        kind: 'warn',
        text: '**Thêm, bớt placement áp cho mọi job đang chạy của product**, kể cả job của khách đã xuất hoá đơn và đã thanh toán. Bớt một placement là các job đó mất chỗ ngay trên site.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '5. Cách test' },
      {
        kind: 'warn',
        text: '**Dùng product test và công ty test.** Đổi giá một product thật sẽ đổi luôn báo giá và PO thật đang chứa nó. Test xong, đổi lại giá cũ thì các chứng từ đó cũng quay về số cũ.',
      },
      {
        kind: 'list',
        heading: 'Chuẩn bị — một product, gọi là P, có đủ bốn thứ sau',
        items: [
          'Một **hoá đơn Issued** có P. Đây là thứ làm P thành “product đã xuất hoá đơn”.',
          'Một **báo giá Draft hoặc Sent** có P.',
          'Một **PO Active hoặc Invoice requested** có P.',
          'Ít nhất một **job đang Open** đăng bằng P.',
          'Ghi lại trước khi sửa: đơn giá và tổng tiền trên báo giá, PO, hoá đơn; số quota của công ty.',
        ],
      },
      {
        kind: 'table',
        heading: 'Các bước, và kết quả đúng',
        cols: ['Bước', 'Làm gì', 'Kết quả đúng'],
        rows: [
          ['1', '*Product settings → Products* → mở P', 'Có **băng xanh** *“This product has been invoiced…”*. Ô **Type**, **Role** xám, không bấm được. Các ô khác sửa được'],
          ['2', 'Đổi **Selling price** và **Display duration (days)** → **Save**', 'Lưu thành công, không báo lỗi'],
          ['3', 'Mở báo giá Draft / Sent có P', 'Đơn giá của dòng P là **giá mới**. Thành tiền, tổng, VAT tính lại. Số lượng và % giảm như cũ'],
          ['4', 'Mở PO Active / Invoice requested có P', 'Dòng P và tổng tiền theo **giá mới**. Nếu PO đã có hoá đơn nháp thì hoá đơn nháp cũng theo'],
          ['5', 'Mở hoá đơn **Issued** có P, xem cả PDF. Mở PO **Invoiced**', '**Không đổi gì** — tên, đơn giá, tổng tiền như trước khi sửa'],
          ['6', 'Mở công ty đã có hoá đơn → tab *Products & billing*', 'Quota đã cấp **không đổi**'],
          ['7', 'Xuất hoá đơn cho PO ở bước 4', 'Hoá đơn mang **giá mới**; quota cấp theo thông tin mới của P'],
          ['8', 'Mở P → **thêm** một placement → Save. Mở site ứng viên', 'Job của P **hiện ở vùng đó**, chậm tối đa 5 phút'],
          ['9', 'Mở P → **bớt** placement vừa thêm → Save', 'Job **rời vùng đó ngay**'],
          ['10', 'Xem một job đang Open của P', '**Ngày hết hạn không đổi**, dù bước 2 đã đổi số ngày'],
          ['11', 'Bấm **Delete** trên P', '**Bị chặn**, hệ thống bảo chuyển *Inactive*'],
          ['12', '*Product settings → Legacy job cleanup* → tab *Card artwork*', 'Thấy cả job **không** chuyển từ hệ thống cũ. Nếu bước 8 thêm placement có bán ảnh, các job của P cũng nằm ở đây'],
          ['13', 'Đổi P về giá và số ngày cũ → Save', 'Báo giá và PO ở bước 3–4 **quay về số cũ**'],
        ],
        note: 'Bước 5 và 6 là hai bước quan trọng nhất: chúng chứng minh thứ đã bán không bị đổi.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '6. Thấy thế này thì chưa phải lỗi' },
      {
        kind: 'table',
        cols: ['Thấy thế này', 'Vì sao'],
        rows: [
          ['Dòng **package** có chứa P không đổi giá', 'Đúng. Package bán theo giá của package, không theo giá từng product bên trong'],
          ['Chỉ sửa placement mà tiền trên báo giá, PO không đổi', 'Đúng. Chứng từ chỉ lấy **tên, đơn vị, đơn giá** của product'],
          ['Dòng quà tặng vẫn 0 ₫', 'Đúng. Quà tặng luôn 0 ₫, chỉ đổi tên'],
          ['Báo giá Expired, hoặc deal đã Lost, không đổi', 'Đúng. Chứng từ đã đóng giữ số của nó'],
          ['Dòng đang mang một giá cũ hơn nữa cũng nhảy về giá mới', 'Đúng. Dòng nào cũng lấy **giá hiện tại** của product'],
          ['Giảm giá product xong, tổng một báo giá về **0 ₫**', 'Khoản giảm cố định (₫) lớn hơn số tiền còn lại nên tự hạ xuống bằng đúng số đó. Tăng giá lại thì khoản giảm **không** tự về mức cũ'],
          ['Save báo *“…changed while it was being saved. Save the product again.”*', 'Có người vừa sửa một báo giá hoặc PO chứa P đúng lúc đó. Bấm **Save** lần nữa'],
          ['Hoá đơn nháp bên EasyInvoice chưa đổi', 'Lưu product không gửi gì sang EasyInvoice. Nội dung mới đi khi xem PDF, xuất nháp hoặc xuất hoá đơn lần sau'],
          ['Thêm placement xong chưa thấy job trên trang chủ', 'Trang chủ, Korea, Global lấy lại danh sách job 5 phút một lần. Chờ rồi tải lại trang'],
          ['Đổi số ngày mà job đang chạy không dài thêm', 'Đúng. Số ngày mới chỉ áp cho job đăng **sau** khi sửa'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '7. Bạn cần làm gì tiếp' },
      {
        kind: 'list',
        items: [
          'Chạy 13 bước ở mục 5 trên dữ liệu test.',
          'Bước nào ra kết quả khác cột *Kết quả đúng*, và không nằm trong bảng mục 6: ghi lại **số bước**, **mã product**, **mã báo giá hoặc PO**, kèm ảnh chụp màn hình, rồi gửi cho đội dự án.',
          'Trước khi đổi giá một product thật: kiểm các báo giá *Sent* và PO *Active* đang chứa nó, và báo cho sales phụ trách.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '8. Từ khó' },
      {
        kind: 'table',
        cols: ['Từ', 'Nghĩa'],
        rows: [
          ['Product', 'Một món bán được trong danh mục. Với loại Job posting, một product là một bậc đăng job'],
          ['Product đã xuất hoá đơn', 'Product đã nằm trên ít nhất một hoá đơn *Issued*'],
          ['Báo giá (Quotation)', 'Bảng giá sales gửi khách, trước khi có đơn hàng'],
          ['PO (Purchase order)', 'Đơn hàng, tạo ra khi khách nhận một option của báo giá'],
          ['Hoá đơn Issued', 'Hoá đơn GTGT đã có số. Đây là lúc khách được cấp quota'],
          ['Quota', 'Số lượt khách được dùng: lượt đăng job, credit mở CV…'],
          ['Placement', 'Một vùng hiển thị job trên site ứng viên, ví dụ *Trang chủ — Top job*'],
          ['Package', 'Gói nhiều product bán chung một giá, là một dòng trên báo giá'],
          ['Khoản giảm cố định', 'Số tiền giảm tính bằng ₫, khác với giảm theo %'],
        ],
      },
      { kind: 'p', text: 'Cập nhật 09/12/2026.' },
    ],
  },
}
