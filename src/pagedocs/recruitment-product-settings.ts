import type { PageDoc } from '../docs'

/* Viết 13/12/2026 — hướng dẫn thao tác NGẮN cho admin của khách, theo yêu cầu "thật đơn giản".
   Đối chiếu saramin-vn-admin origin/main 2f6d4679 (v1.0.89: docs/features/recruitment-product-settings.md,
   src/i18n/messages/en/productPageSettings.json cho tên nhãn trên màn hình, product-pages.types.ts LIMITS),
   svn-be origin/main 0ddd616a5 (docs/PRODUCT_PAGES_FE_API.md: luật lưu, Cache-Control max-age=60)
   và svn-web origin/main 60138a494 (product-page.service.ts REVALIDATE_SECONDS = 60; route VI trong
   const/page.ts — riêng trang Tin tuyển dụng trên prod đi tới /quang-cao-khu-vuc-nganh-nghe, lấy theo
   link ở menu trái của prod 13/12).

   Ảnh chụp 13/12/2026 trên prod-admin.saramin.vn và prod-saramin.saramin.vn (Chrome của Thu, đã đăng nhập),
   lúc nội dung các trang đang được điền dần — giá trị trong ô có thể khác bây giờ, bố cục thì không.

   Cố ý KHÔNG đưa lên trang (xem guide-pages-skip-the-obvious): cách dùng kéo-thả, nút gập/mở,
   thông báo "Last saved", panel lỗi; giới hạn ký tự từng ô (form tự đếm và tự báo).
   Chi tiết kỹ thuật đầy đủ nằm ở docs/features của admin. */

const SITE = 'https://prod-saramin.saramin.vn'

