import type { PageDoc } from '../docs'

/* Viết 07/12/2026, đối chiếu svn-be origin/main (PremiumBandService,
   PremiumBandRotation, PremiumBandJob, EsJobQueryBuilder, V940 + V957) và
   svn-web origin/main (search-results-list.tsx, premium-jobs-band.tsx,
   lib/premium-band.ts). Trang này là ô bán duy nhất trên trang tìm kiếm
   KHÔNG xoay theo đồng hồ — nên mọi câu về nhịp đều nói "lượt tải trang". */

export const JOB_DISPLAY_PREMIUM_PAGE_DOCS: Record<string, PageDoc> = {
  'premium-search': {
    blocks: [
      {
        kind: 'shot',
        src: '/shots/job-display/premium-search-band.jpg',
        where: 'Jobseeker site',
        caption:
          'Dải *Lựa chọn tạo nên khác biệt* là khung đỏ: một hàng chip, rồi ba thẻ job. Nó **chen vào giữa danh sách kết quả**, ngay dưới dòng kết quả thứ 3 — không phải một khối riêng trên đầu trang như Top search.',
        note: 'Ảnh chụp prod ngày 07/12/2026. Hàng chip đang có 8 chip nên nó cũng cuộn bằng hai mũi tên nhỏ bên phải; chip *Xét tăng lương định kỳ* là chip đang bật.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '1. Tổng quan' },
      {
        kind: 'p',
        text: 'Dải Premium là một ô có bán: job chỉ lên dải khi sản phẩm của job có bán ô này. Khác với Top search ở ba điểm, và cả ba đều là chỗ dễ báo lỗi nhầm.\n\n**Một,** dải có một **hàng chip** ở trên — mỗi chip là một chủ đề, bấm chip nào thì ba thẻ bên dưới đổi theo chip đó.\n\n**Hai,** dải **không xoay theo đồng hồ**. Nó đổi mỗi khi người xem **tải lại trang** hoặc **đổi tìm kiếm**.\n\n**Ba,** dải **giấu hoàn toàn khi chưa đủ 3 công ty** khác nhau có job trong đó — không hiện tiêu đề, không hiện khung rỗng.',
      },
      {
        kind: 'table',
        note: 'Tiêu đề dải cố định là *Lựa chọn tạo nên khác biệt*, không ghép từ khoá vào như Top search.',
        cols: ['Hạng mục', 'Dải chạy thế nào'],
        rows: [
          ['Vị trí', 'Chen vào danh sách kết quả, ngay sau **dòng kết quả thứ 3**. **Chỉ ở trang 1** — sang trang 2 là không còn'],
          ['Số thẻ thấy cùng lúc', '**3 thẻ** trên máy tính. Trên điện thoại 1–2 thẻ'],
          ['Một chip giữ bao nhiêu thẻ', 'Nhiều nhất **10 thẻ**, lật bằng hai mũi tên theo nhịp 3 + 3 + 3 + 1. Không có số trang'],
          ['Số chip', 'Nhiều nhất = **số job trong dải chia 3**, bỏ phần dư, trần 10. Nhưng cả hệ thống chỉ cho bật 8 Search tag nên thực tế nhiều nhất 8 chip'],
          ['Chip đang chọn', 'Luôn đúng **một** chip đang bật, **không có chip "Tất cả"**. Mở trang là chip đầu tiên — chip của tag Required'],
          ['Hàng chip dài quá khung', 'Hàng chip **tự cuộn ngang** bằng hai mũi tên riêng của nó, tách khỏi mũi tên lật thẻ bên dưới'],
          ['Lọc theo', 'Từ khoá và bộ lọc trên thanh tìm kiếm, giống hệt danh sách kết quả bên dưới'],
          ['Một công ty trong 1 màn', 'Nhiều nhất **1 thẻ** — là mức 10% của 3 thẻ đang thấy. Hết công ty khác để xếp thì bỏ luật'],
          ['Điều kiện hiện', '**Ít nhất 3 công ty khác nhau** có job trong dải. Dưới 3 thì giấu cả dải'],
          ['Nhịp đổi', '**Không theo giờ.** Mỗi lượt tải trang dải dịch một màn'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '2. Bước 1 — Lọc: job nào vào được dải' },
      {
        kind: 'list',
        items: [
          'Job **đang mở** và **đang hiển thị trên site**. Trên màn chi tiết job trong admin, khối *POSTING STATE* phải ghi **Exposure: On**. Job trạng thái Open mà Exposure Off thì không lên site, nên cũng không lên dải.',
          'Job **đang giữ ô bán này** — tên đầy đủ của ô là **Tìm kiếm — Lựa chọn tạo nên sự khác biệt**. Có hai đường vào, **cả hai đều tính**: sản phẩm chính của job có gắn ô này, **hoặc** job có **add-on hiển thị** còn hạn gắn ô này. Add-on mua kèm vào job đang chạy bậc bất kỳ, không phải đổi bậc, không phải đăng lại.',
          'Nếu ứng viên đã gõ từ khoá hoặc đã chọn bộ lọc thì job còn phải khớp với tìm kiếm đó.',
        ],
      },
      {
        kind: 'warn',
        text: '**Ô *Premium package* trên màn Packages không còn điều khiển dải này.** Trước đây tick vào đó là cách duy nhất đưa job lên dải. Nay việc đó do ô bán *Tìm kiếm — Lựa chọn tạo nên sự khác biệt* quyết định, gắn ở **Products → mở sản phẩm → Placement slots**. Tick hay không tick ô *Premium package* đều không đổi gì ở trang tìm kiếm.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '3. Bước 2 — Dải chỉ hiện khi đủ 3 công ty' },
      {
        kind: 'p',
        text: 'Đây là điều kiện **duy nhất** quyết định dải hiện hay giấu. Nó đếm **công ty**, không đếm job: một dải toàn job của một khách là bảng quảng cáo của khách đó, không phải một dải gợi ý.',
      },
      {
        kind: 'table',
        cols: ['Trong dải có gì', 'Người xem thấy gì'],
        rows: [
          ['3 job của **3 công ty** khác nhau', 'Dải **hiện**, dù hàng chip chỉ có 1 chip'],
          ['10 job nhưng chỉ của **2 công ty**', 'Dải **giấu hoàn toàn**'],
          ['2 job của 2 công ty', 'Dải **giấu**'],
          ['Không job nào khớp tìm kiếm hiện tại', 'Dải **giấu** — nhưng vẫn hiện lại khi đổi từ khoá khác'],
        ],
        note: 'Job đăng **ẩn danh** vẫn tính theo **công ty thật** đứng sau nó. Một công ty đăng 3 job ẩn danh vẫn chỉ là một công ty, dải vẫn giấu.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '4. Bước 3 — Hàng chip lấy tag ở đâu' },
      {
        kind: 'list',
        items: [
          'Tag của một job = các **Search tag của công ty** job đó (HQ gán ở trang công ty, mục *Highlights*) **cộng** các **tag Required** (HQ tick ở *Master data → Company highlights*).',
          'Tag **Required** thì **mọi job đều mang**, kể cả job không gắn công ty. Đó là lý do dải gần như luôn có ít nhất một chip khi nó hiện.',
          'Một tag **thành chip** khi có **ít nhất 3 CÔNG TY** trong dải mang tag đó. Một tag mà chỉ một công ty giữ thì không thành chip, **dù công ty đó có 20 job**.',
          'Chip của tag Required đứng trước, rồi tới các chip còn lại.',
          'Số chip vẽ ra nhiều nhất là **số job trong dải chia 3**, bỏ phần dư, trần 10. Đây là **trần**, không phải chỉ tiêu: tính ra 10 chỗ mà chỉ có 2 tag đủ điều kiện thì hiện 2 chip, không bịa thêm.',
        ],
      },
      {
        kind: 'example',
        heading: 'VD: dải có 12 job của 4 công ty',
        scenario: 'HQ đang tick 1 tag Required. Công ty A, B, C đều được gán tag *Làm việc từ xa*; công ty D không.',
        cols: ['Tag', 'Mấy công ty trong dải mang nó', 'Thành chip?'],
        rows: [
          ['Tag Required', '4 — mọi job đều mang', '**Có**'],
          ['Làm việc từ xa', '3 (A, B, C)', '**Có**'],
          ['Thưởng KPI — chỉ công ty A có', '1', 'Không'],
        ],
        note: '12 job chia 3 được 4 chỗ chip, nhưng chỉ 2 tag đủ điều kiện nên hàng chip hiện **2 chip**.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '5. Bước 4 — Chia job vào chip, và luật 1 thẻ một công ty' },
      {
        kind: 'list',
        items: [
          '**Mỗi lượt tải trang, một job chỉ nằm ở đúng một chip.** Không job nào xuất hiện hai lần trong dải cùng lúc, kể cả khi nó mang cả hai tag. Lượt sau nó có thể được chia sang chip khác.',
          'Trong một màn 3 thẻ, một công ty được nhiều nhất **1 thẻ**. Đây là luật 10% áp cho 3 thẻ đang thấy: 10% của 3 là 0,3, làm tròn xuống còn 0 nên lấy mức thấp nhất là 1.',
          'Hai thẻ của cùng một công ty cũng không được đứng cạnh nhau — ở dải này mỗi màn đã chỉ 1 thẻ nên điều đó tự thoả.',
          '**Không đủ công ty khác để xếp thì bỏ luật và hiện hết** — chấp nhận hai thẻ cùng công ty đứng cạnh nhau, chứ không bỏ job nào ra và không để màn thiếu thẻ.',
        ],
      },
      {
        kind: 'warn',
        text: '**Một công ty có rất nhiều job thì job của họ lên thưa, đó là luật chứ không phải lỗi.** Mỗi màn chỉ 3 thẻ và họ chỉ được 1, nên một công ty có 300 job trong dải thì mỗi job của họ tới lượt đứng màn đầu khoảng **100 lượt tải trang một lần**. Mua thêm job là mua thêm chỗ trong hàng, không nhân lên số lượt hiện của từng job.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '6. Bước 5 — Tải lại trang thì dải đổi' },
      {
        kind: 'list',
        items: [
          'Dải đếm theo **lượt tải**, không theo đồng hồ. Mỗi lần dải được vẽ, bộ đếm tăng 1 và dải dịch một màn.',
          'Bộ đếm lưu **theo tab trình duyệt**. Mở tab mới là đếm lại từ đầu, nên hai tab có thể đang ở hai lượt khác nhau — đúng thiết kế.',
          '**Đổi từ khoá hoặc đổi bộ lọc cũng là một lượt mới**, không chỉ F5.',
          'Bấm sang chip khác **không gọi lại server**: nó đọc lại chính câu trả lời vừa nhận, nên không tốn một lượt và thứ tự thẻ của chip cũ giữ nguyên khi bấm quay lại.',
          'Đi hết hàng thì quay lại đầu hàng, nên mọi job trong dải đều tới lượt, không chỉ vài job đầu.',
        ],
      },
      {
        kind: 'warn',
        text: '**Bẫy test số 1:** mở trang ở **chế độ ẩn danh** của trình duyệt, hoặc trên một tab đang chặn lưu dữ liệu site, thì bộ đếm luôn đọc ra 0. Dải sẽ **đứng yên dù F5 bao nhiêu lần** — và đó không phải lỗi của dải. Test nhịp đổi thì dùng tab thường.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '7. Dựng dữ liệu để test' },
      {
        kind: 'list',
        heading: 'Làm trên admin, theo đúng thứ tự này',
        items: [
          '**Cần job của 3 công ty khác nhau.** Ít hơn là dải không bao giờ hiện, và sẽ mất thời gian đi tìm lỗi không có.',
          '**Cách 1 — qua sản phẩm:** *Products* → mở sản phẩm → **Placement slots** → thêm **Tìm kiếm — Lựa chọn tạo nên sự khác biệt** → Save. Mọi job **đăng mới** bằng sản phẩm đó sẽ vào dải.',
          '**Cách 2 — qua add-on, dùng được cho job ĐANG CHẠY:** mở job → **Edit** → nút **+ Add add-on** → ở ô *Invoice* chọn **Free add-ons — no invoice** (để nguyên hoá đơn của job thì danh sách **không** có add-on miễn phí) → chọn add-on phủ ô này → **Add** → **Confirm**. Có hiệu lực **ngay**, không cần bấm Save changes.',
          '**Kiểm Exposure:** mở từng job, khối *POSTING STATE* phải ghi **Exposure: On**. Nếu Off thì vào **Edit**, bật công tắc *Exposure*, **Save changes**.',
          '**Xem kết quả:** mở trang tìm kiếm phía ứng viên, **không gõ từ khoá**, cuộn qua dòng kết quả thứ 3.',
          '**Xem nhịp đổi:** F5 vài lần trên tab thường và nhìn ba thẻ dịch đi.',
        ],
      },
      {
        kind: 'list',
        heading: 'Hai chỗ xem nhanh trên admin, không phải mở từng job',
        items: [
          '*Recruitment → Jobs →* tab **Placement**: dòng **Tìm kiếm — Lựa chọn tạo nên sự khác biệt** ghi **Showing now** là số job đang trong dải, và liệt kê các sản phẩm đang nuôi ô đó. Dòng này ghi *No product feeds this placement* nghĩa là **chưa sản phẩm chính nào** được gắn ô — lúc đó chỉ còn đường add-on.',
          '*Products* → cột **Open jobs** của sản phẩm add-on cho biết mấy job đang giữ add-on đó.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '8. Thấy thế này thì chưa phải lỗi' },
      {
        kind: 'table',
        note: 'Bảng này dựng từ đúng những câu hỏi đã phát sinh khi chạy thử trên prod. Gặp một dòng ở đây thì kiểm lại dữ liệu trước khi mở phiếu lỗi.',
        cols: ['Thấy thế này', 'Vì sao, và kiểm chỗ nào'],
        rows: [
          ['Có job trong dải mà dải không hiện', 'Chưa đủ **3 công ty**. Đếm công ty, đừng đếm job'],
          ['Dải chỉ có **1 chip**', 'Đúng. Một chip cũng là một hàng. Chip đó thường là tag Required — các tag khác chưa đủ 3 công ty mang'],
          ['Gõ từ khoá thì dải biến mất', 'Từ khoá lọc bớt job, còn lại dưới 3 công ty. Xoá từ khoá là dải về'],
          ['Sang trang 2 không thấy dải', 'Đúng. Dải **chỉ ở trang 1**'],
          ['F5 mà dải không đổi', 'Đang ở tab ẩn danh hoặc tab chặn lưu dữ liệu site — xem mục 6. Hoặc dải vừa đủ một màn nên không có gì để dịch'],
          ['Một job vừa ở Top search vừa ở dải Premium', 'Đúng. Hai ô bán **riêng**, mua riêng, không ô nào loại job của ô kia. Một job mua cả hai thì lên cả hai'],
          ['Một job vừa ở dải vừa ở danh sách kết quả bên dưới', 'Đúng. Dải không rút job ra khỏi danh sách'],
          ['Job đang Open mà không vào dải', 'Kiểm **Exposure** trước, rồi kiểm **hạn hiển thị** của job và **hạn của add-on** — cái nào hết trước thì job rời dải từ lúc đó'],
          ['Job của một khách lớn rất lâu mới thấy', 'Luật 1 thẻ một công ty mỗi màn — xem mục 5'],
        ],
      },
    ],
  },
}