export const RECRUITMENT_PRODUCT_SETTINGS_PAGE_DOCS: Record<string, PageDoc> = {
  'recruitment-product-settings': {
    story:
      'Là admin, tôi muốn **tự sửa giá, tên, mô tả, hình** của sản phẩm trên các trang bán hàng của website, mà không phải hỏi ai.',
    blocks: [
      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '1. Trang này dùng để làm gì' },
      {
        kind: 'p',
        text: 'Mọi thứ nhà tuyển dụng thấy ở mục **Sản phẩm tuyển dụng** trên website đều sửa ở đây. Mỗi tab trên Admin là một trang trên website.',
      },
      {
        kind: 'table',
        cols: ['Tab trên Admin', 'Trang trên website', 'Sửa được gì'],
        rows: [
          ['Product home', `[Trang sản phẩm](${SITE}/thanh-toan/san-pham)`, 'Banner đầu trang, các nhóm sản phẩm (mỗi nhóm 2 thẻ), dải giới thiệu, quyền lợi khi mua, lưu ý'],
          ['Jobs posting', `[Tin tuyển dụng](${SITE}/thanh-toan/san-pham/quang-cao-khu-vuc-nganh-nghe)`, 'Các gói tin: tên, giá bán, nhãn, mô tả, quyền lợi, trang chi tiết'],
          ['Talent Pool', `[Kho ứng viên](${SITE}/thanh-toan/san-pham/kho-ung-vien)`, '3 gói tìm hồ sơ, banner, câu hỏi thường gặp, hướng dẫn sử dụng'],
          ['Recruit packages', `[Gói](${SITE}/thanh-toan/san-pham/goi-tuyen-dung)`, 'Các gói kết hợp: tên, giá, các sản phẩm bên trong, trang chi tiết'],
          ['Badges', 'Dùng chung', 'Nhãn nhỏ trên thẻ, VD “Bán chạy nhất”, “Giảm mua lần đầu”'],
          ['Placement icons', 'Dùng chung', 'Biểu tượng vị trí hiển thị trên thẻ tin, VD “Banner chính”, “Ở giữa”'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/rps/rps-01-tabs.jpg',
        where: 'Admin',
        caption:
          '**Product settings → Recruitment product settings.** (1) Sáu tab. (2) Danh sách thẻ của trang — bấm vào một dòng để mở ra sửa. (3) Nút **Save** — mỗi tab có một nút riêng.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '2. Ba điều cần nhớ trước khi sửa' },
      {
        kind: 'list',
        items: [
          '**Sản phẩm và giá gốc lấy từ trang Products và Packages.** Ở đây bạn chỉ **chọn** sản phẩm có sẵn và đặt **giá bán**. Muốn bán một sản phẩm mới: tạo nó ở *Products* (Active) hoặc *Packages* (Approved) trước, rồi mới chọn được ở đây.',
          '**Mỗi chữ viết đủ 3 tiếng: Việt, Anh, Hàn.** Ô có dấu * đỏ là bắt buộc. Thiếu một tiếng thì không lưu được.',
          '**Mỗi tab lưu riêng.** Sửa xong tab nào thì bấm **Save** của tab đó, rồi mới chuyển sang tab khác. Website đổi theo sau khoảng **1–2 phút**.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '3. Sửa một thẻ sản phẩm' },
      {
        kind: 'p',
        text: 'Ví dụ dưới đây là tab **Jobs posting**. Ba tab Talent Pool, Recruit packages và Product home làm giống hệt: mở thẻ → sửa ô → Save.',
      },
      {
        kind: 'list',
        items: [
          '**Bước 1.** Bấm vào dòng của thẻ cần sửa để mở ra.',
          '**Bước 2.** Sửa các ô cần đổi (xem hình).',
          '**Bước 3.** Bấm **Save** ở góc trên bên phải. Thấy thông báo *Settings saved* là xong.',
        ],
      },
      {
        kind: 'shot',
        src: '/shots/rps/rps-02-card.jpg',
        where: 'Admin',
        caption:
          '(1) **Card** là thẻ trên trang danh sách, **Detail page** là trang chi tiết khi khách bấm vào thẻ. (2) **Product** — sản phẩm đang bán. (3) **Card title** — tên hiện trên thẻ, viết đủ Việt, Anh, Hàn.',
      },
      {
        kind: 'shot',
        src: '/shots/rps/rps-03-price.jpg',
        where: 'Admin',
        caption:
          '(1) **Benefits** — các dòng quyền lợi trên thẻ. (2) **Sale price** — giá bán. Nhập thấp hơn *Original price* thì website tự hiện giá gốc gạch ngang và % giảm.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '4. Các việc hay làm' },
      {
        kind: 'table',
        cols: ['Bạn muốn', 'Làm thế nào'],
        rows: [
          ['Đổi giá bán', 'Ô **Sale price**. Giá bán phải lớn hơn 0 và **không cao hơn** giá gốc. Muốn tăng giá gốc thì sửa ở trang *Products* / *Packages*'],
          ['Đổi tên thẻ', 'Ô **Card title** (Talent Pool: *Product name*, Recruit packages: *Package name*)'],
          ['Thêm, xoá, đổi thứ tự dòng quyền lợi', 'Ô **Benefits**: *+ Add benefit* để thêm, thùng rác để xoá, kéo biểu tượng ≡ để đổi thứ tự. Tối đa 8 dòng'],
          ['Gắn nhãn nhỏ lên thẻ', 'Ô **Badges** (Recruit packages: *Tags*), tối đa 3 nhãn. Chưa có nhãn cần dùng thì tạo ở tab **Badges** trước. Riêng Talent Pool: gõ chữ thẳng vào ô *Badge*'],
          ['Làm nổi bật một thẻ', 'Bật **Highlight** của thẻ (Jobs posting, Talent Pool). Mỗi trang chỉ một thẻ nổi bật — bật thẻ này thì thẻ kia tự tắt'],
          ['Thêm một sản phẩm lên trang', '**+ Add package**, rồi chọn ở ô **Product** (Recruit packages: ô *Package*). Talent Pool luôn có đúng 3 gói — muốn đổi thì chọn sản phẩm khác ở ô *Product*'],
          ['Bỏ một sản phẩm khỏi trang', 'Bấm thùng rác ở đầu thẻ, rồi Save. Sản phẩm vẫn còn ở trang *Products*, chỉ không hiện trên website nữa'],
          ['Đổi thứ tự thẻ trên website', 'Kéo biểu tượng ≡ ở đầu thẻ lên hoặc xuống'],
          ['Đổi hình', 'Bấm ô có mũi tên ↑ để tải hình lên. JPG, PNG hoặc WEBP, **tối đa 2 MB**. Để trống thì website dùng hình có sẵn'],
          ['Sửa trang chi tiết của một gói', 'Mở thẻ → tab nhỏ **Detail page** (Talent Pool: khối **Detail pages** bên dưới 3 gói): *Product basic information* (mỗi dòng là một gạch đầu dòng), *Advertising exposure location* (hình vị trí hiển thị), *Special purchase benefit* (quà tặng kèm, bật lên mới hiện)'],
          ['Sửa lưu ý và thông tin liên hệ', 'Khối **Notes & inquiry info** ở cuối mỗi tab — một khung soạn thảo cho mỗi tiếng'],
          ['Gói chỉ cho liên hệ, không cho mua ngay', 'Tab Recruit packages: bật **Contact only**. Nút trên website đổi từ “Mua sản phẩm” thành “Liên hệ mua”'],
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '5. Trang sản phẩm (tab Product home)' },
      {
        kind: 'p',
        text: 'Trang sản phẩm gom lại các sản phẩm của ba trang kia thành từng **nhóm**. Mỗi nhóm là một nút trên đầu trang, và mỗi nhóm có **đúng 2 thẻ**.',
      },
      {
        kind: 'shot',
        src: '/shots/rps/rps-04-home.jpg',
        where: 'Admin',
        caption:
          '(1) **Collection name** — tên nhóm, hiện thành nút trên website. (2) Một thẻ trong nhóm. (3) **Recommended when** — các dòng trong khung “Nên dùng khi bạn muốn:” trên thẻ, mỗi dòng một ý, tối đa 4 dòng. (4) **Card illustration** — hình minh hoạ góc dưới thẻ.',
      },
      {
        kind: 'list',
        items: [
          'Thêm thẻ vào nhóm: **Add items**, rồi tick sản phẩm. Chỉ chọn được sản phẩm **đã có** ở tab Jobs posting, Talent Pool hoặc Recruit packages — nên thêm sản phẩm vào các tab đó và Save trước.',
          'Nhóm đã đủ 2 thẻ thì phải xoá một thẻ mới thêm được thẻ khác.',
          'Tên trên thẻ ở trang này là **tên sản phẩm trong trang Products / Packages**, không phải *Card title* của các tab kia.',
        ],
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '6. Kiểm tra trên website' },
      {
        kind: 'p',
        text: `Sau khi Save khoảng 1–2 phút, mở [Trang sản phẩm](${SITE}/thanh-toan/san-pham) và bấm vào trang vừa sửa ở menu bên trái. Không cần đăng nhập.`,
      },
      {
        kind: 'shot',
        src: '/shots/rps/rps-05-public.jpg',
        where: 'Company site',
        caption:
          'Trang **Tin tuyển dụng** trên website. (1) Thẻ *Tin vàng* — tên, nhãn, biểu tượng vị trí và mô tả lấy từ thẻ cùng tên ở tab Jobs posting. (2) Giá — lấy từ ô *Sale price*.',
      },

      /* ───────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '7. Không bấm Save được?' },
      {
        kind: 'table',
        cols: ['Bạn thấy', 'Cách xử lý'],
        rows: [
          ['Nút Save mờ, chưa sửa gì', 'Bình thường — nút chỉ sáng khi có thay đổi'],
          ['Khung đỏ trên đầu trang liệt kê lỗi', 'Bấm vào từng dòng lỗi để nhảy tới ô cần sửa. Hay gặp nhất: **thiếu tiếng Anh hoặc tiếng Hàn**'],
          ['Báo sản phẩm hoặc gói *was deleted*, *not approved*, *inactive*', 'Sản phẩm đã bị xoá hoặc tắt ở trang Products / Packages. Chọn sản phẩm khác, hoặc bật lại nó ở trang gốc'],
          ['Báo *The sale price cannot be higher than…*', 'Giá bán đang cao hơn giá gốc. Hạ *Sale price* xuống, hoặc tăng giá ở trang Products / Packages'],
          ['Báo *…was deactivated or deleted. Remove it before saving.*', 'Một nhãn hoặc biểu tượng vị trí trên thẻ đã bị tắt. Bỏ nó khỏi thẻ, hoặc bật lại ở tab Badges / Placement icons'],
          ['Báo *This page was changed by someone else*', 'Có người vừa lưu trước bạn. Bấm **Reload** rồi sửa lại'],
          ['Không xoá được một nhãn ở tab Badges', 'Nhãn đang được thẻ nào đó dùng. Bỏ nó khỏi thẻ trước, hoặc chọn **Deactivate** thay vì xoá'],
        ],
      },
      { kind: 'p', text: 'Cập nhật 13/12/2026.' },
    ],
  },
}
