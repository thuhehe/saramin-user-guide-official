import type { PageDoc, ModuleDoc } from '../docs'

/*
 * Job management + Application management — page keys `jobs`, `how-to-apply`, `applicants`,
 * plus the 'Application management' module page.
 *
 * Each PAGE entry is a FULL replacement for PAGE_DOCS[key] (spread over it). `jobs` keeps the
 * existing Notion-ordered entry (§0–§7) verbatim apart from three corrections, and adds §8–§10.
 * `applicants` and `how-to-apply` are rewritten around what the build does, keeping every
 * existing claim that is still true.
 *
 * Source of truth: origin/dev, checked 08/10/2026 —
 *   saramin-vn-admin 45954108 · svn-be ee1db5ea9 · svn-web d8a43a11.
 * Key files: admin src/modules/recruitment/applicants/*, src/i18n/messages/en/applicants.json,
 * src/configs/admin-pages.config.ts; svn-be JobApplication, ApplicationStatus,
 * ApplicationScreeningStatus, EmployerStageView, WebApplyService, WebApplyController,
 * AdminApplicationScreeningService, CandidateCvModerationService, CandidateLifecycleEffectsAdapter,
 * AdminCandidateService, CandidateAuthService, CandidateDataStopNotifier, EmployerNoticeAnnouncer,
 * CorporateApplicantController, RejectionReason; svn-web features/jobs/detail/ui/apply-button.tsx,
 * features/my-applications/*, features/hiring/applicant/lib/applicant-copy.ts.
 */

export const JOBS_APPS_PAGE_DOCS: Record<string, PageDoc> = {
  /* ── Jobs ── the existing Notion-ordered entry (§0–§7) kept verbatim except three
     corrections (Schedule/Open sweep timing, Closed → company-site Reopen, the Notion warn),
     plus two watch bullets and §8–§10 from the build. */
  jobs: {
    logic: [
      '**Tin đăng TIÊU quota, không bao giờ TẠO ra quota.** Quota có khi CRM phát hành hoá đơn GTGT cho một product (*Products & Packages*). Tin chọn đúng hoá đơn đó và một dòng đã trả tiền trên nó. Không chọn hoá đơn thì chỉ còn product **Free** — và **chỉ HQ** đăng được tin Free.',
      '**Lưu nháp không tốn gì; Post tốn một slot.** Nháp cần 3 field (Company · Title · Working location); Post cần **10 field**, và thanh bên liệt kê những gì còn thiếu. Post thất bại (hết quota, tier hết chỗ) thì **bản nháp vẫn còn**.',
      '**Status và Exposure là hai công tắc khác nhau.** Status là vòng đời Draft → Schedule → Open → Closed. Exposure là On / Off và chỉ có nghĩa khi tin Open. Ứng viên thấy tin **chỉ khi Open + Exposure On + công ty Active** (server còn đòi công ty **có MST** — xem §5).',
      '**Sản phẩm quyết định tin xuất hiện ở đâu và cao tới đâu** — thời lượng hiển thị, các khu vực, vị trí trong sắp xếp *Recommended*, quyền có ảnh thẻ, tất cả lấy từ *Main product* chọn ở Posting setup. Tin **kế thừa**, và **không field nào trên tin ghi đè được**. Bậc **cố định từ lúc đăng** — *Upgrade tier* đã bỏ (28/09/2026).',
      'Không còn tab **In review** từ 09/09/2026 — tin của công ty lên thẳng, y như tin HQ đăng, đúng như requirement luôn ghi.',
    ],
    how: [
      'Kiểm công ty **Active**, có **MST**, và **đã Verified** (chưa Verified thì phía công ty còn không lưu nháp được).',
      '**New job** → mục **Posting setup**: chọn công ty → chọn **Invoice** (chỉ hiện hoá đơn **đã phát hành, còn quota đăng tin** của chính công ty đó) → chọn **Main product**.',
      'Điền **Job information** — chọn **Job category TRƯỚC** (hoặc dùng **Quick pick** chọn ngành, vị trí, chuyên môn trong một bảng), vì job roles và specialisations bên dưới lấy theo nó.',
      'Chọn **người nhận hồ sơ** ở mục Applications — người đầu tiên là tên ứng viên nhìn thấy.',
      'Xem mục **Candidate consent file**: công ty chưa có file thì tải lên (PDF hoặc Word, một ngôn ngữ là đủ). **Job mới thiếu file thì không Post được** — xem §2.9.',
      'Viết **Description**, **Requirements** (bản VI bắt buộc) và **Benefits** (tuỳ chọn).',
      'Để trống **Publish at** = đăng ngay; đặt giờ tương lai = Schedule.',
      '**Post.** Kiểm lại slot của công ty ở **CRM → Customers → Products & billing** đã giảm đúng 1.',
    ],
    watch: [
      '**Ba điều kiện để tin hiện công khai: Open · Exposure On · công ty Active** (và công ty có MST). Thiếu một cái là tin vô hình **mà không có lỗi nào hiện ra**. Đây là checklist cho mọi câu hỏi “sao tin không thấy”, theo đúng thứ tự đó.',
      '**Công ty không Active thì tin còn không vào nổi Open** — thao tác bị từ chối. Trên trang chi tiết, nút **Post now** bị khoá sẵn, rê chuột vào thì thấy lý do.',
      '**Không có nút Xoá.** Tin là bản ghi đã trả tiền và đã xuất bản; **Close là kết thúc lượt chạy**. Thấy nút Delete ở đâu thì **đó mới là bug**.',
      '**Expiry date là ngày tin THÔI HIỂN THỊ và tự đóng** (`postingExpiresAt`), không phải hạn nhận hồ sơ — hạn nhận hồ sơ cũ đã bỏ từ 10/08/2026. Admin sửa được ngày này; sửa tay chỉ kéo dài **thời gian hiển thị**, **không** kéo dài phần đẩy hạng của tier.',
      'Post báo **mọi field còn thiếu cùng lúc**, không phải mỗi lần một cái.',
      '**Reopen ở hai nơi làm hai việc khác nhau.** Ở Admin, *Reopen* đưa tin **về Draft** — chưa ai thấy, *Post* lại mới lên. Ở trang công ty, *Reopen* của nhà tuyển dụng đưa tin **thẳng về Open** và trừ ngay một slot. Không đường nào mở lại miễn phí, và **không thao tác nào hoàn slot** (xem §10).',
      '**Tin đóng không làm mất đơn.** Đơn đã nhận vẫn nằm ở *Applications* và trên bảng của nhà tuyển dụng; họ xử lý tiếp bình thường sau khi tin *Closed*.',
    ],
    blocks: [
      /* ── The client's Notion page "Job management", section by section ──
         Same numbering as the Notion page (§0 … §7), so a tester holding both
         finds §2.5 in either. Every claim was re-checked against saramin-vn-admin
         origin/dev 45954108 (08/10/2026); where Notion (24/09/2026) is behind the
         build, the build is written as the rule and the Notion wording is named
         in a `warn`. */
      {
        kind: 'p',
        text:
          'Phần dưới đi **theo đúng trang Notion *Job management*** của khách (viết trên dev 24/09/2026), cùng số mục (§0 … §7), để người cầm cả hai tài liệu tìm được cùng một chỗ. Mọi điều đã được **đối chiếu với build** (`saramin-vn-admin` `origin/dev`, 08/10/2026). Chỗ Notion **đi sau build**, trang này ghi theo build và có hộp *lưu ý* nói rõ Notion ghi gì.',
      },
      {
        kind: 'table',
        heading: 'Bốn trang Notion nói tới',
        cols: ['Trang', 'URL', 'Định nghĩa cái gì'],
        rows: [
          ['**Jobs**', '`/recruitment/jobs`', 'Mọi tin của mọi công ty — tìm một tin, đọc trạng thái, ẩn / hiện hoặc đóng nó'],
          ['**New job posting**', '`/recruitment/jobs/new`', 'Đăng hộ công ty: hoá đơn và product nó tiêu, rồi tới nội dung ứng viên đọc'],
          ['**Job detail**', '`/recruitment/jobs/:id`', 'Một tin đang làm gì lúc này — tier, hiển thị, bộ đếm, add-on, đóng / mở lại'],
          ['**Jobseeker site**', '`dev.svn.topdev.asia`', 'Nơi tin xuất hiện — bước kiểm cuối cùng'],
        ],
      },
      {
        kind: 'warn',
        text:
          '**Từ 24/09 tới 08/10 build đã đổi khá nhiều — Notion chưa theo kịp.** Đã bỏ: **Upgrade tier** (28/09). Đã đổi: **Benefits là ô chữ tự do** như Description, không còn danh sách chọn điền sẵn từ công ty (SRM-742) · trình soạn thảo cho **in đậm, đánh số, gạch đầu dòng 2 cấp** (SRM-743) · **Expiry date** là ngày tin thôi hiển thị và **admin sửa được** (SRM-638, SRM-741) · picker Invoice / Main product **ẩn hẳn dòng hết quota** (SRM-767) · tin **Closed mở lại được** (về Draft). Mới có: **Add add-on** cho tin đang Open (SRM-740) · **Post anonymously** (SRM-737) · ô **Locations** (danh sách tỉnh thành) · **Job level chọn tới 3** (SRM-736) · **Quick pick** (SRM-735) · **Edit ngay từ danh sách** và **đổi công ty khi tin còn là Draft** (SRM-718, SRM-719) · cột **Link job** (SRM-746) · bốn ô **Overview** trên danh sách.',
      },
      {
        kind: 'p',
        text:
          '**§0 · Các mảnh ghép khớp nhau thế nào** — đọc một lần: mỗi màn hình bên dưới là một bước trong chuỗi *hoá đơn cấp quota → tin tiêu một slot → product quyết định tin hiện ở đâu*. Bốn điều cần nắm nằm ở **Logic phía sau** đầu trang.',
      },

      /* §1 Jobs */
      { kind: 'h', text: '§1 · Jobs', path: '/recruitment/jobs' },
      {
        kind: 'p',
        text:
          '**Là gì.** Danh sách gốc của mọi tin tuyển dụng của mọi công ty, mỗi dòng một tin, mới nhất trước. HQ đọc nó để giám sát; trang công ty hiện đúng những dòng này nhưng chỉ của một công ty. Tab theo vòng đời: **All · Draft · Schedule · Open · Closed** — không còn tab *In review*. Danh sách **phân trang phía server** (giới hạn 500 dòng Notion nhắc đã không còn).',
      },
      {
        kind: 'table',
        heading: 'Những cột cần hiểu',
        cols: ['Cột', 'Nghĩa'],
        rows: [
          ['**Job ID**', 'Link **vào console** — mở trang chi tiết. Tiêu đề hay trùng; ID mới chỉ đúng một tin.'],
          ['**Job title**', 'Đi **thẳng ra tin công khai** trên site jobseeker (tab mới). Chỉ tin Open — tiêu đề tin Draft / Schedule là chữ thường, xem trước từ trang chi tiết.'],
          ['**Link job**', 'Đường dẫn công khai của tin (bản VI), bấm được, **chỉ tin Open**. Để CS / Sales kiểm nội dung và chép link mà không phải mở form sửa.'],
          ['**Category · Product · Job type**', 'Ngành từ cây phân loại. **Product** là bậc tin chạy. **Job type** là *Paid* hoặc *Free* — Free chỉ khi product được đánh dấu Free; mã bậc catalogue không nhận ra thì đọc là *Paid*. Tin đã **Closed vẫn giữ** Product và Job type của lượt chạy cuối (SRM-759).'],
          ['**Company · Company ID · Type of customer**', '`CO-XXXXXXX`. *New / Existing / Churn* là sự thật về **công ty** (Existing từ hoá đơn điện tử GTGT đầu tiên), không phải về tin.'],
          ['**Job location**', 'Các văn phòng của công ty mà tin tham chiếu, gộp theo tỉnh.'],
          ['**Created by**', '*Company* (HR của họ tự đăng) · *Admin* (HQ đăng hộ). **Không bên nào đi qua bước duyệt.**'],
          ['**Status · Exposure**', 'Công tắc Exposure **chỉ hiện ở dòng Open**. Status khác thì ô ghi *“Exposure applies only to open jobs”*.'],
          ['**Expiry date**', 'Ngày tin **thôi hiển thị và tự đóng**. Có chip **Edited** khi admin đặt tay. Ô *Expiring · 7 days* đếm theo đúng ngày này.'],
          ['**Posted**', 'Ngày đăng.'],
          ['**Views · Saves · Applied**', 'Ba bộ đếm thật duy nhất. Không có số nào suy diễn.'],
          ['**Sent CV · Not sent CV**', 'Hai phép đếm **độc lập**: *Sent* = đã chuyển tới nhà tuyển dụng, *Not sent* = còn chờ HQ duyệt CV. **Không phải chia đôi Applied** — đơn bị thu hồi hoặc bị từ chối không nằm ở cột nào, nên **1 / 1 bên cạnh Applied 3 là đúng**. *Not sent* khác 0 là việc tồn của HQ, tô màu cảnh báo.'],
        ],
      },
      {
        kind: 'list',
        heading: 'Lọc, sắp xếp, thao tác',
        items: [
          '**Ô tìm kiếm** khớp tiêu đề, mã tin và tên công ty. Lọc ngay trên **đầu cột** (tiêu đề, Job ID, công ty, ngành, product, người tạo, exposure, job type, địa điểm, loại khách) và theo **Created between**. Sắp xếp: *Newest · Most viewed · Most applied · Most saved · Expiring soon*.',
          'Nút **Overview** mở bốn ô: *Expiring · 7 days* (cuộc gọi gia hạn) · *Open, no applicants* (live 7+ ngày mà chưa ai nộp — job không hiệu quả; job mới đăng trong 7 ngày **không tính**, nên card thấp hơn số job chưa có đơn trong danh sách) · *Applications · 7 days* · *Paid and running*.',
          '**Chọn cột** để ẩn cột không cần. **Export** tải file Excel — file do server dựng, **không theo cột đang hiện**, và có thêm Package, Job type, Link job.',
          'Menu **⋮** ở mỗi dòng: **Edit** cho **mọi** trạng thái; dòng Open thêm **Show publicly / Hide from public** (công tắc Exposure) và **Close posting**. Đóng tin hỏi một lần: *“It will stop accepting applications and come off the public site immediately.”*',
          'Tick các dòng **Open** rồi bấm **Set expiry date (n)** để đặt **một ngày hết hạn cho nhiều tin**: tin hiện tới **hết ngày đó** (giờ Việt Nam) rồi tự đóng. Dòng nào không còn Open thì bị bỏ qua, thông báo nói rõ bao nhiêu.',
        ],
      },
      {
        kind: 'warn',
        text:
          '**Không có xoá.** Tin là bản ghi đã trả tiền, đã xuất bản; **Close** là kết thúc. Nút xoá ở bất kỳ đâu mới là bug, không phải việc thiếu nó.',
      },
      {
        kind: 'list',
        heading: 'Thử bằng cách',
        items: [
          'Ẩn một tin Open → tin rời **mọi** khu vực trên site jobseeker sau một lần tải lại; status **vẫn Open**.',
          'Bấm tiêu đề một tin Draft → chữ thường, không có link; bấm **Job ID** của chính tin đó → mở trang chi tiết trong console.',
          'Một tin có *Applied 3, Sent CV 1, Not sent 1* → **đúng, không phải bug**: một đơn đã bị thu hồi hoặc bị từ chối.',
          'Tick hai tin Open + một tin vừa Closed → **Set expiry date** → hai tin đổi ngày, có chip *Edited*; thông báo ghi 1 tin bị bỏ qua.',
        ],
      },
      {
        kind: 'shot',
        src: '/shots/rec/jobs-list.jpg',
        where: 'Admin',
        caption: 'Danh sách tin: bốn ô *Overview* (*Expiring 7 days · Open, no applicants · Applications 7 days · Paid and running*), tab **All · Draft · Schedule · Open · Closed**, cột *Link job* mở tin trên site công khai, cột *Job type* là *Paid* / *Free*.',
      },

      /* §2 New job posting */
      { kind: 'h', text: '§2 · New job posting', path: '/recruitment/jobs/new' },
      {
        kind: 'p',
        text:
          '**Là gì.** Một form, tám mục, theo thứ tự trên màn hình: **Posting setup** · **Job content** · **Job information** · **Card artwork** (chỉ khi product có bán) · **Candidate expectation** · **Applications** · **Candidate consent file** (§2.9) · **Internal (HQ only)**. Thanh bên phải **đếm tiến độ** — *… done to post* — với danh sách **Still missing**: chip màu chặn **lưu**, chip xám *· to publish* chặn **Post**.',
      },
      {
        kind: 'p',
        text:
          '**Trang công ty có cùng form, khác hai chỗ:** công ty cố định là nhà tuyển dụng đang đăng nhập, và **không có ô chọn hoá đơn** — nhà tuyển dụng đăng từ các product công ty đang giữ, và **không bao giờ thấy bậc Free**.',
      },
      {
        kind: 'table',
        heading: '§2.1 · Posting setup — phần tiền',
        cols: ['Field', 'Nghĩa', 'Thử bằng cách'],
        rows: [
          ['**Company**', 'Tìm theo tên hoặc ID (`CO-XXXXXXX`). Thẻ tóm tắt hiện ID, trụ sở và link *Open company →*. Công ty **không có MST** hoặc **đã archived** vẫn lưu nháp được nhưng **không lên live được** — form nói rõ. **Đổi công ty được khi tin còn là Draft và chưa có đơn ứng tuyển**; đổi thì xoá địa điểm, hoá đơn, product và người nhận hồ sơ của công ty cũ.', 'Chọn công ty chưa có MST → Post bị từ chối, *Save as draft* vẫn chạy. Mở một tin Open → ô Company bị khoá, có ghi lý do.'],
          ['**Invoice**', 'Chỉ hoá đơn **đã khai (declared)**, **còn quota đăng tin**, mới nhất trước — và chỉ của **chính công ty này**. Đơn chưa trả tiền không mua được gì. Chọn *— none (Free job) —* cho tin miễn phí.', 'Chọn hoá đơn của công ty A rồi đổi sang công ty B → hoá đơn của A phải biến mất.'],
          ['**Main product**', 'Bậc tin chạy, kèm thời lượng hiển thị (*30 days*). Có hoá đơn thì chỉ còn **các dòng đăng tin của hoá đơn đó mà công ty còn quota** — dòng hết slot, hết hạn hoặc là dịch vụ thủ công (*Quảng cáo Facebook*) bị **ẩn hẳn**, không phải hiện mờ. Dòng gợi ý đổi từ *Free tier (no invoice)* sang *This invoice’s job-posting products the company still has quota for* — đó là phép kiểm màn hình nối dây đúng.', 'Chọn hoá đơn → danh sách đúng bằng các dòng còn quota của hoá đơn đó. Đổi hoá đơn → product cũ bị **xoá**, không giữ lại.'],
          ['**Add-on — Label**', 'Badge gắn trên tin (*Hot job*, *Super star*). Đến từ dòng riêng trên hoá đơn, hoặc từ một product trên hoá đơn có kèm nó.', 'Chọn add-on trước Main product → bị chặn: *“Pick an invoice and a main product first”*.'],
          ['**Add-on — Display placement**', 'Ghi nhận việc mua vị trí cao cấp. Cùng điều kiện như Label. **Hiện mới trừ quota, chưa đổi gì trên site** — registry vị trí chưa có khối cho add-on.', 'Như trên.'],
          ['**Publish at**', 'Để trống = đăng ngay. Giờ tương lai = **Schedule**; đổi sau thì dời lịch.', 'Đặt giờ trong quá khứ → bị từ chối: *“Publish time must be in the future.”*'],
          ['**Exposure**', 'On / Off, độc lập với status.', 'Post với Exposure Off → status Open, **không thấy trên site**.'],
          ['**Post anonymously** *(mới)*', 'Ứng viên thấy *“Saramin’s Client”* và logo Saramin thay cho công ty — không tên, logo, địa chỉ, thông tin hay tag công ty. **Hồ sơ vẫn về công ty.** Mọi product, kể cả Free; sửa được cả khi tin Open. Console vẫn hiện công ty thật, trang chi tiết có tag **Anonymous**.', 'Bật → Post → trang công khai không có tên công ty; trong console tin có tag *Anonymous*.'],
        ],
      },
      {
        kind: 'p',
        text:
          '*“Products come from the selected invoice. With no invoice, only free products are offered.”* — dòng chữ dưới ô chính là luật. **HQ đăng tin Free cho một công ty là cách duy nhất có tin miễn phí**; trang công ty không bao giờ chào bậc đó. Khi không bậc nào của công ty dùng được, form nói thẳng tin **chưa đăng được** và trỏ sang việc cấp quota trên trang công ty.',
      },
      {
        kind: 'shot',
        src: '/shots/rec/job-new-top.jpg',
        where: 'Admin',
        caption: '**New job posting** — mục *Posting setup*: *Company*, *Publish at* (để trống = đăng ngay), *Invoice* (mặc định *— none (Free job) —*), *Main product*, hai ô add-on (khoá cho tới khi có hoá đơn và Main product), *Exposure*, *Post anonymously*.',
      },
      {
        kind: 'shot',
        src: '/shots/rec/job-new-product.jpg',
        where: 'Admin',
        caption: 'Chọn công ty → thẻ công ty hiện ra; chọn **Invoice** *1C26TTD/0170* → *Main product* chỉ còn **các dòng đăng tin của hoá đơn đó còn quota** (ở đây: Tiêu Điểm 30 ngày và dòng tặng 15 ngày). Bên phải: danh sách *Still missing* trước khi Post được.',
        note: 'Băng vàng là một chốt thật: **công ty không có MST thì tin không lên Open được** — chỉ lưu nháp. Google Việt Nam là công ty nước ngoài, đã Verified và đã có hoá đơn, nhưng vẫn bị chặn ở đây.',
      },
      {
        kind: 'table',
        heading: '§2.2 · Job information — những gì ứng viên lọc và tìm',
        cols: ['Field', 'Nghĩa'],
        rows: [
          ['**Title**', 'VI **bắt buộc** (đây là thứ chặn Post); EN tuỳ chọn, thiếu thì lấy bản VI. Tối đa 120 ký tự.'],
          ['**Quick pick** *(mới)*', 'Một bảng chọn **ngành, vị trí, chuyên môn** cùng lúc, có ô tìm (không dấu cũng tìm được). Bấm *Apply* chỉ **điền vào ba ô bên dưới** — vẫn sửa được từng ô. *Clear all* rồi *Apply* thì xoá cả ba.'],
          ['**Job category**', 'Chọn **trước** — job roles và specialisations bên dưới là những cái thuộc nó. Bắt buộc để Post; nháp lưu không cần. Đổi ngành thì xoá các vị trí đã chọn theo ngành cũ.'],
          ['**Job roles**', 'Ít nhất 1 để đăng, **tối đa 3**. Theo ngành. Đây là **chức danh công việc** (*Backend developer*), không liên quan gì tới role của admin.'],
          ['**Specialisations**', 'Cấp thứ ba của cây phân loại, chia nhóm theo ngành — *Chuyên môn, Tech stack, Công cụ, Chuyên khoa…* **Tối đa 3 mỗi nhóm**; chip đã chọn ghi *“nhóm · giá trị”* để biết nhóm nào đầy. Tuỳ chọn. Có để **ứng viên lọc**, không để hiển thị.'],
          ['**Work type · Contract type**', 'Hai câu hỏi, hai field. *Work type* = nơi / cách làm (*In office · Remote · Hybrid · Oversea*). *Contract type* = quan hệ lao động (*Fulltime · Part-time · Contract · Internship · Probation · Freelance · Seasonal*). *Fulltime + Remote* là tin bình thường.'],
          ['**Job level · Industry**', 'Job level: *Intern / Fresher / Experienced / Manager / Director and above* — **chọn tới 3** (SRM-736); để trống đọc là *Any level*. Industry là lĩnh vực của công ty, một trục khác với Job category.'],
          ['**Locations** *(mới)*', 'Danh sách **tỉnh thành** tin tuyển ở đó, tối đa 10, chia theo ba miền. **Khác ô Working locations**: ô này nói tin mở ở thành phố nào; site jobseeker đọc nó trước, trống thì mới lấy theo văn phòng. Tuỳ chọn, không chặn Post.'],
          ['**Skills**', 'Tối đa 10, **chỉ chọn từ danh mục** — không gõ tự do. Có vị trí thì *Suggested for the selected roles* lên đầu, rồi tới gợi ý theo ngành, *Other skills* ở dưới; tìm được theo tên khác (gõ *ReactJS* ra *React*). Kỹ năng chữ tự do cũ hiện *“· unrecognised — replace”* và **không bao giờ bị bỏ lặng lẽ**. **Kỹ năng chỉ xếp hạng ứng viên, không loại ai.**'],
          ['**Working locations**', 'Chọn từ **văn phòng của chính công ty**, tối đa 3. Cái chọn đầu tiên là cái hiện trên thẻ và kết quả tìm kiếm (*Shown on cards*). *New location* tạo văn phòng ngay tại chỗ; văn phòng của công ty khác bị từ chối.'],
          ['**Salary range**', '*Negotiable*, hoặc *From / To* — để trống một đầu được: chỉ From → *Từ 15 triệu*, chỉ To → *Lên đến 25 triệu*. Tiền VND hoặc USD (tin USD in thêm dòng *trả bằng VND theo tỉ giá ngày ký hợp đồng*). **Show to Job Seekers** quyết định có in con số ra không.'],
        ],
      },
      {
        kind: 'p',
        text:
          '**§2.3 · Applications — ai nhận hồ sơ.** Một ô chọn trong **người liên hệ của công ty**. Mọi người được chọn đều **nhận hồ sơ qua email**; người chọn đầu tiên còn là **tên ứng viên thấy trên tin** (*Candidates will see: …*). Lựa chọn được **chép**, không liên kết — đổi tên người liên hệ ở CRM sau này **không** viết lại tin đang chạy. Người liên hệ **chưa có email** thì mở ra để sửa thay vì được chọn. *New contact* tạo người mới ngay tại chỗ.',
      },
      {
        kind: 'p',
        text:
          '**§2.4 · Job content — thứ ứng viên đọc.** Ba ô **Description**, **Requirements** và **Benefits**, mỗi ô có tab VI và EN. Description và Requirements cần bản **tiếng Việt** để Post; Benefits tuỳ chọn; bản tiếng Anh thiếu thì lấy bản tiếng Việt. Trình soạn thảo cho **đoạn văn, gạch đầu dòng hai cấp** (Tab thụt vào, Shift+Tab lùi ra), **đánh số** và **in đậm** — không nghiêng, không link, không tiêu đề, để mọi tin trên site cùng một kiểu chữ. Dán từ Word vào thì sạch định dạng.',
      },
      {
        kind: 'warn',
        text:
          '**Notion đi sau build ở §2.4 và §2.2.** (1) Notion ghi trình soạn thảo “chỉ có cấu trúc — không in đậm”: từ 28/09 build cho **in đậm và gạch đầu dòng 2 cấp** (SRM-743). (2) Notion mô tả **Benefits** là danh sách chọn, *điền sẵn từ bộ phúc lợi của công ty*, mỗi dòng một loại cố định + mô tả, có nút *Back to company defaults*: build đã thay bằng **một ô chữ tự do** dưới Job content (SRM-742) — tin mới **không còn điền sẵn**, các phúc lợi cũ đã được gộp thành chữ, không mất gì.',
      },
      {
        kind: 'table',
        heading: '§2.5 · Card artwork — chỉ hiện cho thứ product có bán',
        note: 'Mục này **chỉ xuất hiện khi Main product đã chọn có bao gồm nó**; tin Basic không có mục artwork và sẽ không bao giờ có. Artwork **không bắt buộc để Post** — khung trống thì thẻ để trơn, không chặn. Tab *Company images* có nút **Add images** để thêm ảnh vào kho của công ty ngay tại đây (thêm đúng 1 ảnh thì tự chọn luôn); đổi công ty khi tin còn nháp thì ảnh của công ty cũ bị gỡ. Luật đầy đủ của kho ảnh: trang **Companies → Company image source**.',
        cols: ['Khung', 'Là gì'],
        rows: [
          ['**Card photo (at rest)**', '596 × 258 — thẻ trên các dải trả phí. Bấm **Pick image** → bộ chọn có **3 tab**: **Company images** (kho ảnh riêng của công ty — mở sẵn khi công ty đã có ảnh, khoá khi chưa chọn công ty) · **Image gallery** (thư viện ảnh có bản quyền của HQ, ảnh hợp ngành lên trước) · **Upload** (file chỉ đi cùng tin này, tối đa 20 MB). Dưới khung ghi nguồn: *Company image* / *Gallery* / *Uploaded*.'],
          ['**Card photo (on hover)**', '600 × 1120 — thẻ cao khi rê chuột. Cùng bộ chọn 3 tab như trên.'],
          ['**Short description**', 'Tối đa 400 ký tự, hiện khi rê chuột.'],
          ['**Card tag**', 'Mỗi lúc một pill, xoay qua ba nhóm — **Company tag** (ngày 1–10), **Job tag** (ngày 11–20), **Benefit tag** (ngày 21–30). Chọn từ danh mục **Job tags** theo **tiêu chí** của nó, không gõ.'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/img-source/job-artwork-frames.jpg',
        where: 'Admin',
        caption: 'Mục **Card artwork** khi sửa một tin: hai khung — *Photo — landscape* 596 × 258 và *Photo — portrait* 600 × 1120 — mỗi khung ghi **nguồn ảnh** (ở đây *Gallery*) và hai nút **Change · Clear**.',
      },
      {
        kind: 'shot',
        src: '/shots/img-source/job-picker-company.jpg',
        where: 'Admin',
        caption: 'Bấm **Change** / **Pick image** → bộ chọn ba tab, mở sẵn **Company images** khi công ty đã có ảnh trong kho.',
      },
      {
        kind: 'table',
        heading: '§2.6 · Candidate expectation — dùng để ghép và lọc, không hiện như yêu cầu',
        cols: ['Field', 'Luật'],
        rows: [
          ['**Number of headcount**', 'Tuỳ chọn.'],
          ['**Years of experience (min – max)**', '**Bắt buộc** — chọn từ các mốc trong master data (*No experience, Less than 1 year, từng năm, Over 20 years*), hoặc tick **No experience required**: ghi 0 không trần và in *“Không yêu cầu kinh nghiệm”* trên trang việc làm.'],
          ['**Minimum education level**', '**Bắt buộc** — trang việc làm luôn in nó. Tin mới **mặc định *No requirement***; các mức xếp theo thang (*No requirement, High school, Vocational, College, Bachelor, Master, PhD*).'],
          ['**Nationality · Gender · Age**', 'Tuỳ chọn, mỗi ô có công tắc **Show to Job Seekers** riêng. **Nhạy cảm về pháp lý** trong tin tuyển dụng ở Việt Nam — cần khách quyết có thu và có hiển thị không. *Marital status* đã bỏ từ 21/09.'],
          ['**Cover letter requirement**', '*Always required · Optional · Never required*.'],
        ],
      },
      {
        kind: 'p',
        text: '**§2.7 · Internal (HQ only).** Ghi chú **không bao giờ hiện công khai** — chỉ người vận hành HQ đọc được.',
      },
      {
        kind: 'table',
        heading: '§2.8 · Lưu nháp và Post',
        cols: ['', 'Save as draft', 'Post'],
        rows: [
          ['Cần', 'Công ty · Tiêu đề (VI) · Địa điểm làm việc', 'Ba cái đó **cộng** Main product · Job category · Job role · Skill · Lương · Description (VI) · Requirements (VI) — **10 field**. Job mới còn cần công ty có **ít nhất một file đồng ý xử lý dữ liệu** (§2.9)'],
          ['Tốn', 'Không gì cả', '**Một slot** của Main product, trừ ngay khi tin lên Open (hoặc được hẹn lịch)'],
          ['Thất bại thì', '—', 'Nháp được giữ. Hết quota → cấp / bán thêm rồi thử lại ngay trên màn hình đó. Tier hết chỗ → chọn tier khác'],
        ],
      },
      {
        kind: 'p',
        text:
          'Post báo **mọi field còn thiếu cùng lúc**. Trình duyệt còn **tự lưu**: tải lại trang giữa chừng sẽ hiện *Unsaved changes recovered* với *Restore* và *Discard*. Rời trang khi còn chỗ chưa lưu thì form hỏi trước.',
      },

      /* §2.9 Candidate consent file — the company's own data-processing consent file.
         Written 01/12/2026 to the newest requirement: Thu's Figma notes of 01/12 on the
         "[CO] Apply job policy" frame (ONE language is enough, VI or EN — no longer "VI first").
         On origin/dev that day the build still demanded the Vietnamese file first
         (svn-be 04db74b9b JobConsentFileRule + CompanyConsentDocument.upload; admin df8b4835
         company-consent-file-field.tsx; svn-web b0552309f job-consent-file-field.tsx) — the page
         states the rule, not the gap. Everything else checked against that build: per-company file,
         every upload a new version in force at once, PDF/DOCX ≤ 10 MB, the publish gate on postings
         created after V979, Saramin's DOCX template filled with company name + email (CRM company
         email, else the first contact's) for older postings, the batch-apply line per ticked row.
         "Only one language → everyone gets it" is inferred from the 01/12 rule; the build so far
         falls back to VI only. No screenshot yet: the card is being redrawn (drag and drop,
         "Templates", two lines removed) — shoot it once that ships. */
      { kind: 'h', text: '§2.9 · File đồng ý xử lý dữ liệu của ứng viên', path: '/recruitment/jobs/new' },
      {
        kind: 'p',
        text:
          '**Tóm lại:** mỗi công ty có **file đồng ý xử lý dữ liệu cá nhân** của riêng mình — văn bản ứng viên xác nhận đã đọc trước khi nộp hồ sơ. File gắn với **công ty, không gắn với từng job**: tải lên một lần, mọi job của công ty dùng chung. **Job mới chỉ Post được khi công ty đã có ít nhất một file.** Job cũ mà công ty chưa có file thì ứng viên nhận **file mẫu của Saramin**, đã điền sẵn tên và email công ty.',
      },
      {
        kind: 'table',
        heading: '§2.9a · Tải file lên ở đâu, ai tải được',
        cols: ['', 'Admin', 'Trang công ty'],
        rows: [
          ['**Chỗ tải**', 'Mục **Candidate consent file** trên form tạo job và form sửa job, ngay dưới mục *Applications*. Phải **chọn công ty trước** — chưa chọn thì mục này chỉ nhắc chọn công ty.', 'Mục **File đồng ý xử lý dữ liệu** trên form tạo job và form sửa job, ngay dưới mục *Applications*.'],
          ['**Ai tải lên được**', 'Người có quyền **tạo hoặc sửa job**.', 'Thành viên có quyền **đăng job**.'],
          ['**Ai chỉ xem được**', 'Người chỉ có quyền xem job: thấy file, tải về được, **không có nút tải lên**.', 'Thành viên chỉ có quyền xem job: thấy file và lịch sử, không tải lên được.'],
        ],
      },
      {
        kind: 'list',
        heading: '§2.9b · Luật của file',
        items: [
          '**Mỗi ngôn ngữ một file: Tiếng Việt và Tiếng Anh.** Cần **ít nhất một** ngôn ngữ — Việt hay Anh đều được, không ngôn ngữ nào phải có trước. Có cả hai thì ứng viên nhận đúng ngôn ngữ mình đang xem (§2.9d).',
          '**Định dạng: PDF hoặc Word (.docx), tối đa 10 MB.** File khác bị từ chối ngay lúc chọn.',
          '**Hệ thống không đọc nội dung file.** Nội dung là của công ty, công ty tự chịu trách nhiệm.',
          '**Có sẵn hai file mẫu** (Tiếng Việt, Tiếng Anh) để tải về ngay trong mục này. Công ty chỉ cần điền **tên công ty** và **email công ty** vào mẫu, rồi tải lên lại.',
          '**Mỗi lần tải lên là một phiên bản mới, có hiệu lực ngay** cho **mọi job** của công ty — kể cả job đang Open. Phiên bản cũ **không sửa, không xoá** được.',
          '**Lịch sử phiên bản** (nút *Version history* ở góc mục): ngôn ngữ, số phiên bản, tên file, người tải, ngày tải. Phiên bản đang dùng có nhãn *In force*. Bản nào cũng tải về được.',
        ],
      },
      {
        kind: 'table',
        heading: '§2.9c · Job nào bắt buộc có file',
        note: '**Email điền vào file mẫu của Saramin:** email công ty ở *CRM → Companies → Company details*. Ô đó trống thì lấy email của **người liên hệ đầu tiên** của công ty.',
        cols: ['Job', 'Cần file để Post?', 'Ứng viên nhận file nào'],
        rows: [
          ['**Job mới** — tạo từ khi có quy định này', '**Có.** Thiếu file thì *Save as draft* vẫn được, nhưng **Post** (Admin) và **đăng job** (trang công ty) bị từ chối. Form báo ngay trong mục file đồng ý và trong danh sách việc còn thiếu (*Consent file*).', 'File của công ty'],
          ['**Job cũ** — tạo trước khi có quy định này, kể cả job chuyển từ hệ thống cũ sang', '**Không.** Đăng, mở lại như bình thường.', 'Công ty đã có file → **file của công ty**. Chưa có → **file mẫu của Saramin, điền sẵn tên và email công ty**.'],
        ],
      },
      {
        kind: 'table',
        heading: '§2.9d · Ứng viên thấy gì khi nộp hồ sơ',
        cols: ['Chỗ', 'Ứng viên thấy'],
        rows: [
          ['Panel **Apply** trên trang job', 'Ô “Tôi xác nhận đã đọc kỹ, hiểu rõ các **quy định** và về việc xử lý dữ liệu cá nhân của tôi”. Bấm chữ **quy định** → **tải file về** (mở tab mới); bấm vào đó **không** tự tick ô. Chưa tick thì không nộp được.'],
          ['Hộp **Batch apply**', 'Tick job nào thì **dòng xác nhận của job đó** mới hiện ngay dưới job, với link **quy định** riêng của job đó (mỗi công ty một file). Không tick thì không hiện. Bấm *Confirm* là xác nhận cho mọi job đã tick.'],
          ['Ngôn ngữ của file', 'Theo ngôn ngữ ứng viên đang xem site: **Tiếng Việt → file Tiếng Việt**, **Tiếng Anh / Tiếng Hàn → file Tiếng Anh**. Công ty chỉ có một ngôn ngữ thì mọi ứng viên nhận file đó.'],
          ['Công ty tải phiên bản mới đúng lúc ứng viên đang mở panel', 'Nộp bị từ chối, ô xác nhận tự bỏ tick, panel báo văn bản vừa được cập nhật. Ứng viên đọc lại rồi xác nhận lại.'],
        ],
      },
      {
        kind: 'p',
        text:
          '**Mỗi hồ sơ ghi lại đúng file và đúng phiên bản** ứng viên đã xác nhận. Công ty đổi file sau đó **không** làm thay đổi hồ sơ đã nộp.',
      },
      {
        kind: 'list',
        heading: 'Thử bằng cách',
        items: [
          'Tạo job mới cho một công ty chưa có file → *Save as draft* được, **Post** bị từ chối và form chỉ vào mục file đồng ý. Tải lên một file PDF (một ngôn ngữ bất kỳ) → Post được.',
          'Chọn một file .png → bị từ chối ngay. Chọn file Word 12 MB → bị từ chối.',
          'Trên site ứng viên, mở một job cũ của công ty chưa có file → **Apply** → bấm **quy định** → tải về file Word của Saramin, có tên công ty và email công ty.',
          'Tải lên phiên bản mới → *Version history* thêm một dòng, bản mới mang nhãn *In force*. Mở lại job đó trên site ứng viên → **quy định** tải về file mới.',
        ],
      },

      /* §3 Job detail */
      { kind: 'h', text: '§3 · Job detail', path: '/recruitment/jobs/:id' },
      {
        kind: 'p',
        text: '**Là gì.** Một màn hình trả lời câu hỏi *tin này đang làm gì lúc này*.',
      },
      {
        kind: 'table',
        heading: 'Các khung',
        cols: ['Khung', 'Đọc để biết'],
        rows: [
          ['**Posting state**', '*Exposure*, **Current tier**, **Add-ons** (các add-on đang chạy, *“HOT JOB TAG · until 27/11/2026”*), *Publish at*, **End date** (ngày giờ tin thôi hiển thị; chip *Edited* khi admin đặt tay; tin Open có biểu tượng bút để sửa). *Current tier* phải bằng Main product chọn ở Posting setup — đây là nơi lộ ra một product chọn sai.'],
          ['**Engagement**', '*Views · Saves · Applications* — ba bộ đếm thật.'],
          ['**Classification · Hiring brief**', 'Tin đòi hỏi gì, nói lại — gồm mọi *Job level* và dòng *Locations*.'],
          ['**Card artwork**', 'Các khung tin vẽ trên dải trả phí. **Chỉ có ở các bậc trên cùng**; không có artwork thì khung không hiện, và đó là bình thường.'],
          ['**Nội dung**', 'Description, Requirements và Benefits, tab VI / EN.'],
        ],
      },
      {
        kind: 'table',
        heading: 'Thao tác ở đầu trang — tuỳ trạng thái',
        cols: ['Thao tác', 'Khi nào', 'Làm gì'],
        rows: [
          ['**Edit**', 'Mọi trạng thái', 'Mở form. Tin cũ có cảnh báo một dòng: *“Saving replaces the description; structured details carried over from the previous admin are not kept.”*'],
          ['**Applications (N)**', 'Mọi trạng thái', 'Danh sách ứng viên của tin này.'],
          ['**Preview draft**', 'Draft · Schedule', 'Mở tin chưa đăng đúng như ứng viên sẽ thấy. Tin Open thì xem trang thật từ danh sách.'],
          ['**Post now**', 'Draft · Schedule', 'Đăng. Chưa chọn bậc thì mở hộp *Choose a posting tier*. Công ty thiếu MST hoặc không Active thì nút **khoá sẵn**, rê chuột thấy lý do.'],
          ['**Warranty**', 'Open · Closed, **tin trả phí**, không phải tin bảo hành', 'Tạo ngay một **Draft tin bảo hành** — đăng lại miễn phí trên một product Free. Xem **§3.1**.'],
          ['**Duplicate**', 'Mọi trạng thái', 'Chép tin thành một Draft mới.'],
          ['**Add add-on** *(mới)*', 'Open, đang có lượt chạy', 'Thêm *Display placement* và / hoặc *Label* cho tin đang chạy — xem bảng dưới. Chỉ ở Admin; trang công ty không có.'],
          ['**Close job**', 'Open', 'Ngừng nhận hồ sơ và gỡ tin khỏi site **ngay lập tức**.'],
          ['**Reopen**', 'Closed', 'Đưa tin **về Draft** — vẫn chưa ai thấy. **Đăng lại thì tốn một slot.**'],
        ],
      },
      {
        kind: 'table',
        heading: 'Add add-on — thêm badge / vị trí cho tin đang chạy',
        cols: ['Điều', 'Luật'],
        rows: [
          ['Lấy từ đâu', 'Chọn một **hoá đơn đã khai** còn add-on mà tin này nhận được; mặc định là hoá đơn của chính tin. Add-on miễn phí luôn được.'],
          ['Mỗi loại một cái', 'Loại nào **đang chạy** thì bị khoá, ghi *“running until …”*; hết hạn rồi mới thêm được cái khác. Đầu hộp thoại liệt kê các add-on đang chạy.'],
          ['Chạy bao lâu', 'Bắt đầu **ngay**, chạy đủ số ngày của nó, nhưng **không quá ngày tin hết hạn**. Tin hết trước thì hộp thoại **cảnh báo** (*“The posting ends in 3 days — … will only run 3 days”*) — vẫn cho làm.'],
          ['Giá', 'Bước xác nhận ghi từng add-on *“uses 1 unit from invoice X”* (hoặc *free*) và ngày kết thúc. **Không hoàn tác, không hoàn tiền.**'],
        ],
      },
      {
        kind: 'warn',
        text:
          '**Notion vẫn mô tả *Upgrade tier* — build đã bỏ nó từ 28/09/2026.** Hộp thoại nâng bậc (*Currently published under X*, bốn trạng thái *Available / No slots left / Not purchased / Expired*) **không còn**; bậc của tin **cố định từ lúc đăng**. Muốn đọc quota của khách theo từng bậc thì xem **CRM → Customers → Products & billing**. Bốn trạng thái đó giờ chỉ còn trong hộp *Choose a posting tier* khi Post một nháp chưa chọn bậc. Notion cũng ghi *Posting valid until …* ở đầu trang — nó đã chuyển thành dòng **End date** trong khung *Posting state*.',
      },
      {
        kind: 'p',
        text:
          '**Post, Add add-on và Close đều có chặn bấm đúp.** Nếu bấm đúp nhanh mà quota bị trừ hai lần thì báo bug.',
      },
      {
        kind: 'shot',
        src: '/shots/rec/job-detail.jpg',
        where: 'Admin',
        caption: 'Chi tiết một tin đang **Open**: nút *Edit · Applications · Add add-on · Close job* — không còn *Upgrade tier*. Khung *Posting state*: Exposure, **Current tier**, Add-ons, Publish at, **End date** (sửa được bằng bút chì).',
        note: '**Exposure độc lập với status**: tin có thể đang *Open* mà vẫn không ai thấy, nếu Exposure tắt.',
      },

      {
        kind: 'h',
        text: '§3.1 · Job bảo hành (Warranty) — đăng lại miễn phí cho tin không có ứng viên',
      },
      {
        kind: 'p',
        text:
          'Sales có thể bán tin kèm **bảo hành**: nếu tin không có ứng viên, HQ **đăng lại miễn phí**. Từ **12/10/2026** (SRM-940) việc đó làm ngay trên chi tiết tin gốc: nút **Warranty** tạo một **bản nháp tin bảo hành**, HQ chọn một product **Free** rồi đăng — **không hoá đơn, không trừ quota, không add-on**. Hai tin liên kết hai chiều. Đối chiếu code ngày 25/10/2026: svn-be `origin/dev` (`JobWarrantyService`, `JobService`), saramin-vn-admin `origin/dev`.',
      },
      {
        kind: 'table',
        heading: 'Khi nào có nút Warranty',
        note: 'Hệ thống tự quyết (svn-be), Admin không tự đoán. Không đủ điều kiện thì nút **ẩn**, không phải khoá.',
        cols: ['Điều kiện', 'Ghi chú'],
        rows: [
          ['Tin gốc đang **Open** hoặc **Closed**', 'Kể cả khi tin vẫn đang chạy. Draft / Schedule thì không có nút'],
          ['Tin gốc là tin **trả phí**', 'Lượt chạy gần nhất của tin được đăng **bằng một PO** và trên **product không Free**. Tin đăng bằng product Free, quà tặng, hay chính tin bảo hành thì **không** bảo hành được'],
          ['Tin gốc **không phải** tin bảo hành', 'Không bảo hành của bảo hành'],
          ['Bạn có quyền **Create warranty job**', '`job:create_warranty` — mặc định *hq_admin* và *vn_ops*'],
          ['Số lần', '**Không giới hạn** — một tin gốc có thể có nhiều tin bảo hành'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/warranty/job-detail-warranty-button.jpg',
        where: 'Admin',
        caption: 'Tin gốc (trả phí, *Closed*): nút **Warranty** cạnh *Edit*. Khung *Posting state* ghi **Warranty jobs (1)** kèm mã tin bảo hành, bấm được.',
      },
      {
        kind: 'list',
        heading: 'Từng bước',
        items: [
          'Mở **Recruitment → Jobs** → mở **tin gốc** → bấm **Warranty**. **Không có hộp xác nhận**: hệ thống tạo ngay một **Draft**, báo *“Warranty draft {mã} created”* và mở form sửa.',
          'Đầu form có dải *“Warranty job for {mã gốc} · {tiêu đề} →”* (bấm về tin gốc) và tag **Warranty job**. Nội dung **chép từ tin gốc** — sửa được tất cả, **trừ công ty**: công ty bị khoá, ghi *“A warranty job stays with the original job\'s company.”*',
          '**Product**: chọn một product **Free** đăng tin (ví dụ *Tin tuyển dụng miễn phí 15 ngày*). Bỏ trống thì báo *“Pick the free product this warranty posts on”*; danh sách trống thì *“No free product is set up”* — bật một product Free ở **Products** trước. Không có ô chọn hoá đơn; khối dưới ghi **Type: Warranty · Price: Free · no quota used**.',
          '**Không có add-on** cho tin bảo hành — hệ thống từ chối cả khi tạo lẫn khi tin đang chạy.',
          'Bấm **Post** (hoặc đặt **Publish at** để hẹn giờ). Kiểm tra như mọi tin — công ty **Active**, có **MST**, đủ field — **trừ** hoá đơn và quota. Công ty bị archive hay thiếu MST thì vẫn tạo được nháp nhưng **không đăng được**.',
        ],
      },
      {
        kind: 'shot',
        src: '/shots/warranty/warranty-job-form.jpg',
        where: 'Admin',
        caption: 'Form tin bảo hành: dải **Warranty job for …**, công ty **khoá**, **Product** chỉ chọn product Free, khối *Type Warranty · Price Free · no quota used*.',
      },
      {
        kind: 'table',
        heading: 'Sau khi đăng — thấy ở đâu',
        cols: ['Ở đâu', 'Thấy gì'],
        rows: [
          ['**Chi tiết tin bảo hành**', 'Tag **Warranty** cạnh trạng thái và tag nội bộ **Job Bảo Hành**. *Posting state*: **Warranty of → {mã gốc} · {tiêu đề}**, *Current tier* = product Free đã chọn, **Price: Free · warranty**. Không có nút Warranty, không có Add add-on'],
          ['**Chi tiết tin gốc**', '*Posting state*: **Warranty jobs (n) → {mã}, {mã}…** — mỗi mã một link, tính cả nháp'],
          ['**Danh sách Jobs**', 'Cột **Job type** = *Warranty* (không phải *Free*), cột **Warranty of** = mã tin gốc, tag *Job Bảo Hành*. Bộ lọc *Job type → Warranty* chỉ còn tin bảo hành; Export có cùng cột'],
          ['**Quota usage**', 'Đơn vị quota của **tin gốc** ghi thêm nhóm **Warranty 1**: product, ngày đăng và mã tin bảo hành'],
          ['**Trang công ty (Employer)**', 'Nhãn *Warranty* trên tin; **Product usage** → nhóm *Free job posting* có dòng **“Warranty Job · n free posts”**. Công ty **không tự đăng** được tin bảo hành — chỉ HQ'],
          ['**Site ứng viên**', 'Không khác gì tin thường'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/warranty/warranty-job-detail.jpg',
        where: 'Admin',
        caption: 'Tin bảo hành đang **Open**: tag **Warranty** và **Job Bảo Hành**; *Posting state* ghi *Warranty of* và *Price: Free · warranty*.',
      },
      {
        kind: 'shot',
        src: '/shots/warranty/jobs-list-warranty.jpg',
        where: 'Admin',
        caption: 'Danh sách Jobs lọc **Job type = Warranty**: cột *Job type*, tag *Job Bảo Hành* và cột **Warranty of** (mã tin gốc).',
      },
      {
        kind: 'table',
        heading: 'Kiểm thử — làm trên dev',
        cols: ['#', 'Làm', 'Kết quả đúng'],
        rows: [
          ['1', 'Mở một tin **trả phí** đang *Open* → **Warranty**', 'Mở ngay một **Draft**: nội dung chép, công ty khoá, không có ô hoá đơn, không add-on'],
          ['2', 'Chọn product Free → **Post**', 'Tin lên site. Quota bậc tin và hoá đơn của công ty **không đổi**'],
          ['3', 'Bấm **Warranty** lần nữa trên cùng tin gốc', 'Thêm một nháp bảo hành; tin gốc ghi *Warranty jobs (2)*'],
          ['4', 'Mở tin **Free**, tin **bảo hành**, tin **Draft** — hoặc dùng tài khoản không có quyền', '**Không có** nút Warranty'],
          ['5', 'Danh sách Jobs → lọc *Job type: Warranty* → Export', 'Chỉ tin bảo hành; file có cột *Warranty of*'],
          ['6', 'Đăng nhập tài khoản công ty → **Product usage**', 'Dòng *Warranty Job · n free posts*; tin có nhãn *Warranty*'],
          ['7', 'Đăng một tin **thường** mà không chọn hoá đơn', 'Vẫn bị chặn như cũ — đường không hoá đơn **chỉ** dành cho tin bảo hành'],
        ],
      },
      {
        kind: 'open',
        text:
          '**Khác với bảo hành CV search / Manual service:** tin bảo hành **không có ô lý do** (bảo hành CV search / Manual service bắt buộc lý do, xem trang **Quota usage §5**). Muốn ghi lý do thì hiện chỉ có thể ghi vào tag nội bộ hoặc ghi chú công ty.',
      },

      /* §4 Status and Exposure */
      { kind: 'h', text: '§4 · Status và Exposure — hai công tắc, một luật' },
      {
        kind: 'table',
        heading: 'Status',
        cols: ['Status', 'Nghĩa', 'Trên trang jobseeker', 'Rời trạng thái khi'],
        rows: [
          ['Draft', 'Đã lưu, chưa từng đăng (hoặc vừa được mở lại)', 'Không có mặt', 'Post → Open, hoặc đặt Publish at tương lai → Schedule'],
          ['Schedule', 'Sẽ đăng vào giờ đã chọn (slot **đã trừ** lúc hẹn)', 'Chưa có mặt', 'Tới giờ → **tự** thành Open — sweep chạy **mỗi phút**. Lúc đó công ty không còn Active + MST thì tin **nằm lại Schedule**, thử lại phút sau (§9)'],
          ['**Open**', 'Đã đăng và còn trong hạn', 'Đang chạy — liệt kê, tìm được, ứng tuyển được **nếu Exposure On**', 'Qua *End date* → **tự** Closed (sweep **mỗi giờ**, nên status có thể trễ tới 1 giờ — nhưng tin thôi hiện và thôi nhận đơn đúng giờ), hoặc bấm Close'],
          ['Closed', 'Hết hạn, hoặc đóng tay', 'Chỉ còn thông báo, không ứng tuyển được', 'Admin: **Reopen** → Draft (đăng lại tốn một slot). Trang công ty: *Reopen* → **Open ngay**, tốn một slot'],
        ],
      },
      {
        kind: 'warn',
        text:
          '**Notion ghi “vòng đời chỉ đi tới, không có mở lại — tin tương tự là một tin mới”.** Build có **Reopen** trên tin Closed (SRM-501): tin quay về **Draft**, không tự lên lại; muốn chạy thì **Post** như một nháp và **tốn một slot mới**. Ở console Admin không có đường nào đưa tin Closed thẳng về Open — **trang công ty thì có**: *Reopen* của nhà tuyển dụng đưa tin lên Open ngay và trừ một slot (§10). *(Sửa 08/10: bản trước của trang này ghi “không có đường nào”, chỉ đúng với Admin.)*',
      },
      {
        kind: 'table',
        heading: 'Exposure',
        cols: ['Status', 'Exposure hiện', 'Nghĩa'],
        rows: [
          ['Open', 'On / Off', 'On = công khai. Off = tin **vẫn Open** (hồ sơ đã nhận vẫn giữ) nhưng biến khỏi **mọi** danh sách, tìm kiếm và dải hiển thị.'],
          ['Draft · Schedule · Closed', '—', 'Không áp dụng — không có gì để hiện.'],
        ],
      },
      {
        kind: 'p',
        text:
          '**Ba điều kiện để công khai: Open và Exposure On và công ty Active** — server còn đòi công ty **có MST** và tin còn trong hạn hiển thị. Thiếu một là tin vô hình, **không có lỗi ở đâu cả**. Tin của công ty không Active còn không vào nổi Open — thao tác bị từ chối. Đây là checklist cho mọi câu hỏi *“sao tin của tôi không hiện”*, theo đúng thứ tự đó.',
      },

      /* §5 Jobseeker site — checked against svn-be 664b8a6ec + svn-web d8a43a11
         (origin/dev, 08/10/2026): PgFtsSearchAdapter / EsJobQueryBuilder,
         search-results-page.tsx, premium-jobs-band.tsx. */
      { kind: 'h', text: '§5 · Tin đi đâu trên site jobseeker' },
      {
        kind: 'table',
        heading: 'Năm câu hỏi',
        cols: ['Câu hỏi', 'Trả lời', 'Đặt ở đâu'],
        rows: [
          ['**Những khu vực nào?**', 'Đúng các khu vực trong *Placement slots* của bậc — một dải trang chủ, dải trong tìm kiếm. Không thiếu, không thừa.', 'Products & Packages → product'],
          ['**Cao tới đâu trong Job search?**', 'Sắp xếp mặc định *Recommended* nhóm kết quả theo **bậc trả phí**, đúng thứ tự *Posting ladder*, cao trước; trong một bậc xếp theo **điểm khớp từ khoá**; hoà thì **auto-refresh** mới nhất trước. *Latest*, *Date posted* và *Closing soonest* bỏ qua bậc.', 'Posting ladder · *Auto-refresh* của product'],
          ['**Lọc ra bằng gì?**', 'Bộ chọn *Select a job* — vị trí, chuyên môn, kỹ năng tick trong đó là **HOẶC**. Mọi bộ lọc khác là **VÀ**: ngành, tỉnh thành, cấp bậc, work type, contract type, lương, kinh nghiệm, học vấn, lĩnh vực, loại công ty. Tỉnh thành đọc ô **Locations** của tin trước; trống thì mới lấy theo văn phòng.', 'Job information'],
          ['**Tìm ra bằng từ khoá nào?**', 'Tiêu đề nặng nhất, rồi kỹ năng, rồi vị trí / ngành / tên công ty / cấp bậc (ngang nhau), nhẹ nhất là nội dung (mô tả + yêu cầu + phúc lợi). Trong nội dung chỉ khớp **đúng cụm từ** đã gõ. Từ chỉ có trong nội dung **vẫn tìm ra tin**, nhưng ở cuối. Chuyên môn **không** phải chữ tìm được. Tin **ẩn danh** không tìm ra bằng tên công ty.', 'Job information · Job content'],
          ['**Bao lâu?**', '*Display duration* của product — tin tự đóng ở *End date*. Admin dời *End date* thì kéo dài **thời gian hiển thị**, không kéo dài phần đẩy hạng của bậc.', 'Products & Packages → product · Job detail → End date'],
        ],
      },
      {
        kind: 'warn',
        text:
          '**Điều kiện công khai trong code chặt hơn ba điều Notion nêu.** Ngoài *Open + Exposure On + công ty Active*, server còn đòi **công ty có MST** và tin **còn trong hạn hiển thị**. Một công ty Active mà thiếu MST thì tin không hiện — và cũng không Post được.',
      },
      {
        kind: 'table',
        heading: '§5.1 · Trang tìm kiếm việc làm — ba khu vực, một tập kết quả, ba thứ tự',
        note: 'Cả ba khu vực **bắt đầu từ cùng một tập**: mọi tin khớp từ khoá. Khác nhau ở **lấy tin nào** và **xếp thế nào**.',
        cols: ['Khu vực', 'Lấy tin nào', 'Xếp theo', 'Quy tắc riêng'],
        rows: [
          ['**(1) Top section** — code gọi là *Top search*, tiêu đề *“{từ khoá} jobs for you”*', 'Tin có product phủ vùng **Top search** trong *Placement slots* — đặt trên **product**, không bao giờ trên tin', '**Làm mới gần nhất** (auto-refresh của product), không phải lần sửa cuối', 'Carousel, tối đa 8 tin. **Chỉ có khi gõ từ khoá**, và chỉ theo từ khoá — **không áp các bộ lọc khác**. Không có tin nào thì khu vực không hiện'],
          ['**(2) Danh sách kết quả** (mặc định *Recommended*)', '**Mọi** tin khớp (và qua bộ lọc)', '1 · Nhóm theo **thang bậc product**, cao trước · 2 · Trong nhóm: **điểm khớp có trọng số** — khớp tiêu đề nặng nhất, nội dung nhẹ nhất · 3 · Hoà thì auto-refresh mới nhất trước', '**Super star và Hot job là badge, KHÔNG đổi thứ tự**. Chọn *Latest* / *Date posted* / *Closing soonest* thì bỏ qua bậc hoàn toàn'],
          ['**(3) Blue zone** — code gọi là *premium band*, tiêu đề *“Lựa chọn tạo nên khác biệt”*', 'Tin khớp mà sản phẩm của tin được gắn placement **Tìm kiếm — Lựa chọn tạo nên sự khác biệt** (Products → Placement slots). Cờ *Premium package* không còn điều khiển khu này', 'Xen kẽ **theo công ty** (A, B, C, A, B…) để một khách lớn không chiếm hết dải, rồi mới tới làm mới gần nhất', 'Chèn **sau dòng kết quả thứ 3**, **chỉ ở trang 1**, tối đa 12 tin. **Ẩn khi không có tin nào**'],
        ],
      },
      {
        kind: 'warn',
        text:
          '**Notion đi trước build ở §5.1 ba chỗ — trang này ghi theo build.** (1) Notion: Blue zone **ẩn khi chưa đủ 3 tin**, tiêu đề **nêu tên công ty** (*Jobs for MB Bank & NIPPA*). Build: dải **hiện từ 1 tin**, tiêu đề **cố định**. (2) Notion: trong một bậc xếp **cứng** tiêu đề → kỹ năng → ngành → công ty → mô tả. Build: một **điểm có trọng số** (ngành, vị trí, công ty, cấp bậc **ngang nhau**), nên một tin khớp nhiều trường nhẹ có thể vượt tin khớp một trường nặng hơn. (3) Notion liệt kê **phúc lợi** là bộ lọc: server có nhận, nhưng **site không gửi** — Benefits giờ là chữ tự do. Notion cũng ghi ngành nằm trong nhóm HOẶC của *Select a job*; build lọc ngành bằng **VÀ**. Đã đọc thẳng `svn-be` / `svn-web` `origin/dev` ngày 08/10/2026.',
      },
      {
        kind: 'warn',
        text:
          '**“Làm mới gần nhất” là AUTO-REFRESH của product, không phải lần sửa cuối.** Vị trí một tin chỉ nhúc nhích khi product của nó tự làm mới — **không bao giờ vì ai đó sửa tin**. Nếu không thì sáng nào mọi nhà tuyển dụng cũng sửa một dấu phẩy để leo hạng.',
      },
      {
        kind: 'list',
        heading: 'Thử bằng cách',
        items: [
          'Tìm *UX*. Một tin Top job mà product **không** phủ vùng Top search → có trong danh sách kết quả, dưới bậc của nó, nhưng **không** có ở Top section.',
          'Hai tin Top job cùng khớp: tin có từ khoá **trong tiêu đề** thường đứng trên tin chỉ khớp một kỹ năng, kể cả khi tin kia mới được làm mới hơn — vì khớp tiêu đề nặng gấp đôi khớp kỹ năng.',
          'Sửa mô tả một tin khớp → vị trí **không đổi**. Chờ auto-refresh của product → nó nhích lên trong nhóm.',
          'Một tin có placement Premium search khớp → Blue zone **đã hiện**, sau dòng thứ 3, chỉ ở trang 1. Thêm tin của công ty khác → các công ty xen kẽ.',
          'Tìm có từ khoá **kèm** một bộ lọc tỉnh thành → Top section **không** áp bộ lọc đó (vẫn có thể hiện tin ở tỉnh khác); danh sách kết quả thì có.',
          'Đổi sắp xếp sang *Date posted* → Top job và Basic trộn tự do theo ngày; Top section và Blue zone **không đổi**.',
        ],
      },
      {
        kind: 'shot',
        src: '/shots/61-web-job-bands.jpg',
        where: 'Jobseeker site',
        caption: 'Các dải tin trên site jobseeker — mỗi dải là một khu vực mà bậc của tin phải mua quyền xuất hiện.',
      },

      /* §6 Related */
      { kind: 'h', text: '§6 · Những thứ liên quan khách cần biết' },
      {
        kind: 'table',
        note: 'Không nằm trên các màn hình này, nhưng quyết định việc làm ở đây có chạy hay không.',
        cols: ['Ở đâu', 'Vì sao quan trọng ở đây'],
        rows: [
          ['**Products & Packages → Products**', 'Một product *Job posting* **là** bậc của tin: thời lượng hiển thị, *Placement slots*, auto-refresh, card perks, vị trí trên ladder. Mọi thứ tin kế thừa đều đặt ở đó.'],
          ['**CRM → Invoice**', 'Phát hành hoá đơn GTGT là **lúc quota được cấp**. Ô *Invoice* ở Posting setup chỉ chào hoá đơn đã phát hành.'],
          ['**CRM → Customers → Products & billing**', 'Nơi **kiểm quota trước và sau** một lần Post hoặc Add add-on: từng product còn bao nhiêu slot, hết hạn khi nào.'],
          ['**System → Master data**', 'Ngành, vị trí, chuyên môn · Kỹ năng · Mốc kinh nghiệm · Trình độ học vấn · Job tags — mọi danh sách form chọn từ đó. Thêm một giá trị là **đổi dữ liệu**, không phải một bản phát hành.'],
          ['**Company site → Create job**', 'Bản form của nhà tuyển dụng: công ty cố định, không có ô hoá đơn, bậc chào từ những gì công ty đang giữ kèm quota còn lại, không có bậc Free. Công ty **chưa xác minh** thì còn không lưu nháp được.'],
          ['**Jobseeker site**', 'Bước kiểm cuối: tin hiện **đúng** các khu vực bậc của nó liệt kê, và Exposure Off gỡ nó khỏi **tất cả**.'],
        ],
      },
      {
        kind: 'open',
        text:
          '**Bốn điểm cần chốt với khách.** (1) **Khoá tiêu đề sau 72 giờ** với tin do công ty đăng (HQ miễn) — requirement có, cần xác nhận đã build trên trang công ty chưa trước khi viết test. (2) **Ngành Y tế chưa có job role nào** (nhóm “medical professionals” bị import thành nhóm lọc), nên **bệnh viện không đăng tin được** vì thiếu field bắt buộc *Job role*. Cần quyết trước khi nạp master data. (3) **Bậc cố định sau khi đăng** — *Upgrade tier* đã bỏ, nên tin Free cũng không bao giờ lên bậc trả phí được; chỉ thêm được add-on. Khách có đồng ý không, hay cần lại một cách nâng bậc? (4) **Duplicate tin** (chép thành một Draft mới) có trong requirement nhưng **console chưa làm** — có nằm trong đợt này không.',
      },

      /* §7 Test scenarios */
      { kind: 'h', text: '§7 · Kịch bản test đầu-cuối gợi ý' },
      {
        kind: 'table',
        note: 'Danh sách ngắn để mồi cho test plan — mỗi kịch bản đi qua nhiều màn hình, vì bug hay nấp ở chỗ nối.',
        cols: ['#', 'Kịch bản', 'Đạt khi'],
        rows: [
          ['1', 'Phát hành hoá đơn có 2 tin *Basic Plus*; đăng một tin trên nó', '*Main product* có *Basic Plus · 30 days*; sau Post, *Products & billing* của công ty ghi **1 of 2 posts used**'],
          ['2', 'Lưu sẵn một nháp trên *Basic Plus*; đăng thêm một tin để dùng hết 2 slot; rồi Post nháp kia', 'Post bị từ chối với thông báo hết quota; **nháp vẫn còn**. Mở một tin mới với cùng hoá đơn → *Basic Plus* **không còn được chào**'],
          ['3', 'Đăng cho một công ty mà không chọn hoá đơn', 'Chỉ còn product **Free**; tin lên mà **không trừ gì**; *Job type* ghi **Free**; nhà tuyển dụng không bao giờ thấy lựa chọn này trên trang công ty'],
          ['4', 'Post với Exposure Off, rồi bật On từ danh sách', 'Lúc Off không thấy trên site; bật On thì hiện ở các khu vực của bậc sau một lần tải lại; status **Open suốt**'],
          ['5', 'Đặt *Publish at* 09:00 ngày mai', 'Status *Schedule*, tiêu đề không có link, *Preview draft* chạy; tới 09:00 **tự** lên Open'],
          ['6', 'Thêm *Label: Hot job* cho một tin Basic đang Open bằng **Add add-on**', 'Hộp thoại nói slot lấy từ hoá đơn nào; dòng *Add-ons* hiện *HOT JOB TAG · until …*; slot add-on của công ty giảm **đúng 1**; bấm đúp chỉ trừ một lần; thử thêm Label lần hai → bị khoá *“running until …”*'],
          ['7', 'Chọn ngành IT, 2 vị trí, 4 chuyên môn tech-stack', 'Lựa chọn tech-stack thứ 4 bị khoá ở 3; trên site jobseeker tin tìm ra được bằng bất kỳ cái nào trong 3, và bằng *Select all IT*'],
          ['8', 'Đăng cho một công ty không có MST, hoặc đã archived', '*Save as draft* chạy; Post bị từ chối và lý do nêu đúng hồ sơ công ty'],
          ['9', 'Đóng một tin Open có 3 ứng viên', 'Biến khỏi mọi khu vực **ngay**; 3 hồ sơ vẫn ở màn *Applications*; không có nút xoá ở đâu cả'],
          ['10', 'Mở lại tin vừa đóng ở kịch bản 9 bằng **Reopen**, rồi Post', 'Reopen đưa tin về **Draft**, chưa ai thấy; Post **tốn một slot mới**; tin Open trở lại'],
          ['11', 'Dời *End date* một tin Open thêm 7 ngày', 'Dòng *End date* đổi, có chip **Edited**; tin hiện thêm 7 ngày rồi tự Closed; hạng trong dải trả phí **không** được kéo dài theo'],
        ],
      },
      {
        kind: 'p',
        text:
          'Notion có kịch bản *“Upgrade a live Basic job to Top Job”* — **đã bỏ** cùng tính năng; kịch bản 6 thay nó bằng *Add add-on*, và kịch bản 10–11 thêm cho hai tính năng mới (*Reopen*, *End date*).',
      },
      /* §8–§10 — not in the client's Notion page; added from the build. Checked against
         origin/dev 08/10/2026: saramin-vn-admin 45954108 · svn-be ee1db5ea9 · svn-web d8a43a11
         (admin-pages.config.ts, JobService, CompanyJobService, JobRunSchedule,
         JobLifecycleSweepService/Job, JobExpiryReminderService, JobPostingExpiryService,
         EmployerNoticeAnnouncer, PublicReadRepositoryAdapter#appliableJob). */
      { kind: 'h', text: '§8 · Quyền — ai bấm được gì trên Jobs' },
      {
        kind: 'p',
        text:
          '§8 – §10 **không có trong trang Notion** — thêm từ build (`saramin-vn-admin` `45954108` · `svn-be` `ee1db5ea9` · `svn-web` `d8a43a11`, 08/10/2026) để trả lời ba câu hay bị hỏi nhất: *ai được bấm*, *hệ thống tự làm gì khi không ai bấm*, và *bấm xong thì cái gì ở module khác đổi theo*.',
      },
      {
        kind: 'table',
        heading: 'Hàng *Jobs* trên ma trận Roles',
        note: 'Ma trận là dữ liệu, sửa ở **System → Roles**. Seed ban đầu: `hq_admin` và `vn_ops` giữ read / create / update trên `job` ở phạm vi *all*; V575 cấp `job:export` cho mọi vai trò HQ đang có `job:read` phạm vi *all*.',
        cols: ['Ô trên ma trận', 'Grant', 'Mở khoá cái gì'],
        rows: [
          ['**Read**', '`job:read`', 'Menu *Jobs* **và** *Applications* (cả hai cùng một grant), trang chi tiết tin, trang chi tiết đơn. Thiếu nó thì cả hai menu biến mất.'],
          ['**Create**', '`job:create`', '*New job* và *Save as draft*.'],
          ['**Update**', '`job:update` (kèm `job:approve`, `job:reject` của luồng duyệt cũ)', '*Edit* · *Post* / *Post now* · *Close* · *Reopen* · công tắc *Exposure* · *Set expiry date* · *Add add-on* — và **Reject một đơn** trên trang *Applications*.'],
          ['**Export**', '`job:export`', 'Nút *Export* trên **cả Jobs lẫn Applications** — một grant cho hai danh sách, không có hàng riêng cho Applications. Chỉ người đọc được phạm vi *all*: admin có phạm vi hẹp không xuất được.'],
          ['**Delete**', '`job:delete`', 'Grant vẫn còn trên ma trận nhưng **console không có nút xoá tin nào** (xem §1). Cấp nó không làm hiện ra nút gì.'],
        ],
      },
      {
        kind: 'p',
        text:
          '**Edit & sales reach — ở đây vẫn chặn cả việc XEM.** Admin có phạm vi hẹp hơn *All companies* (theo *Departments*) chỉ thấy tin của các công ty trong phạm vi; đọc hay sửa một tin ngoài phạm vi đều bị từ chối (403), và phạm vi không gắn công ty nào thì danh sách **rỗng**. **Đây là chỗ khác với Companies:** SRM-994 chỉ mở việc xem cho *CRM → Companies*, **không** cho Jobs. **Luồng duyệt tin đã bỏ (svn-be V468):** giá trị `REVIEW` còn trong từ điển chỉ để đọc tin cũ — không đường nào tạo ra nó nữa, tin của công ty lên thẳng *Open*.',
      },

      { kind: 'h', text: '§9 · Hệ thống tự làm gì — bốn việc chạy theo lịch' },
      {
        kind: 'table',
        note: 'Không ai bấm cả bốn việc này, nên đây là chỗ đầu tiên để nhìn khi *“tin tự đổi trạng thái”* hay *“khách nhận email lạ”*. Mỗi việc có audit riêng với người thực hiện là **hệ thống** (actor trống).',
        cols: ['Việc', 'Chạy khi', 'Làm gì', 'Cần biết'],
        rows: [
          ['**Mở tin hẹn giờ**', '**Mỗi phút**', '*Schedule* → *Open* khi tới *Publish at*. Ghi audit `job.auto_open`; gửi email *tin đã đăng* cho admin công ty nếu đây là lần đăng **đầu tiên**.', 'Lúc tới giờ mà công ty **không còn Active + có MST** thì tin **nằm lại Schedule** và thử lại phút sau — slot đã trừ từ lúc hẹn, không mất. Kích hoạt lại công ty là tin tự lên (muộn).'],
          ['**Đóng tin hết hạn**', '**Mỗi giờ**, phút :00', '*Open* → *Closed* khi qua *End date*. Kết thúc lượt chạy trả phí (vị trí + add-on, nhả chỗ của tier), dừng auto-refresh, ghi audit `job.auto_close`.', 'Status có thể **trễ tới 1 giờ** — nhưng tin đã **thôi hiện và thôi nhận đơn đúng giây hết hạn**, vì site jobseeker và cổng nộp đơn tự so ngày, không đợi sweep.'],
          ['**Auto-refresh**', 'Mỗi giờ, phút :05', 'Đẩy mốc *làm mới* của các tin tới lượt theo lịch của product — thứ quyết định thứ tự trong cùng một bậc (§5).', 'Chỉ tin *Open*, Exposure On, còn hạn. Không ghi audit (một tin Top job được làm mới ~11 lần / 30 ngày).'],
          ['**Nhắc sắp hết hạn**', '**09:15** mỗi sáng (giờ VN)', 'Email cho **admin của công ty**, mỗi tin *Open* hết hạn **đúng 3 ngày nữa** — kèm ngày và các bộ đếm của tin.', 'Một lần cho một hạn. Admin dời *End date* thì tin được nhắc lại theo ngày mới — cuộc gọi gia hạn của Sales nên bám mốc này.'],
        ],
      },

      { kind: 'h', text: '§10 · Mỗi thao tác kéo theo gì ở chỗ khác' },
      {
        kind: 'table',
        note: '**Không thao tác nào hoàn slot.** Đóng sớm, mở lại, ẩn — slot đã trừ là đã tiêu. Câu hỏi *“đóng rồi có được trả lại không”* luôn là **không**.',
        cols: ['Thao tác', 'Quota', 'Site jobseeker', 'Đơn ứng tuyển', 'Thông báo · log'],
        rows: [
          ['**Save as draft**', 'Không', 'Không có mặt', '—', '—'],
          ['**Post** (để trống *Publish at*)', 'Trừ **1 slot** Main product + 1 đơn vị mỗi add-on có phí; giữ một chỗ trong sức chứa của tier', 'Lên ngay **nếu Exposure On**', 'Bắt đầu nhận', 'Email *tin đã đăng* cho admin công ty — **chỉ lần đăng đầu**. Slot lấy từ công ty tài trợ (*Shared quota*) thì nhà tài trợ nhận email báo đã tiêu'],
          ['**Post** với *Publish at* tương lai', 'Trừ **ngay lúc hẹn**', 'Chưa có mặt tới giờ', 'Chưa nhận', 'Email *tin đã đăng* gửi lúc tin tự mở (§9)'],
          ['**Exposure Off**', 'Không', 'Rời **mọi** danh sách, tìm kiếm, dải hiển thị', '**Thôi nhận đơn** — cổng nộp đơn đòi Exposure On, không chỉ danh sách. Đơn đã nhận giữ nguyên', 'Audit `job.toggle_exposure`'],
          ['**Close**', 'Không hoàn', 'Gỡ ngay', 'Thôi nhận đơn mới; **đơn cũ giữ nguyên** trên *Applications* và trên bảng của nhà tuyển dụng, họ xử lý tiếp bình thường', 'Kết thúc vị trí trả phí + add-on (nhả chỗ cho tin khác của tier), dừng auto-refresh. Audit `job.update`'],
          ['**Reopen** (Admin)', 'Không — **Post lại** mới trừ 1 slot mới', 'Không (tin là Draft)', '—', 'Không email (lần đăng đầu đã báo rồi)'],
          ['**Set expiry date**', 'Không', 'Hiện tới hết ngày chọn rồi tự đóng', '—', 'Phần đẩy hạng của tier **giữ hạn cũ**; nhắc T-3 chạy theo ngày mới. Chỉ tin *Open*, chỉ ngày tương lai — ngày quá khứ bị từ chối'],
          ['**Add add-on**', 'Trừ **1 đơn vị** mỗi add-on từ hoá đơn đã chọn (add-on miễn phí: không trừ)', 'Badge / vị trí chạy ngay, tới tối đa ngày tin hết hạn', '—', 'Không hoàn tác'],
        ],
      },
      {
        kind: 'table',
        heading: 'Trang công ty làm cùng việc khác Admin ở đâu',
        note: 'Cùng một tin, cùng một vòng đời — nhưng nhà tuyển dụng tự đăng trên `svn-web` (`/hiring/jobs`) đi đường ngắn hơn ở vài chỗ. Khách gọi lên kể *“tôi bấm Reopen là tin lên luôn”* là **đúng**, không phải bug.',
        cols: ['Việc', 'Admin console', 'Company site'],
        rows: [
          ['**Chọn nguồn quota**', 'Chọn **hoá đơn** rồi product trên hoá đơn đó; không hoá đơn = bậc Free', 'Không có ô hoá đơn: chọn trong các product công ty đang giữ còn quota. **Không bao giờ thấy bậc Free**'],
          ['**Đăng**', 'Ngay, hoặc hẹn giờ (*Schedule*)', '**Chỉ đăng ngay** — nút đăng của công ty không nhận giờ hẹn'],
          ['**Mở lại tin Closed**', '*Reopen* → **Draft**; *Post* lại mới lên và trừ slot', '*Reopen* → **Open ngay**, trừ **1 slot** liền; khung hiển thị mới tính từ lúc mở lại, **ngày đăng gốc giữ nguyên**. Add-on chọn lúc đăng đầu không bị trừ lại'],
          ['**Thêm add-on cho tin đang chạy**', '*Add add-on*', 'Không có'],
          ['**Dời ngày hết hạn**', '*Set expiry date* (một tin hoặc nhiều tin)', 'Không có'],
          ['**Đổi công ty của tin**', 'Được khi tin còn Draft và **chưa có đơn nào**', 'Không (công ty cố định là người đang đăng nhập)'],
          ['**Nhân bản tin**', 'Không có', 'Không có'],
        ],
      },
      {
        kind: 'example',
        heading: 'Ví dụ — một tin Basic Plus 30 ngày, từ lúc đăng tới lúc mở lại',
        scenario:
          'Công ty ABC (Active, có MST) có hoá đơn đã phát hành với **2 slot Basic Plus · 30 days**. HQ đăng tin *Kế toán tổng hợp* lúc 10:00 ngày 01/10, Exposure On.',
        cols: ['Thời điểm', 'Chuyện gì xảy ra', 'Quota Basic Plus còn', 'Tin trên site'],
        rows: [
          ['01/10 10:00 — **Post**', 'Status *Open*; *End date* = 31/10 10:00. Admin công ty nhận email *tin đã đăng*', '1 / 2', 'Hiện, nhận đơn'],
          ['28/10 09:15', 'Sweep nhắc hạn: admin công ty nhận email *còn 3 ngày*', '1 / 2', 'Hiện'],
          ['31/10 10:00', 'Hết hạn hiển thị: tin **biến khỏi site và thôi nhận đơn ngay**', '1 / 2', 'Không còn'],
          ['31/10, sweep kế tiếp (≤ 1 giờ)', 'Sweep đóng tin: status *Closed*, vị trí trả phí kết thúc, audit `job.auto_close`. 12 đơn đã nhận vẫn trên *Applications*', '1 / 2', 'Trang chi tiết còn, ghi đã hết hạn'],
          ['02/11 — Admin **Reopen**', 'Tin về *Draft*. Chưa trừ gì', '1 / 2', 'Không có'],
          ['02/11 — **Post** lại', '*Open* lại, *End date* mới = 02/12. **Không có email** (đã báo lần đầu)', '**0 / 2**', 'Hiện lại, 12 đơn cũ vẫn nguyên'],
        ],
        note: 'Nếu chính nhà tuyển dụng bấm *Reopen* trên trang công ty thì hai dòng 02/11 gộp làm một: tin lên *Open* ngay và trừ slot liền.',
      },
    ],
  },


  /* ── Applications (admin) ─────────────────────────────────────────────────── */
  applicants: {
    logic: [
      '**Một dòng là một ĐƠN ỨNG TUYỂN, không phải một người.** Ứng viên nộp ba tin là ba dòng. Màn **Recruitment › Applications** gom đơn của **mọi công ty** để theo dõi đơn đang ở đâu, vì sao còn *Not Sent*, và thao tác trên từng đơn: **Approve / Reject** (đơn chờ duyệt), **Recall** (đơn đã gửi), **Withdraw** (ứng viên xin rút). (Tên cũ *Applicants*; đường dẫn cũ `/recruitment/applicants` vẫn chuyển hướng và giữ nguyên bộ lọc.)',
      '**Duyệt CV, không duyệt từng đơn.** Approve / Reject / Recall áp cho **mọi đơn dùng cùng phiên bản CV**, ở mọi công ty. Phiên bản khác của cùng CV không bị ảnh hưởng. **Withdraw** thì ngược lại: **chỉ đơn đang thao tác**.',
      '**CV tự đạt được gửi đi ngay, không vào hàng đợi.** **Saramin CV** (tạo trong form) luôn tự đạt nếu đủ mục bắt buộc. Đơn gắn CV đang **chờ quét** (*Waiting for scan*) hoặc **chờ duyệt** bị giữ ở **Not Sent** cho tới khi CV đạt hoặc có người duyệt. **Không có nút gửi tay.**',
      '**Mọi quyết định không hoàn tác được.**',
      '**Admin chỉ có giao diện tiếng Anh, xem đầy đủ thông tin (không che).** Mỗi lần mở CV đều được ghi log.',
    ],
    how: [
      '**Hàng đợi chờ duyệt:** tab **Not sent** + lọc *CV status = Waiting for scan, Can’t read, Not enough information* → ⋮ → **Approve CV…** hoặc **Reject CV…** (§4, §5).',
      '**Thu hồi một đơn đã gửi (Admin / CS):** dòng *Qualified · Sent* → ⋮ → **Recall** → lý do, lời nhắn, ghi chú nội bộ → **Recall CV** (§6).',
      '**Ứng viên xin rút đơn (Admin / CS):** ⋮ → **Withdraw application** → ghi chú nội bộ ghi **kênh và thời điểm** ứng viên yêu cầu → xác nhận (§7).',
      '**Xem CV bị từ chối:** lọc *CV status = Rejected*. Không có tab *Rejected*.',
      '**Mở đơn:** ⋮ → **View detail** (§3.4). Bấm tên ứng viên mở trang **Jobseeker users** của họ.',
    ],
    watch: [
      '**Reject / Recall áp cho mọi đơn cùng phiên bản CV**, ở mọi công ty — đọc kỹ **khối ảnh hưởng** trong hộp thoại trước khi bấm.',
      '**Recall khác Withdraw:** Recall là CV không hợp lệ (NTD thấy *“Hồ sơ đã bị thu hồi”*, ứng viên **không** nộp lại được); Withdraw là ứng viên muốn rút (đơn **biến mất** phía NTD, ứng viên **ứng tuyển lại được**).',
      '**Chọn lý do trước, rồi mới sửa lời nhắn** — đổi lý do sẽ điền lại lời nhắn.',
      '**“Rejected” là CV Status, không phải Application Status.** Cột *Application status* chỉ in *Not sent · Sent · Recall · Withdrawn*.',
      '**Operator / Admin mở hay tải CV ở đây KHÔNG bật flag** *Viewed* / *Downloaded* — hai cột này chỉ phản ánh hành động của NTD.',
      'Hai người cùng xử lý 1 CV: thao tác đầu tiên được lưu, người sau nhận *“CV đã được xử lý”*.',
    ],
    blocks: [
      {
        kind: 'table',
        heading: 'Thông tin tài liệu',
        cols: ['Mục', 'Giá trị'],
        rows: [
          ['**Site**', 'Admin (chỉ tiếng Anh)'],
          ['**Màn hình**', 'Trang riêng trong menu **Recruitment › Applications** · trang con **chi tiết đơn** (*View detail*)'],
          ['**Đường dẫn**', '`/recruitment/applications` · chi tiết `/recruitment/applications/:id`'],
          ['**Ai dùng**', 'Admin, Operator, CS. **Recall** và **Withdraw** chỉ Admin / CS'],
          ['**Liên quan**', '**CV & application statuses** (tra cứu mọi trạng thái) · **All Jobseeker CVs** (cùng hộp thoại Approve / Reject) · **Talent pool** · **Candidate management** (phía NTD) · **CV & Talent Pool guide** §4'],
          ['**Tài liệu gốc**', '*User Guide – Admin: Applications* — `docs/user-guide-admin-applications.md` (ảnh ở `docs/images/applications/`)'],
        ],
      },

      /* ── §1 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§1 · Tổng quan' },
      { kind: 'diagram', id: 'admin-applications' },

      /* ── §2 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§2 · Trạng thái CV và đơn ứng tuyển', path: '/recruitment/applications' },
      {
        kind: 'shot',
        src: '/shots/applications/app-02-cot-trang-thai.png',
        where: 'Admin',
        caption: 'Các cột *CV status · From old system · Application status · Stage · Employer · Viewed · Downloaded · Applied*.',
      },
      {
        kind: 'table',
        heading: '2.1 CV Status',
        note: 'Mỗi đơn có 2 trạng thái: **CV Status** (phiên bản CV nộp kèm có dùng được không) và **Application Status** (đơn đã tới NTD chưa). Chi tiết từng trạng thái, vì sao CV ở trạng thái đó và mỗi bên thấy gì: **CV & application statuses**.',
        cols: ['CV Status', 'Nghĩa là', 'Thao tác được'],
        rows: [
          ['**Waiting for scan** 🆕', 'CV chưa được quét lần nào (CV mới tải lên đang quét, hoặc CV từ hệ thống cũ chưa có dữ liệu parse)', 'Approve · Reject · Withdraw application'],
          ['**Qualified**', 'CV đạt (đủ mục bắt buộc, hoặc đã được Approve)', 'Recall CV · Withdraw application'],
          ['**Can’t read**', 'File hỏng, có mật khẩu, hoặc bản scan không có chữ', 'Approve · Reject · Withdraw application'],
          ['**Not Enough Information**', 'Đọc được nhưng thiếu mục bắt buộc: có kinh nghiệm cần **Học vấn + Kinh nghiệm**; mới đi làm cần **Học vấn**', 'Approve · Reject · Withdraw application'],
          ['**Rejected**', 'Bị Reject hoặc Recall', 'Chỉ xem'],
        ],
      },
      {
        kind: 'table',
        heading: '2.2 Application Status',
        cols: ['Application Status', 'Nghĩa là', 'NTD thấy'],
        rows: [
          ['**Not Sent**', 'Đang chờ quét / chờ duyệt, hoặc CV đã bị từ chối', 'Không thấy'],
          ['**Sent**', 'Đã gửi tới NTD', 'Thẻ ở cột Application Received trở đi'],
          ['**Recall**', 'Đã gửi rồi bị Saramin thu hồi', 'Dòng xám *“Hồ sơ đã bị thu hồi”*, không bấm, không kéo'],
          ['**Withdrawn**', 'Ứng viên rút đơn qua CS', 'Đơn **biến mất** khỏi danh sách'],
        ],
      },
      {
        kind: 'p',
        text: '**Stage · Employer** là vị trí thẻ trên kanban của NTD (*Application Received · In Process · Passed · Not This Time*) — **NTD** kéo thẻ, Admin chỉ đọc. Đơn chưa gửi hiện “—”. **Viewed** / **Downloaded**: thời điểm NTD mở / tải CV lần đầu; chưa thì “—”.',
      },
      {
        kind: 'table',
        heading: '2.3 Tổ hợp và ứng viên thấy gì',
        note: 'Không có tổ hợp nào khác — gặp *Qualified · Not Sent*, *Rejected · Sent*, *Qualified · Recall* là **dữ liệu sai**, báo lỗi.',
        cols: ['CV Status · Application Status', 'Nghĩa là', 'Ứng viên thấy'],
        rows: [
          ['Qualified · Sent', 'Đã đạt, đã gửi', 'Application Received trở đi'],
          ['Waiting for scan · Not Sent', 'Đang chờ quét', 'In Review'],
          ['Can’t read / Not Enough Information · Not Sent', 'Chờ duyệt', 'In Review'],
          ['Rejected · Not Sent', 'Bị từ chối trước khi gửi', 'Invalid Application'],
          ['Rejected · Recall', 'Đã gửi rồi bị thu hồi', 'Application Withdrawn'],
          ['(giữ nguyên) · Withdrawn', 'Ứng viên rút đơn', 'Application Withdrawn; **ứng tuyển lại được** nếu tin còn hiệu lực'],
        ],
      },
      {
        kind: 'table',
        heading: '2.4 Menu ⋮ theo trạng thái',
        cols: ['Trạng thái', 'Thao tác'],
        rows: [
          ['Waiting for scan / Can’t read / Not Enough Information · Not Sent', 'View detail · **Approve CV…** · **Reject CV…** · **Withdraw application**'],
          ['Qualified · Sent', 'View detail · **Recall** · **Withdraw application**'],
          ['Rejected · … / … · Withdrawn', 'Chỉ View detail'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-04-menu-cho-duyet.png',
        where: 'Admin',
        caption: 'Menu ⋮ của đơn **đang chờ duyệt** (*Not enough information · Not sent*): View detail, Approve CV…, Reject CV…, Withdraw application.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-03-menu-da-gui.png',
        where: 'Admin',
        caption: 'Menu ⋮ của đơn **đã gửi** (*Qualified · Sent*): View detail, Recall, Withdraw application.',
      },

      /* ── §3 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§3 · Màn Applications' },
      {
        kind: 'shot',
        src: '/shots/admin-apps/app-1-danh-sach.jpg',
        where: 'Admin',
        caption: 'Màn **Applications** (production, 25/12/2026): 6 thẻ tổng quan, tab, ô kỳ **Applied**, bộ lọc và danh sách đơn.',
      },
      {
        kind: 'table',
        heading: '3.1 Thẻ tổng quan',
        note: 'Các thẻ tính theo kỳ ở ô **Applied** (ngày nộp đơn), cùng bộ lọc với bảng, trừ tab. Nút **Overview** ẩn / hiện các thẻ.',
        cols: ['Thẻ', 'Ý nghĩa'],
        rows: [
          ['**Total applications**', 'Tổng số đơn nộp trong kỳ.'],
          ['**Unique candidates**', 'Số ứng viên khác nhau đã nộp trong kỳ. Một người nộp 5 job đếm 1.'],
          ['**Overdue (24h+)**', 'Đơn có CV **chưa duyệt xong** (chưa Qualified / Rejected) quá 24 giờ — việc trễ của Operator.'],
          ['**New**', 'Đơn mới trong kỳ.'],
          ['**Waiting on employer (7+ days)**', 'Đơn đã gửi, NTD **quá 7 ngày** chưa xử lý — danh sách gọi của CS / Sales.'],
          ['**Avg time to rule**', 'Thời gian trung bình từ lúc nộp đến lúc đơn có kết quả kiểm tra (gửi hoặc không gửi). **Không tính đơn được gửi ngay lúc nộp** — nếu tính, các đơn CV đạt sẵn sẽ kéo con số về gần 0 và che mất thời gian chờ duyệt thật.'],
        ],
      },
      {
        kind: 'table',
        heading: '3.2 Tab, tìm kiếm, lọc',
        note: 'Xem hàng đợi chờ duyệt: tab **Not sent** + *CV status = Waiting for scan, Can’t read, Not enough information*.',
        cols: ['Phần', 'Chi tiết'],
        rows: [
          ['**Tab**', '**All · Not sent · Sent · Recall · Withdrawn** (theo Application Status)'],
          ['**Search all columns**', 'Tìm trên mọi cột (tên ứng viên, tên CV, job, công ty…). Khớp **đầu từ**; gõ nhiều từ thì **mọi từ** phải khớp'],
          ['**Filter**', 'Lọc theo **Company**, **Job**, **Location**, **CV status** (chọn nhiều giá trị), **CV type** (*Saramin CV / Upload / Profile*), NTD **đã tải / đã xem**, **From old system** (*All / Yes / No*), **Job IT / Job Non-IT**. **Clear all** bỏ hết bộ lọc. Xem CV bị từ chối: *CV status = Rejected*'],
          ['**Applied**', 'Chọn kỳ theo ngày nộp đơn — áp cho cả thẻ và danh sách'],
          ['**Sort**', 'Mặc định **Newest applied**'],
          ['**Export**', 'Xuất Excel danh sách **đang lọc**, hoặc xuất CV (cần quyền `job:export`; tải về ở *Export history*)'],
          ['Nút cột (góc phải)', 'Ẩn / hiện cột'],
          ['Phân trang', '**Rows per page** (mặc định 20), chuyển trang'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/admin-apps/app-4-bo-loc.jpg',
        where: 'Admin',
        caption: 'Bảng **Filter**: Company, Job, Location, CV status, CV type, Employer downloaded / viewed, From old system, Job IT / Job Non-IT.',
      },
      {
        kind: 'table',
        heading: '3.3 Các cột',
        cols: ['Cột', 'Ý nghĩa'],
        rows: [
          ['**Candidate**', 'Tên ứng viên, bấm để mở trang **Jobseeker user**'],
          ['**CV**', 'Tên CV, nguồn (**Saramin CV** / file tải lên), phiên bản **v.x/y** của bản đã nộp. Phiên bản **màu cam** khi đơn đang dùng bản cũ hơn bản hiện tại của CV (vd `v.3/4`)'],
          ['**Basic information**', 'Giới tính · ngày sinh · quốc tịch · số năm kinh nghiệm'],
          ['**Work preference**', 'Nghề mong muốn · nơi làm việc · mức lương'],
          ['**Contact**', 'Email, số điện thoại'],
          ['**Applied to**', 'Tên job, bấm để mở job'],
          ['**Company**', 'Công ty đăng job'],
          ['**CV status**', 'Waiting for scan / Qualified / Not enough information / Can’t read / Rejected'],
          ['**From old system**', 'Yes / No. CV từ hệ thống cũ chưa có dữ liệu parse ở *Waiting for scan*, được quét khi ứng viên ứng tuyển hoặc tải file mới'],
          ['**Job IT / Job Non-IT**', 'Nhãn IT của **job** (không phải của CV) — theo nhóm *IT Development & Data* trong **Master data §3**'],
          ['**Application status**', 'Not sent / Sent / Recall / Withdrawn'],
          ['**Stage · Employer**', 'Vị trí thẻ trên kanban của NTD (Application Received, Passed…). Chưa gửi: “—”'],
          ['**Viewed**', 'NTD đã mở xem CV chưa (thời điểm); chưa: “—”'],
          ['**Downloaded**', 'NTD đã tải CV chưa (thời điểm); chưa: “—”'],
          ['**Applied**', 'Thời gian nộp (vd *“4h ago”*)'],
          ['**Actions**', 'Menu ⋮ (§2.4)'],
        ],
      },
      { kind: 'h', text: '3.4 Trang chi tiết đơn (View detail)', path: '/recruitment/applications/:id' },
      {
        kind: 'p',
        text: 'Mở bằng **View detail** trong menu ⋮. Đường dẫn: *Recruitment › Applications › {tên CV}* — **trang con** của Applications. Đơn không tồn tại và đơn ngoài phạm vi của bạn trả **cùng một lỗi**, để không dò được đơn của công ty khác.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-05-chi-tiet-cho-duyet.png',
        where: 'Admin',
        caption: 'Chi tiết đơn **đang chờ duyệt** (*Not enough information · Not sent*): nút **Approve CV…**, **Reject CV…**, **Withdraw application**.',
      },
      {
        kind: 'table',
        cols: ['Khu vực', 'Nội dung'],
        rows: [
          ['Đầu trang', 'Tên job / tên CV + phiên bản (vd `v.1/1`), tên ứng viên'],
          ['Thông tin ứng viên', 'Tên, nhãn *Experienced* (nếu có), chức danh, giới tính · năm sinh · quốc tịch'],
          ['5 ô tóm tắt', '*Work experience* (kèm tổng kinh nghiệm) · *Education* · *Desired job role* · *Desired salary* · *Preferred location*'],
          ['**CV sent with this application**', 'Bản CV **đã nộp kèm đơn** (tên + phiên bản), xem trực tiếp, nút **Download**'],
          ['**Parsed data**', 'Những gì hệ thống đọc được từ file (kèm **tên file và thời điểm đọc**): About, Education, Work experience… Dùng để **đối chiếu với file trước khi duyệt**'],
          ['**Working preference set by the user**', 'Nghề, lĩnh vực, nơi làm việc, hình thức làm việc mong muốn'],
          ['**Contact** (bên phải)', 'Số điện thoại, email, tổng kinh nghiệm, *Applications · Saved · Unlock*, *Last active*, *Updated*'],
          ['**Application** (bên phải)', 'Tên CV + phiên bản, CV status, From old system, **Job IT / Job Non-IT**, Application status, Stage · employer, và **nút thao tác theo trạng thái**'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-06-chi-tiet-parsed-data.png',
        where: 'Admin',
        caption: '**Parsed data** (*“What the system extracted from {file} on {thời điểm}. Check it against the document above.”*) và **Working preference set by the user**.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-07-chi-tiet-da-gui.png',
        where: 'Admin',
        caption: 'Chi tiết đơn **đã gửi** (*Qualified · Sent*): nút **Recall**, **Withdraw application**.',
      },
      {
        kind: 'table',
        heading: 'Nút trong khung Application',
        cols: ['Trạng thái đơn', 'Nút'],
        rows: [
          ['Chờ quét / chờ duyệt (Waiting for scan / Can’t read / Not enough information · Not sent)', '**Approve CV…** · **Reject CV…** · **Withdraw application**'],
          ['Đã gửi (Qualified · Sent)', '**Recall** · **Withdraw application**'],
          ['Rejected / Recall / Withdrawn', 'Không có nút (chỉ xem)'],
        ],
      },
      {
        kind: 'warn',
        text: '**Khi tranh chấp “tôi đã gửi gì”, tin file trong *CV sent with this application*** — đó là đúng bản NTD nhận lúc nộp. Kiểm tra tên file trong dòng *Parsed data* trùng với bản đã nộp trước khi dùng phần đã phân tích để duyệt.',
      },

      /* ── §4 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§4 · Approve CV' },
      { kind: 'p', text: '**Dùng khi:** CV đang chờ duyệt (hoặc **kẹt ở *Waiting for scan***) nhưng thực ra dùng được.' },
      {
        kind: 'shot',
        src: '/shots/applications/cvr-approve-dialog.png',
        where: 'Admin',
        caption: 'Hộp thoại **Send this CV to the employer?** — phiên bản CV đang chờ ở bao nhiêu đơn, sẽ gửi tới bao nhiêu công ty, kèm file hiện tại (`v.1`). Nút **Approve and send**.',
      },
      {
        kind: 'table',
        cols: ['', 'Sau Approve'],
        rows: [
          ['Đơn đang chờ **cùng phiên bản CV**', '**Qualified · Sent**, gửi cùng lúc'],
          ['NTD', 'Thẻ mới ở cột Application Received, email báo đơn mới'],
          ['Ứng viên', 'Application Received'],
          ['Talent Pool', 'CV xuất hiện nếu ứng viên đang bật hiển thị'],
        ],
      },
      {
        kind: 'warn',
        text: '**Đơn chuyển từ hệ thống cũ không tự gửi** cho NTD khi CV được duyệt — để một lần duyệt không gửi lại hàng loạt đơn cũ mà NTD đã xử lý từ trước. Các đơn này ở lại tab **Not sent**.',
      },

      /* ── §5 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§5 · Reject CV' },
      {
        kind: 'p',
        text: '**Dùng khi:** CV chưa đạt và không thể gửi tới NTD. Có ở **All Jobseeker CVs**, **Applications** và **Talent pool**, **cùng một hộp thoại**. Ở Talent pool, Reject được cả CV đã Qualified.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/cvr-reject-dialog-not-enough-info.png',
        where: 'Admin',
        caption: 'Hộp thoại **Reject this CV**, lý do *CV but not enough information* (chọn sẵn).',
      },
      {
        kind: 'list',
        heading: 'Các bước',
        items: [
          '**Chọn lý do trước** (nội bộ, ứng viên không thấy). Lý do điền sẵn lời nhắn.',
          'Sửa **lời nhắn cho ứng viên** (bắt buộc, ≤ 300 ký tự). Ứng viên thấy tag **“Chưa được duyệt”** (mọi lý do dùng chung tag này) và một **nút** dưới lời nhắn — chọn trong 4 lựa chọn, ví dụ *Upload another CV* hoặc *No button* (theo ảnh).',
          'Nhập **ghi chú nội bộ** (bắt buộc, ≤ 500 ký tự).',
          'Kiểm tra **khối ảnh hưởng**: số đơn bị từ chối, số đơn bị thu hồi, số công ty. Bấm **Reject CV**.',
        ],
      },
      {
        kind: 'table',
        heading: 'Lý do và lời nhắn điền sẵn',
        cols: ['Lý do', 'Lời nhắn điền sẵn'],
        rows: [
          ['**Can’t read**', '*“Hệ thống không đọc được nội dung trong file này. Bạn thử tải lên bản PDF xuất trực tiếp từ Word hoặc Google Docs giúp nhé.”*'],
          ['**Not a CV**', '*“File bạn tải lên không phải một CV. Bạn kiểm tra và tải lại đúng file giúp nhé.”*'],
          ['**CV but not enough information** (chọn sẵn)', '*“Hồ sơ chưa đủ thông tin để gửi tới nhà tuyển dụng. CV cần có học vấn, và có thêm kinh nghiệm làm việc nếu bạn đã đi làm. Bạn tải lên bản đầy đủ hơn, hoặc tạo CV trên Saramin giúp nhé.”*'],
          ['**Other**', 'Tự viết (không có lời nhắn soạn sẵn)'],
        ],
      },
      {
        kind: 'warn',
        text: '**Câu chữ lý do *CV but not enough information* trong tài liệu và trên hộp thoại khác nhau.** Hộp thoại: *“…CV cần có ít nhất một kinh nghiệm làm việc — hoặc học vấn nếu bạn chưa đi làm…”*; tài liệu: *“…CV cần có học vấn, và có thêm kinh nghiệm làm việc nếu bạn đã đi làm…”*. Câu của tài liệu khớp quy tắc ở §2.1 (người có kinh nghiệm cần cả hai) — cần sửa câu trên hộp thoại.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/cvr-reject-dialog-cant-read.png',
        where: 'Admin',
        caption: 'Lý do **Can’t read**.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/cvr-reject-dialog-not-a-cv.png',
        where: 'Admin',
        caption: 'Lý do **Not a CV**.',
      },
      {
        kind: 'shot',
        src: '/shots/applications/cvr-reject-dialog-other.png',
        where: 'Admin',
        caption: 'Lý do **Other**: lời nhắn để trống, phải tự viết; nút mặc định *No button*.',
      },
      {
        kind: 'table',
        cols: ['', 'Sau Reject CV'],
        rows: [
          ['Đơn **chưa gửi**, cùng phiên bản CV', '**Rejected · Not Sent**. NTD không bao giờ thấy. Ứng viên: Invalid Application'],
          ['Đơn **đã gửi**, cùng phiên bản CV', '**Tự động Recall** (§6)'],
          ['Đơn đã Withdrawn / phiên bản CV khác', 'Không đổi'],
          ['Talent Pool', 'Ứng viên rời kết quả tìm kiếm. NTD đã lưu / mở khoá thấy dòng *“CV không được duyệt”*. **Không hoàn lượt mở khoá**'],
          ['Ứng viên', 'Nhãn từ chối trên danh sách CV, rê chuột xem lời nhắn. **Không gửi email**'],
        ],
      },

      /* ── §6 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§6 · Recall CV' },
      {
        kind: 'p',
        text: '**Dùng khi:** CV **đã gửi** tới NTD (*Qualified · Sent*) nhưng sau đó phát hiện không hợp lệ. **Chỉ Admin / CS.**',
      },
      {
        kind: 'list',
        heading: 'Các bước',
        items: [
          'Chọn **lý do** (như Reject CV), lời nhắn điền sẵn.',
          'Phần ứng viên thấy: tag **“Application Withdrawn”** + lời nhắn (bắt buộc, ≤ 300 ký tự).',
          '**Ghi chú nội bộ** (bắt buộc, ≤ 500 ký tự).',
          'Kiểm tra khối ảnh hưởng, bấm **Recall CV**. **Có thể recall hàng loạt.**',
        ],
      },
      {
        kind: 'table',
        cols: ['', 'Sau Recall CV'],
        rows: [
          ['Đơn **đã gửi**, cùng phiên bản CV', '**Rejected · Recall**'],
          ['Đơn **chưa gửi**, cùng phiên bản CV', '**Rejected · Not Sent**'],
          ['NTD', 'Dòng xám **“Hồ sơ đã bị thu hồi”**, không bấm, không kéo thẻ, không xem CV. Nhận email **CO 9** (*“Hồ sơ ứng tuyển vị trí … đã được thu hồi”*)'],
          ['Ứng viên', 'Application Withdrawn kèm lời nhắn. **Không nộp lại được** vào job đó'],
          ['Admin', 'Tab **Recall**. Vị trí thẻ và flag Viewed / Downloaded **giữ** để tra cứu'],
        ],
      },

      /* ── §7 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§7 · Withdraw application' },
      {
        kind: 'p',
        text: '**Dùng khi:** ứng viên liên hệ CS xin **rút đơn khỏi một job** (ứng viên không tự rút được). **Chỉ Admin / CS.** Áp dụng cho đơn **đã gửi** (*Qualified · Sent*) hoặc **đang chờ duyệt** (*· Not Sent*).',
      },
      {
        kind: 'p',
        text: '**Các bước:** menu ⋮ → **Withdraw application** → hộp thoại hiện công ty, job → nhập **ghi chú nội bộ** (kênh và thời điểm ứng viên yêu cầu) → xác nhận.',
      },
      {
        kind: 'table',
        cols: ['', 'Sau Withdraw application'],
        rows: [
          ['Đơn đang thao tác', 'Application Status = **Withdrawn**, CV Status **giữ nguyên**'],
          ['Đơn khác (kể cả cùng phiên bản CV)', 'Không đổi'],
          ['NTD (đơn đã gửi)', 'Đơn **biến mất** khỏi danh sách và mọi cột kanban; số đếm giảm. Nhận email **CO 10** (cùng nội dung với CO 9: *“Hồ sơ ứng tuyển vị trí … đã được thu hồi”*)'],
          ['NTD (đơn chưa gửi)', 'Không thấy gì, không gửi email'],
          ['Ứng viên', '*“Application Withdrawn”*. **Ứng tuyển lại được** vào tin đó nếu tin còn hiệu lực (đơn mới, đi qua kiểm duyệt như thường)'],
          ['Admin', 'Tab **Withdrawn**. Đơn đang chờ duyệt rời hàng đợi'],
        ],
      },
      {
        kind: 'table',
        heading: 'Recall CV và Withdraw application, đặt cạnh nhau',
        cols: ['', 'Recall CV', 'Withdraw application'],
        rows: [
          ['Lý do', 'CV không hợp lệ', 'Ứng viên muốn rút'],
          ['CV Status', 'Rejected', 'Giữ nguyên'],
          ['Phạm vi', 'Mọi đơn cùng phiên bản CV', 'Chỉ đơn đang thao tác'],
          ['NTD thấy', 'Dòng *“Hồ sơ đã bị thu hồi”*', 'Đơn biến mất'],
          ['Ứng tuyển lại', 'Không', 'Được'],
        ],
      },

      /* ── §8 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§8 · Tóm tắt: mỗi thao tác, mỗi bên thấy gì' },
      {
        kind: 'table',
        cols: ['Thao tác', 'Áp dụng cho', 'Phạm vi', 'Admin', 'NTD', 'Ứng viên'],
        rows: [
          ['**Approve CV**', 'Đơn chờ duyệt', 'Mọi đơn cùng phiên bản CV đang chờ', 'Qualified · Sent', 'Nhận hồ sơ, email', 'Application Received'],
          ['**Reject CV**', 'Đơn chờ duyệt / CV ở Talent pool', 'Mọi đơn cùng phiên bản CV', 'Rejected · Not Sent (đã gửi: Recall)', 'Không thấy (đã gửi: *“Hồ sơ đã bị thu hồi”*)', 'Invalid Application'],
          ['**Recall CV**', 'Đơn đã gửi', 'Mọi đơn cùng phiên bản CV', 'Rejected · Recall', '*“Hồ sơ đã bị thu hồi”*, CO 9', 'Application Withdrawn'],
          ['**Withdraw application**', 'Đơn đã gửi / chờ duyệt', 'Chỉ đơn đó', '… · Withdrawn', 'Đơn biến mất, CO 10 (nếu đã gửi)', 'Application Withdrawn, ứng tuyển lại được'],
        ],
      },

      /* ── §9 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§9 · Lưu ý khi sử dụng' },
      {
        kind: 'list',
        items: [
          '**Reject / Recall áp dụng cho mọi đơn cùng phiên bản CV**, ở mọi công ty. Đọc kỹ khối ảnh hưởng trước khi bấm.',
          '**Recall và Withdraw khác nhau:** Recall là CV không hợp lệ (NTD thấy *“Hồ sơ đã bị thu hồi”*, ứng viên không nộp lại được); Withdraw là ứng viên muốn rút (đơn biến mất phía NTD, ứng viên ứng tuyển lại được).',
          '**Withdraw:** ghi rõ trong ghi chú nội bộ **kênh và thời điểm** ứng viên yêu cầu.',
          '**Chọn lý do trước, rồi mới sửa lời nhắn.**',
          '**Không gỡ được quyết định.**',
          '**Đơn kẹt ở *Waiting for scan*** (lượt quét lỗi): mở CV và **Approve / Reject tay** — hệ thống không tự quét lại.',
        ],
      },

      /* ── §10 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§10 · Khoá tài khoản, xoá tài khoản' },
      {
        kind: 'table',
        note: 'Khoá tài khoản và xoá tài khoản đều **không rút hồ sơ nào** — hồ sơ ở nguyên cột cũ; hồ sơ đang chờ duyệt thì không được gửi đi (**Jobseeker users §4–§5**). Phase 1 **không có xoá CV**.',
        cols: ['Cách', 'Ai bấm', 'NTD được báo', 'Trên bảng này'],
        rows: [
          ['**Ứng viên tự khoá tài khoản**', 'Ứng viên', 'Có — mỗi đơn đã gửi một thông báo *ngừng sử dụng dữ liệu*', 'Không nhãn riêng'],
          ['**Admin *Deactivate***', 'HQ ở *Jobseeker users*', 'Có, như trên', 'Không nhãn riêng'],
          ['**Xoá tài khoản** (ứng viên tự xoá, hoặc Admin *Delete*) — Phase 1', 'Ứng viên / HQ', 'Có — ngay khi xác nhận xoá: **CO 11** cho các công ty đã nhận đơn, **CO 15** cho các công ty đã mở khoá CV; công ty vừa nhận đơn vừa đã mở khoá thì nhận **cả hai**', 'Tag *Deleted account*; hồ sơ **không bị rút**. Phía NTD CV vẫn mở được nhưng **thông tin cá nhân bị ẩn**; NTD không đổi cột được nữa. Sau 72 giờ dữ liệu cá nhân bị xoá hẳn: tag thay cho tên'],
          ['**Admin *Reactivate* / *Restore***', 'HQ', '—', 'Không có hồ sơ nào cần khôi phục — khoá không rút hồ sơ'],
        ],
      },
      {
        kind: 'warn',
        text: '**Khoá một người dùng KHÔNG từ chối CV của họ.** CV Status giữ nguyên. Muốn CV bị từ chối thì phải **Reject / Recall** — một thao tác riêng, có chủ đích.',
      },

      /* ── §11 ────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§11 · Phía NTD — sau khi đơn được gửi' },
      {
        kind: 'table',
        note: '**Admin không bao giờ kéo thẻ thay NTD.** Chi tiết kanban: **Candidate management §5**.',
        cols: ['Điều', 'Chi tiết'],
        rows: [
          ['**Chỉ đơn Sent lên kanban**', 'Đơn Not Sent **không bao giờ** xuất hiện — kể cả ô đếm, tìm kiếm, filter, Download All'],
          ['**Liên hệ mở sẵn**', 'Nộp đơn chính là sự đồng ý của ứng viên — liên hệ trên bảng ứng viên mở sẵn, không tốn credit'],
          ['**Passed / Not This Time không phải điểm khoá**', 'NTD vẫn kéo thẻ vào và ra hai cột cuối được'],
          ['**Đơn đã Recall**', 'Dòng xám *“Hồ sơ đã bị thu hồi”*, không bấm, không kéo, không xem CV; NTD nhận **CO 9**'],
          ['**Đơn đã Withdrawn**', 'Biến mất khỏi danh sách và mọi cột; NTD nhận **CO 10** (nếu đơn đã gửi)'],
        ],
      },
      {
        kind: 'example',
        heading: 'Ví dụ — một CV, ba đơn: Approve, Withdraw, Recall',
        scenario:
          'Lan tải lên *CV_Lan.pdf* (v.1), file thiếu mục Work Experience dù Lan chọn *Experienced* → **Not Enough Information**. Lan nộp tin của công ty X, Y và Z — cùng phiên bản CV.',
        cols: ['Bước', 'Lan thấy', 'Applications (Admin)', 'NTD thấy'],
        rows: [
          ['1 · Nộp ba tin', '*In Review* ×3', '3 dòng Not Enough Information · **Not Sent**, Stage “—”', 'Không gì cả'],
          ['2 · Operator **Approve** một dòng (hộp thoại: 3 đơn, 3 công ty)', '*Application Received* ×3', 'Cả 3 dòng sang Qualified · **Sent** cùng lúc', 'X, Y, Z: mỗi công ty một thẻ mới + email'],
          ['3 · Lan gọi CS xin rút đơn Y → CS **Withdraw application**', 'Đơn Y: *Application Withdrawn* (ứng tuyển lại được)', 'Chỉ đơn Y: Qualified · **Withdrawn**', 'Y: đơn biến mất, email CO 10. X, Z không đổi'],
          ['4 · CS phát hiện file không hợp lệ → **Recall** đơn Z', 'Đơn X, Z: *Application Withdrawn* kèm lời nhắn', 'X, Z: Rejected · **Recall**; Y vẫn Withdrawn', 'X, Z: *“Hồ sơ đã bị thu hồi”*, email CO 9'],
        ],
        note: 'Bước 4 thu hồi **mọi** đơn cùng phiên bản CV (X và Z) — trừ đơn đã Withdrawn. Đơn nộp bằng một **phiên bản CV khác** không bị đụng tới.',
      },
    ],
  },

  'cv-application-statuses': {
    logic: [
      'Trang **tra cứu**, không phải một màn hình: mọi trạng thái một CV và một đơn ứng tuyển có thể có — nghĩa là gì, vì sao CV ở trạng thái đó, tự chuyển khi nào, Admin làm được gì, NTD và ứng viên thấy gì. Dùng chung cho **Applications**, **CV review**, **Talent pool**.',
      'Mỗi đơn có **2 trạng thái riêng**: **CV Status** (phiên bản CV nộp kèm có dùng được không — *Waiting for scan · Qualified · Can’t read · Not Enough Information · Rejected*) và **Application Status** (đơn đã tới NTD chưa — *Not Sent · Sent · Recall · Withdrawn*).',
      '**CV Status gắn với phiên bản CV**, không gắn với từng đơn: một phiên bản dùng cho nhiều đơn thì mọi đơn có cùng CV Status. **Chỉ CV Qualified mới tới được NTD.**',
      'Admin chỉ có giao diện tiếng Anh, nên tên trạng thái giữ nguyên tiếng Anh.',
    ],
    how: [
      'Đơn còn *Not Sent* mà không biết vì sao: **§7**.',
      'Một tổ hợp CV Status · Application Status thì mỗi bên thấy gì, menu ⋮ có gì: **§6**.',
      'CV từ hệ thống cũ (*From old system = Yes*) ở trạng thái nào: **§4**.',
    ],
    watch: [
      '**Waiting for scan** là trạng thái mới: CV chưa được quét lần nào (CV mới tải lên đang quét, hoặc CV hệ thống cũ chưa parse). Đơn giữ *Not Sent* tới khi quét xong. Quét lỗi thì CV **kẹt** ở Waiting for scan — hệ thống **không tự quét lại**, Admin phải Approve / Reject tay.',
      '**Approve một file Can’t read** vẫn làm CV Qualified, nhưng NTD **không tìm thấy** CV đó khi lọc theo kỹ năng (không có dữ liệu kỹ năng).',
      '**Rejected là trạng thái cuối** — không đổi được. Ứng viên phải tải bản CV mới.',
      '**Không hoàn tín dụng** cho NTD đã mở khoá trên Talent Pool khi CV bị từ chối.',
    ],
    blocks: [
      {
        kind: 'table',
        heading: 'Thông tin tài liệu',
        cols: ['Mục', 'Giá trị'],
        rows: [
          ['**Site**', 'Admin (chỉ tiếng Anh)'],
          ['**Loại tài liệu**', '**Trang tra cứu riêng**, không phải một màn hình. Dùng chung cho Applications, All Jobseeker CVs, Talent pool'],
          ['**Trạng thái hiện ở**', 'Cột **CV status** và **Application status** trên màn Applications; khung **Application** trên trang chi tiết đơn'],
          ['**Ai dùng**', 'Admin, Operator, CS'],
          ['**Liên quan**', '**Applications** · **All Jobseeker CVs** · **Talent pool**'],
          ['**Tài liệu gốc**', '*User Guide – Admin: Trạng thái CV và đơn ứng tuyển* — `docs/user-guide-trang-thai-cv.md` (ảnh ở `docs/images/applications/`)'],
        ],
      },

      /* ── §1 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§1 · Tổng quan', path: '/recruitment/applications' },
      {
        kind: 'table',
        cols: ['Trạng thái', 'Nói về', 'Giá trị'],
        rows: [
          ['**CV Status**', 'Phiên bản CV đã nộp kèm đơn có dùng được không', 'Waiting for scan · Qualified · Can’t read · Not Enough Information · Rejected'],
          ['**Application Status**', 'Đơn đã tới tay NTD chưa', 'Not Sent · Sent · Recall · Withdrawn'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-02-cot-trang-thai.png',
        where: 'Admin',
        caption: 'Các cột *CV status*, *From old system*, *Application status* trên màn Applications.',
      },
      { kind: 'diagram', id: 'cv-status-life' },

      /* ── §2 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§2 · CV Status: bảng tóm tắt' },
      {
        kind: 'table',
        cols: ['CV Status', 'Nghĩa là', 'Thường gặp khi', 'Tự chuyển sang', 'Admin làm được', 'Nằm ở CV review?'],
        rows: [
          ['**Waiting for scan**', 'CV chưa được hệ thống quét lần nào', 'CV mới tải lên đang được quét; CV từ hệ thống cũ chưa có dữ liệu parse', 'Qualified / Not Enough Information / Can’t read khi quét xong', 'Approve CV, Reject CV, Withdraw application', 'Có'],
          ['**Qualified**', 'CV đạt: đủ mục bắt buộc, hoặc đã được Approve', 'Quét xong đủ mục; Saramin CV đủ mục; Admin Approve', '–', 'Recall CV, Withdraw application (Talent pool: Reject CV)', 'Không'],
          ['**Can’t read**', 'Hệ thống không đọc được chữ trong file', 'File scan / ảnh, file hỏng, file có mật khẩu', '–', 'Approve CV, Reject CV, Withdraw application', 'Có'],
          ['**Not Enough Information**', 'Đọc được nhưng thiếu mục bắt buộc', 'Có kinh nghiệm mà thiếu Học vấn hoặc Kinh nghiệm; mới đi làm mà thiếu Học vấn', 'Qualified nếu ứng viên tải bản mới đủ mục (phiên bản mới)', 'Approve CV, Reject CV, Withdraw application', 'Có'],
          ['**Rejected**', 'Saramin đã từ chối hoặc thu hồi CV', 'Admin Reject CV hoặc Recall CV', '–', 'Chỉ xem', 'Tab Rejected'],
        ],
      },
      {
        kind: 'table',
        heading: 'Mục bắt buộc',
        cols: ['Loại ứng viên', 'Mục bắt buộc'],
        rows: [
          ['Mới đi làm (Fresher)', 'Học vấn'],
          ['Có kinh nghiệm', 'Học vấn + Kinh nghiệm làm việc'],
        ],
      },

      /* ── §3 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§3 · Chi tiết từng CV Status' },
      {
        kind: 'table',
        heading: '3.1 Waiting for scan — CV chưa được quét (đọc nội dung file) lần nào',
        cols: ['', 'Chi tiết'],
        rows: [
          ['Vì sao', 'CV mới tải lên, đang trong hàng đợi quét (**khoảng 15 giây mỗi CV**, lâu hơn khi nhiều người tải cùng lúc). Hoặc CV từ hệ thống cũ chưa có dữ liệu parse (§4)'],
          ['Đơn ứng tuyển', 'Giữ ở **Not Sent** cho tới khi quét xong'],
          ['Talent Pool', 'Không hiện với NTD'],
          ['NTD thấy', 'Không thấy đơn'],
          ['Ứng viên thấy', 'Đơn: **In Review**. Thẻ CV: các ô tóm tắt hiện “-”'],
          ['Tự chuyển', 'Quét xong: đủ mục → **Qualified** (đơn được gửi); thiếu mục → **Not Enough Information**; không đọc được → **Can’t read**'],
          ['Quét lỗi', 'CV **giữ** Waiting for scan, vẫn nằm trong All Jobseeker CVs để Admin duyệt tay'],
          ['Admin làm được', 'Approve CV, Reject CV, Withdraw application'],
        ],
      },
      {
        kind: 'table',
        heading: '3.2 Qualified — CV đạt, được gửi tới NTD',
        note: 'CV đã Approve thì **giữ Qualified**, không bị kiểm tra lại khi ứng tuyển hay hiển thị. **Saramin CV** không qua kiểm duyệt: tạo / sửa xong đủ mục là Qualified.',
        cols: ['', 'Chi tiết'],
        rows: [
          ['Vì sao', 'Quét xong đủ mục bắt buộc; Saramin CV (tạo trong form) đủ mục; CV từ hệ thống cũ có dữ liệu parse cũ đủ mục; Admin Approve'],
          ['Đơn ứng tuyển', '**Sent** ngay khi nộp, hoặc ngay khi CV chuyển sang Qualified'],
          ['Talent Pool', 'Hiện với NTD nếu ứng viên đang bật hiển thị CV'],
          ['NTD thấy', 'Thẻ ở cột Application Received trở đi'],
          ['Ứng viên thấy', 'Application Received trở đi'],
          ['Admin làm được', 'Recall CV, Withdraw application (ở Talent pool: Reject CV)'],
        ],
      },
      {
        kind: 'table',
        heading: '3.3 Can’t read — hệ thống không đọc được chữ trong file',
        note: 'Approve một file không đọc được vẫn làm CV Qualified, nhưng NTD **không tìm thấy** CV này khi lọc theo kỹ năng, vì hệ thống không có dữ liệu kỹ năng.',
        cols: ['', 'Chi tiết'],
        rows: [
          ['Vì sao', 'File scan / ảnh chụp không có lớp chữ, file hỏng, file có mật khẩu'],
          ['Đơn ứng tuyển', 'Giữ ở **Not Sent** chờ duyệt'],
          ['Talent Pool', 'Không hiện với NTD'],
          ['Ứng viên thấy', 'Đơn: In Review'],
          ['Admin làm được', '**Approve CV** (nếu mở file thấy dùng được) · **Reject CV** (lý do gợi ý: *Can’t read*) · Withdraw application'],
        ],
      },
      {
        kind: 'table',
        heading: '3.4 Not Enough Information — đọc được file nhưng thiếu mục bắt buộc (§2)',
        note: 'Xem phần **Parsed data** trên trang chi tiết đơn để đối chiếu hệ thống đọc được gì với file gốc trước khi quyết định.',
        cols: ['', 'Chi tiết'],
        rows: [
          ['Vì sao', 'CV thiếu Học vấn, hoặc ứng viên có kinh nghiệm mà CV thiếu Kinh nghiệm làm việc'],
          ['Đơn ứng tuyển', 'Giữ ở **Not Sent** chờ duyệt'],
          ['Talent Pool', 'Không hiện với NTD'],
          ['Ứng viên thấy', 'Đơn: In Review'],
          ['Admin làm được', '**Approve CV** (nếu thực ra đủ thông tin, hệ thống đọc sót) · **Reject CV** (lý do gợi ý: *CV but not enough information*) · Withdraw application'],
        ],
      },
      {
        kind: 'table',
        heading: '3.5 Rejected — Saramin đã từ chối hoặc thu hồi phiên bản CV này (trạng thái cuối)',
        cols: ['Cách vào Rejected', 'Đơn chưa gửi', 'Đơn đã gửi'],
        rows: [
          ['**Reject CV** (CV review, Applications, Talent pool)', 'Rejected · Not Sent', 'Tự động thu hồi: Rejected · Recall'],
          ['**Recall CV** (Applications)', 'Rejected · Not Sent', 'Rejected · Recall'],
        ],
      },
      {
        kind: 'table',
        cols: ['Bên', 'Thấy gì'],
        rows: [
          ['NTD', 'Đơn chưa gửi: không bao giờ thấy. Đơn đã gửi: dòng xám **“Hồ sơ đã bị thu hồi”**, không bấm, không kéo thẻ; nhận email thông báo hồ sơ đã được thu hồi. Đã mở khoá trên Talent Pool: trạng thái *“CV không được duyệt”*'],
          ['Ứng viên', 'Đơn chưa gửi: **Invalid Application**. Đơn đã gửi: **Application Withdrawn** kèm lời nhắn. Thẻ CV có nhãn từ chối, rê chuột xem lời nhắn'],
          ['Admin', 'Chỉ xem. Muốn dùng lại, ứng viên phải tải bản CV mới (phiên bản mới, xét lại từ đầu)'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/applications/ung-vien-cv-not-approved.png',
        where: 'Jobseeker site',
        caption: 'Phía ứng viên: CV bị từ chối hiện **“This CV wasn’t approved”**.',
      },

      /* ── §4 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§4 · CV từ hệ thống cũ' },
      {
        kind: 'table',
        note: 'Cột **From old system = Yes** cho biết CV được chuyển từ hệ thống Saramin cũ.',
        cols: ['Nhóm CV từ hệ thống cũ', 'CV Status'],
        rows: [
          ['Có dữ liệu parse cũ, đủ mục bắt buộc', 'Qualified'],
          ['Có dữ liệu parse cũ, thiếu mục bắt buộc', 'Not Enough Information (chờ Admin duyệt)'],
          ['**Không có dữ liệu parse cũ**', '**Waiting for scan**, không hiện trên Talent Pool cho tới khi được quét'],
        ],
      },
      { kind: 'diagram', id: 'old-cv-scan' },
      {
        kind: 'list',
        heading: 'CV hệ thống cũ chưa parse chỉ được quét 1 lần, khi ứng viên dùng CV đó',
        items: [
          '**Ứng tuyển bằng CV đó:** hệ thống gửi CV đi quét, đơn giữ Not Sent tới khi có kết quả.',
          '**Tải lên file mới:** file mới được quét như mọi CV tải lên mới.',
          'Chỉ sửa tên CV (không đổi file): **không quét**.',
          'Lượt quét lỗi thì lần ứng tuyển sau **không quét lại**; CV ở Waiting for scan trong All Jobseeker CVs, chờ Admin duyệt tay hoặc ứng viên tải file mới.',
          'CV từ hệ thống cũ **đã có** dữ liệu parse cũ thì **không quét lại** khi ứng tuyển; chỉ quét lại khi ứng viên tải file mới.',
        ],
      },

      /* ── §5 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§5 · Application Status' },
      { kind: 'diagram', id: 'admin-applications' },
      {
        kind: 'table',
        note: '**Stage · Employer** là vị trí thẻ trên kanban của NTD (*Application Received · In Process · Passed · Not This Time*). Đơn chưa gửi hiện “—”.',
        cols: ['Application Status', 'Nghĩa là', 'NTD thấy', 'Tab trên Applications'],
        rows: [
          ['**Not Sent**', 'Đơn chưa tới NTD: CV đang chờ quét / chờ duyệt, hoặc CV đã bị từ chối trước khi gửi', 'Không thấy', 'Not sent'],
          ['**Sent**', 'Đã gửi tới NTD', 'Thẻ ở cột Application Received trở đi', 'Sent'],
          ['**Recall**', 'Đã gửi rồi bị Saramin thu hồi', 'Dòng xám *“Hồ sơ đã bị thu hồi”*, không bấm, không kéo', 'Recall'],
          ['**Withdrawn**', 'Ứng viên xin rút đơn qua CS', 'Đơn **biến mất** khỏi danh sách, số đếm giảm', 'Withdrawn'],
        ],
      },
      {
        kind: 'table',
        heading: 'Recall và Withdraw khác nhau',
        cols: ['', 'Recall CV', 'Withdraw application'],
        rows: [
          ['Lý do', 'CV không hợp lệ', 'Ứng viên muốn rút'],
          ['CV Status', 'Rejected', 'Giữ nguyên'],
          ['Phạm vi', 'Mọi đơn cùng phiên bản CV', 'Chỉ đơn đang thao tác'],
          ['NTD thấy', 'Dòng *“Hồ sơ đã bị thu hồi”*', 'Đơn biến mất'],
          ['Email NTD', 'Thông báo hồ sơ đã được thu hồi (CO 9)', 'Cùng nội dung (CO 10), chỉ khi đơn đã gửi'],
          ['Ứng tuyển lại', 'Không', 'Được, nếu tin còn hiệu lực'],
        ],
      },

      /* ── §6 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§6 · Tổ hợp hai trạng thái: mỗi bên thấy gì' },
      {
        kind: 'table',
        cols: ['CV Status · Application Status', 'Nghĩa là', 'NTD thấy', 'Ứng viên thấy', 'Menu ⋮ trên Applications'],
        rows: [
          ['Waiting for scan · Not Sent', 'Đang chờ quét', 'Không thấy', 'In Review', 'View detail · Approve CV · Reject CV · Withdraw application'],
          ['Can’t read · Not Sent', 'Chờ duyệt', 'Không thấy', 'In Review', 'View detail · Approve CV · Reject CV · Withdraw application'],
          ['Not Enough Information · Not Sent', 'Chờ duyệt', 'Không thấy', 'In Review', 'View detail · Approve CV · Reject CV · Withdraw application'],
          ['Qualified · Sent', 'Đã đạt, đã gửi', 'Thẻ từ Application Received trở đi', 'Application Received trở đi', 'View detail · Recall CV · Withdraw application'],
          ['Rejected · Not Sent', 'Bị từ chối trước khi gửi', 'Không thấy', 'Invalid Application', 'Chỉ View detail'],
          ['Rejected · Recall', 'Đã gửi rồi bị thu hồi', 'Dòng xám *“Hồ sơ đã bị thu hồi”*', 'Application Withdrawn', 'Chỉ View detail'],
          ['(giữ nguyên) · Withdrawn', 'Ứng viên rút đơn', 'Đơn biến mất', 'Application Withdrawn; ứng tuyển lại được', 'Chỉ View detail'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-04-menu-cho-duyet.png',
        where: 'Admin',
        caption: 'Menu ⋮ của đơn **đang chờ duyệt** (*Not enough information · Not sent*).',
      },
      {
        kind: 'shot',
        src: '/shots/applications/app-03-menu-da-gui.png',
        where: 'Admin',
        caption: 'Menu ⋮ của đơn **đã gửi** (*Qualified · Sent*).',
      },

      /* ── §7 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§7 · Vì sao đơn còn Not Sent?' },
      {
        kind: 'table',
        note: 'Xem nhanh hàng đợi: màn **Applications** → tab **Not sent** → lọc *CV status = Waiting for scan, Can’t read, Not enough information*. Hoặc dùng màn **CV review**.',
        cols: ['CV Status của đơn', 'Lý do đơn chưa gửi', 'Cần làm'],
        rows: [
          ['Waiting for scan', 'CV đang được quét, hoặc lượt quét bị lỗi', 'Chờ vài giây rồi tải lại trang. Nếu vẫn Waiting for scan: mở CV, **Approve** hoặc **Reject** tay'],
          ['Can’t read', 'Hệ thống không đọc được file', 'Mở file: dùng được thì Approve, không thì Reject (*Can’t read*)'],
          ['Not Enough Information', 'Thiếu mục bắt buộc', 'Xem *Parsed data* và file: đủ thì Approve, thiếu thì Reject'],
          ['Rejected', 'CV đã bị từ chối', 'Không cần làm gì; ứng viên phải tải bản CV mới'],
        ],
      },

      /* ── §8 ─────────────────────────────────────────────────────────────── */
      { kind: 'h', text: '§8 · Quy tắc chung' },
      {
        kind: 'list',
        items: [
          '**Duyệt theo phiên bản CV, không theo đơn.** Approve / Reject / Recall áp cho **mọi đơn dùng cùng phiên bản CV**, ở mọi công ty. Phiên bản khác của cùng CV không bị ảnh hưởng.',
          '**Ứng viên sửa CV sau khi nộp:** đơn cũ giữ phiên bản lúc nộp. Bản mới là phiên bản mới, được xét lại từ đầu.',
          '**Đơn chờ duyệt được gửi ngay** khi CV chuyển sang Qualified (quét xong đủ mục hoặc Approve).',
          '**Mọi quyết định không hoàn tác được.** Rejected là trạng thái cuối.',
          '**Ghi chú nội bộ bắt buộc** với Approve, Reject, Recall, Withdraw.',
          '**Không hoàn tín dụng** cho NTD đã mở khoá trên Talent Pool khi CV bị từ chối.',
        ],
      },
    ],
  },

  /* ── How to apply (jobseeker site) ────────────────────────────────────────── */
  /* The client's Notion "How to apply" (Application management, two steps + two
     screenshots), extended from the build: svn-web d8a43a11 (apply-button.tsx, cv-choice.ts,
     job-recommendations/*, my-applications/*, dictionaries) and svn-be ee1db5ea9
     (WebApplyService, WebApplyController, RateLimitProperties, PublicReadRepositoryAdapter). */
  'how-to-apply': {
    logic: [
      'Ứng viên nộp đơn **từ trang chi tiết của một tin** — không có form nộp đơn riêng. Một lần nộp = **một CV** gửi tới **một tin**.',
      'Nộp xong, site mở ngay hộp **Batch apply**: gợi ý các tin **cùng ngành nghề** với tin vừa nộp, cho chọn **tối đa 5** tin để nộp tiếp **bằng chính CV vừa dùng**. Mỗi tin là **một đơn riêng**, qua đúng các kiểm tra của một lần nộp thường.',
      '**Đơn đóng băng đúng bản CV đã chọn.** File và nội dung CV được chụp lại theo đơn ngay trong lúc nộp; ứng viên sửa CV sau đó không đổi thứ công ty đã nhận.',
      '**Nộp được không có nghĩa là đã tới nhà tuyển dụng.** CV *Qualified* thì đơn đi ngay (*Sent*); file upload *Can’t read* / *Not Enough Information* thì đơn được tạo nhưng **giữ lại** (*Not Sent*) tới khi Operator xử lý — ứng viên thấy **In Review**.',
      'Mọi đơn đã nộp nằm ở **Việc đã ứng tuyển** (*My applications*, `/my-profile/applications`), mỗi đơn hiện **1 trong 9 trạng thái** và kèm đúng bản CV đã gửi.',
    ],
    how: [
      'Mở trang chi tiết của bất kỳ tin nào → bấm **Apply**. Panel bên phải mở ra: **Selected CV** (đổi bằng **Change CV**), **Cover letter**, ô đồng ý về xử lý dữ liệu cá nhân → bấm **Apply job**.',
      'Nộp xong, hộp **Job application complete!** hiện danh sách tin tương tự. Tick tối đa 5 tin → **Batch apply** → đọc bước xác nhận *Before you apply to {n} jobs* → **Confirm**.',
      'Kiểm tra phía Admin: đơn vừa nộp hiện ở **Applications** (lọc theo tin), *Not Sent* hay *Sent* tuỳ CV Status.',
    ],
    watch: [
      '**Chưa đăng nhập, hoặc đang đăng nhập bằng tài khoản nhà tuyển dụng** → bấm Apply chỉ mở lời mời đăng nhập, không mở panel.',
      '**Batch apply gửi cùng một CV và không kèm cover letter**, mỗi tin một đơn riêng. Cây bút cạnh tên CV trong hộp chỉ đổi **tên hiển thị** của CV — **không** đổi CV được gửi đi.',
      '**Hộp Batch apply chỉ hiện khi có gợi ý.** Tin vừa nộp không còn tin Open nào cùng ngành nghề thì nộp xong là xong — không phải lỗi.',
      '**Build 08/10 làm mờ mọi CV *Not enough information*, kể cả file tải lên** — trong khi tài liệu 14/10 cho file upload thiếu trường **nộp được** và giữ ở *Not Sent* (*In Review*, AC3). Ứng viên báo *“CV của tôi không chọn được”* thì xem CV Status ở *All Jobseeker CVs* / *Talent pool*.',
      '**Tin bị ẩn (Exposure Off) cũng không nộp được** — cổng nộp đơn đòi *Open + Exposure On*, y như danh sách công khai. Ứng viên đang mở panel đúng lúc tin bị ẩn sẽ nhận *This job posting is no longer available.*',
    ],
    blocks: [
      {
        kind: 'warn',
        text:
          '**Nguồn và độ mới.** Mang từ trang Notion *How to apply* trong *Application management* (sửa 25/09, ảnh chụp 17/09). Notion chỉ có hai bước — *vào trang tin bấm Apply*, rồi *Batch apply*; phần còn lại viết theo build, kiểm ngày **08/10/2026** với svn-web `d8a43a11` · svn-be `ee1db5ea9`. **Hai ảnh dưới đây là ảnh của Notion** — chữ trên màn hình đã đổi ở vài chỗ, ghi ngay dưới từng ảnh.',
      },

      { kind: 'h', text: '§1 · Nộp đơn từ trang tin', path: '/jobs/:slug' },
      {
        kind: 'shot',
        src: '/shots/apply-01-job-detail-panel.jpg',
        where: 'Jobseeker site',
        caption: 'Trang chi tiết tin → **Apply** → panel bên phải: CV đã chọn, cover letter, ô đồng ý, **Apply job**.',
        note: 'Ảnh Notion 17/09/2026. Từ đó: ô *I agree with Terms of service and Privacy policy* đã thay bằng ô **đồng ý xử lý dữ liệu cá nhân** (SRM-764, 07/10), và tiêu đề *Cover letter* bỏ chữ *(optional)* — có bắt buộc hay không giờ do từng tin quyết.',
      },
      {
        kind: 'table',
        heading: 'Panel Apply — từng phần',
        cols: ['Phần', 'Nghĩa', 'Thử bằng cách'],
        rows: [
          ['**Nút trên trang tin**', '**Apply** → sau khi nộp đổi thành **Applied** (*Đã ứng tuyển*). Tin đã đóng hoặc hết hạn: nút thay bằng nhãn xám **Closed** (*Đã hết hạn*).', 'Nộp một tin → tải lại trang → nút đọc *Applied*. Bấm *Applied* → panel mở lại dạng biên nhận: *You’ve applied for this job* + **Go to My applications**.'],
          ['**Selected CV** · **Change CV**', 'Liệt kê **cả Saramin CV lẫn CV tải lên** trong thư viện CV của ứng viên (CV tải lên có nhãn *Uploaded*), mỗi dòng ghi giờ lưu (*Saved on 2026.09.10 (Thu) 21:01*). **Chỉ CV gửi được mới chọn được** — CV *Not approved* (bị HQ từ chối) hoặc *Not enough info* hiện mờ. Mặc định chọn **CV gửi được đầu tiên** trong danh sách.', 'Tài khoản chưa có CV nào → panel ghi *You don’t have a CV yet! Finish one to apply.* kèm thẻ **Write one yourself**, không có nút nộp.'],
          ['**Cover letter**', 'Tối đa **5.000 ký tự**. Theo cài đặt của **từng tin** (*Candidate expectation → Cover letter requirement*): *bắt buộc* (tiêu đề ghi *(required)*, chưa điền thì không nộp được) · *ẩn hẳn* · hoặc *tuỳ chọn*.', 'Mở một tin cài cover letter bắt buộc → để trống → **Apply job** không chạy.'],
          ['**Ô đồng ý**', '“I confirm that I have carefully read and understood the **provisions** regarding the processing of my personal data” — **bắt buộc**; chưa tick thì **Apply job** bị khoá. Bấm chữ **provisions** (*quy định*) → **tải về file đồng ý xử lý dữ liệu của công ty**; công ty chưa có file thì tải về file mẫu của Saramin đã điền tên và email công ty. Đơn ghi lại **đúng file và phiên bản** ứng viên đã xác nhận. Luật đầy đủ của file: trang **Jobs**, §2.9.', 'Bỏ tick → nút xám. Bấm **provisions** → file tải về, ô **không** tự tick.'],
          ['**Apply job**', 'Nộp. Panel đóng, toast *Your application has been submitted.*, nút trên trang đổi thành *Applied* — rồi hộp Batch apply mở (xem §2).', '—'],
        ],
      },
      {
        kind: 'shot',
        src: '/shots/cv/apply-cv-picker.png',
        where: 'Jobseeker site',
        caption: '**Change CV** mở danh sách mọi CV của ứng viên (*Select the resume you wish to apply for.*), mỗi CV có *Edit* và *Preview*; **Upload CV** ở cuối danh sách.',
        note: 'Ảnh chụp trên dev ngày 15/10/2026.',
      },
      {
        kind: 'list',
        items: [
          '**Change CV** mở danh sách **mọi** CV của ứng viên, kể cả CV không hiển thị cho NTD.',
          'CV **Unfinished** bị làm mờ, không chọn được.',
          '**Upload CV** ở cuối danh sách: chuyển sang trang Upload, tải xong quay lại job.',
          'Mỗi ứng viên **chỉ nộp được 1 lần vào mỗi job**. Bấm Apply ở job đã nộp sẽ hiện *You’ve applied for this job* kèm nút **Go to My applications**. Trạng thái sau khi nộp: **Candidate management**.',
        ],
      },
      {
        kind: 'table',
        heading: 'Server kiểm gì khi nhận một lần nộp — theo đúng thứ tự',
        note: 'Mọi kiểm tra chạy **trong một giao dịch**: hỏng ở bước nào thì không có gì được ghi (không đơn nửa vời, không bộ đếm nhảy). Batch apply chạy đúng chuỗi này cho **từng** tin.',
        cols: ['#', 'Kiểm', 'Không đạt thì'],
        rows: [
          ['1', '**Tin còn nhận đơn**: *Open* · Exposure On · công ty Active **và có MST** · chưa qua hạn hiển thị', '*This job posting is no longer available.* — cùng một câu cho tin không tồn tại, bị ẩn hay đã hết hạn; **kể cả người từng nộp tin đó**'],
          ['2', '**Chưa có đơn đang chạy** vào tin này', '*You have already applied to this job.* Mỗi ứng viên **chỉ nộp 1 lần vào mỗi job** — kể cả khi hồ sơ cũ đã bị Recall (*All Jobseeker CVs §6*, còn chưa chốt)'],
          ['3', '**Đồng ý đúng phiên bản hiện hành** của văn bản xử lý dữ liệu', 'Bị từ chối — phiên bản cũ (mở panel từ trước khi văn bản đổi) không được ghi nhận'],
          ['4', '**CV thuộc đúng ứng viên** và **chưa bị HQ từ chối**', '*That CV can’t be sent yet. Pick another one.* — panel vẫn mở để chọn CV khác'],
          ['5', 'Tạo đơn, **chụp lại** file + nội dung CV theo đơn, ghi nguồn (UTM / referrer lần chạm đầu)', '—'],
          ['6', '**Gửi ngay hay giữ lại**: CV *Qualified* → đơn *Sent*, thẻ ở cột **Application Received** của tin, công ty nhận email. *Can’t read* / *Not Enough Information* → *Not Sent* tới khi Operator Approve hoặc Reject', '—'],
        ],
      },
      {
        kind: 'table',
        heading: 'Khi nộp không được',
        cols: ['Tình huống', 'Ứng viên thấy'],
        rows: [
          ['Đã có đơn **đang chạy** vào tin này', '*You have already applied to this job.* Mỗi job chỉ nộp 1 lần, kể cả sau Recall.'],
          ['Tin vừa đóng / hết hạn / bị ẩn trong lúc đang mở panel', '*This job posting is no longer available.*'],
          ['CV không gửi được', '*That CV can’t be sent yet. Pick another one.* — panel vẫn mở để chọn CV khác.'],
          ['Nộp quá **20 lần / phút** (tính theo tài khoản)', '*Too many requests. Please try again in a moment.* Ngoài giới hạn này **không có trần** số đơn.'],
          ['Nội dung quá dài (vượt giới hạn ô)', '*Your input is too long. Please shorten it.*'],
        ],
      },
      {
        kind: 'warn',
        text:
          '**Nộp được không có nghĩa là đã tới nhà tuyển dụng.** Đơn nộp bằng **file upload Can’t read / Not Enough Information** vẫn được tạo — ứng viên thấy **In Review** — nhưng nằm ở **Not Sent** cho tới khi Operator xử lý: Approve thì đơn tự đi (*Application Received*), Reject thì kết thúc (*Invalid Application*). Đơn đã gửi mà phiên bản CV đó bị Reject / Recall thì bị **thu hồi** (*Application Withdrawn*). Saramin CV không thể chưa đạt — nút Lưu / Nộp bị khoá tới khi đủ trường bắt buộc. Xem **Candidate management**, **CV review** và **Applications**.',
      },

      { kind: 'h', text: '§2 · Batch apply — nộp tiếp các tin tương tự' },
      {
        kind: 'shot',
        src: '/shots/apply-02-batch-apply.jpg',
        where: 'Jobseeker site',
        caption: 'Ngay sau khi nộp: hộp gợi ý tin tương tự — tick tối đa 5 tin, rồi **Batch apply**.',
        note: 'Ảnh Notion 17/09/2026. Build giờ đọc khác: tiêu đề **Job application complete!** (*Ứng tuyển thành công!*) thay cho *Applied — pick more jobs to apply to*, có thêm dải *Try applying to job postings similar to the one you applied for!*, và nhãn CV là **CV to apply**. Ô sắp xếp mặc định là **Matching**, không phải *By company size*.',
      },
      {
        kind: 'table',
        heading: 'Tin nào được gợi ý',
        note: 'Bề mặt `AFTER_APPLY` của bộ gợi ý việc làm (svn-be `docs/architecture/job-recommendation-matching.md`). Các cổng **không bao giờ nới** cho bề mặt này — thà ít gợi ý còn hơn gợi ý sai.',
        cols: ['Cổng', 'Nghĩa'],
        rows: [
          ['**Tin còn mở**', 'Chỉ tin *Open*, chưa qua hạn nộp. Tin đã đóng không bao giờ được gợi ý.'],
          ['**Chưa đụng tới**', 'Bỏ các tin ứng viên **đã nộp** hoặc **đã ẩn** khỏi gợi ý.'],
          ['**Cùng ngành nghề**', 'Bỏ chính tin vừa nộp; tin gợi ý phải **chung ít nhất một ngành nghề (category)** với nó.'],
          ['**Thứ tự**', 'Lấy tối đa **30** tin, xếp theo **điểm phù hợp** với ứng viên.'],
        ],
      },
      {
        kind: 'table',
        heading: 'Trong hộp Batch apply',
        cols: ['Phần', 'Nghĩa'],
        rows: [
          ['**Sort by**', '**Matching** (mặc định — giữ thứ tự gợi ý) · **By company size** (công ty đông người trước) · **By closing date** (sắp hết hạn trước) · **By registration date** (mới đăng trước).'],
          ['**Ô tick mỗi dòng**', 'Chọn tối đa **5** tin. Đủ 5 thì các ô còn lại khoá, hộp ghi *You can pick at most 5 jobs at a time.* Bấm Batch apply khi chưa chọn gì: *Pick at least one job to apply to.*'],
          ['**Dòng xác nhận dưới job đã tick**', 'Tick job nào thì câu xác nhận “Tôi xác nhận đã đọc kỹ, hiểu rõ các **quy định**…” của **job đó** hiện ngay dưới nó, link **quy định** tải file đồng ý riêng của job đó. Không tick thì không hiện. Bấm **Confirm** là xác nhận cho mọi job đã tick.'],
          ['**Apply** trên một dòng', 'Nộp **riêng tin đó ngay**, không qua bước xác nhận.'],
          ['**Ngôi sao** · **Save all jobs**', 'Lưu một tin / lưu **mọi tin chưa lưu** trong danh sách — lưu, không nộp.'],
          ['**CV to apply** + cây bút', 'CV vừa dùng cho đơn trước — **cố định**, không đổi được ở đây. Cây bút chỉ đổi **tên hiển thị** của CV.'],
          ['**Batch apply**', 'Mở bước xác nhận *Before you apply to {n} jobs* — *Your CV will be sent to {n} employers*, kèm lưu ý: nhà tuyển dụng giữ CV **90 ngày sau khi tin đóng** và **không thu hồi được** khi họ đã mở. **Confirm** → gửi từng đơn một (*Sending {i} of {n} — please keep this window open.*).'],
          ['**Kết quả**', '*Applied to {n} jobs.* — hoặc *Applied to {ok} jobs; {failed} could not be sent.* kèm lý do từng tin. Tin đã nộp rơi khỏi danh sách.'],
        ],
      },
      {
        kind: 'p',
        text:
          '**Trong log hành vi**, đơn từ hộp này được ghi đường nộp `BATCH`, đơn từ trang tin ghi `NORMAL` — đó là cách *Analytics* tách tỉ lệ chuyển đổi của Batch apply. Giới hạn 20 lần / phút tính **chung** cho cả hai đường.',
      },

      { kind: 'h', text: '§3 · Sau khi nộp — Việc đã ứng tuyển (My applications)', path: '/my-profile/applications' },
      {
        kind: 'table',
        heading: '9 trạng thái ứng viên thấy',
        note: 'Nhãn có màu, theo ngôn ngữ trang (EN / VI), thay cho chữ *Applied* cố định trước đây; hover hoặc bấm vào nhãn hiện mô tả ngắn. Giá trị do hệ thống tính — cách tính đầy đủ ở **Candidate management §6**.',
        cols: ['#', 'Trạng thái (EN)', 'Nhãn (VI)', 'Ý nghĩa'],
        rows: [
          ['1', '**Application Received**', 'NTD nhận CV', 'CV đạt, đã gửi sang NTD, NTD chưa mở hay tải'],
          ['2', '**In Review**', 'CV đang xử lý', 'CV đang chờ Operator xem tay, chưa gửi sang NTD'],
          ['3', '**Invalid Application**', 'CV không hợp lệ', 'CV chưa gửi bị từ chối. Kết thúc'],
          ['4', '**Application Withdrawn**', 'CV thu hồi', 'CV đã gửi rồi bị thu hồi. Kết thúc, ứng viên phải nộp hồ sơ mới'],
          ['5', '**Application Viewed**', 'NTD xem CV', 'NTD đã mở xem khi thẻ còn ở cột Application Received'],
          ['6', '**Application Saved**', 'NTD lưu CV', 'NTD đã tải CV khi thẻ còn ở cột Application Received'],
          ['7', '**In Process**', 'Đang xử lý', 'Thẻ ở một cột giữa'],
          ['8', '**Passed**', 'Đạt tuyển chọn / Mời nhận việc', 'Thẻ ở cột Passed'],
          ['9', '**Not This Time**', 'Không đạt', 'Thẻ ở cột Not This Time'],
        ],
      },
      {
        kind: 'list',
        items: [
          'Ứng viên **không thấy**: CV Status, Application Status, tên cột do NTD đặt, thời điểm NTD xem / tải, lý do Reject / Recall, ghi chú nội bộ.',
          '**Không có** nút sửa, thu hồi hay xóa hồ sơ ở bất kỳ trạng thái nào. Nút **View application** giữ ở mọi trạng thái và mở đúng bản CV đã gửi.',
          'Trạng thái cập nhật **không cần tải lại trang** khi có thay đổi.',
          '**3 thẻ tổng hợp** (đếm theo bộ lọc thời gian đang chọn): *Job applied* — mọi hồ sơ · *Selection in progress* — hồ sơ In Process · *Selected* — hồ sơ Passed.',
          '**Bộ lọc:** *Thời gian* (giữ như hiện tại) · *Tất cả trạng thái* (9 trạng thái, thứ tự 1 → 9) · *Trạng thái tin đăng* (job còn mở / đã đóng — không liên quan tới trạng thái hồ sơ) · *Tìm kiếm* (giữ như hiện tại).',
        ],
      },
      {
        kind: 'table',
        heading: 'Chuyện xảy ra ở phía sau — ứng viên thấy gì',
        note: 'Ứng viên **không bao giờ** nhận email lẻ cho mỗi lần đổi trạng thái — chỉ thấy ngay trên màn hình, cộng **1 email tổng hợp cuối tuần** gom theo nhóm trạng thái.',
        cols: ['Ở phía sau', 'Việc đã ứng tuyển đọc'],
        rows: [
          ['Nộp bằng CV *Qualified* (Saramin CV, hoặc file đọc được và đủ trường)', '*Application Received*'],
          ['Nộp bằng file *Can’t read* / *Not Enough Information*', '*In Review*'],
          ['Operator **Approve** (từ hồ sơ này hay hồ sơ khác cùng phiên bản CV)', '*Application Received*'],
          ['Operator **Reject**, hồ sơ chưa gửi', '*Invalid Application*'],
          ['NTD mở CV / tải CV khi thẻ ở cột Application Received', '*Application Viewed* / *Application Saved*'],
          ['NTD kéo thẻ sang cột giữa / Passed / Not This Time', '*In Process* / *Passed* / *Not This Time*'],
          ['Admin / CS **Recall** — hoặc cùng phiên bản CV bị Reject ở hồ sơ khác — khi hồ sơ đã gửi', '*Application Withdrawn*'],
          ['Phiên bản CV **khác** bị Reject / Recall', 'Không đổi'],
        ],
      },
      {
        kind: 'open',
        text:
          '**Nộp lại cùng một tin.** Đã chốt (**CV & Talent Pool guide** 17/11): chỉ đơn **Withdrawn** được ứng tuyển lại (đơn hoàn toàn mới, qua kiểm duyệt như thường); đơn **Recall / Reject** thì không. Hộp Recall vẫn ghi *“the candidate must apply again”* — câu chữ cần sửa cho khớp (**All Jobseeker CVs §6**). Cũng chưa chốt: hồ sơ bị rút do khoá tài khoản hiện trạng thái gì.',
      },
      {
        kind: 'open',
        text:
          '**Thư xin việc chưa được lưu lên đơn.** Panel gửi nội dung ô *Cover letter* lên server, nhưng `WebApplyService` chỉ dùng nó khi ứng viên **chưa có CV đại diện nào** (để dựng một hồ sơ tạm) — đơn ứng tuyển không có trường nào giữ thư xin việc, và cột *có thư xin việc* trong file xuất của công ty đọc nội dung hồ sơ, không đọc thư. Với ứng viên đã có CV (gần như mọi người), thư gõ ở panel **không tới nhà tuyển dụng**, kể cả với tin đặt *bắt buộc*. Cần backend thêm trường trên đơn.',
      },
    ],
  },
}

/* ── Module page ──────────────────────────────────────────────────────────────── */

export const JOBS_APPS_MODULE_DOCS: Record<string, ModuleDoc> = {
  /* Status model per the client document 14/10/2026 (Candidate management); screens as BUILT 2026-10-08:
     svn-be ee1db5ea9 · svn-web d8a43a11 · saramin-vn-admin 45954108. */
  'Application management': {
    title: 'Application management — một hồ sơ đi qua ba site',
    lead:
      'Đời một hồ sơ ứng tuyển: **ứng viên** nộp từ trang tin ở site jobseeker → **Admin** kiểm tra CV: CV *Qualified* thì gửi ngay, không thì giữ ở *Not Sent* cho **Operator** Approve / Reject → **nhà tuyển dụng (NTD)** kéo thẻ trên Kanban của tin tới *Passed* hoặc *Not This Time*. Ứng viên thấy 1 trong 9 trạng thái, tính từ cùng dữ liệu đó. Luồng trạng thái đầy đủ: trang **Candidate management** (tài liệu 14/10/2026).',
    headline: [
      '**Một nguồn dữ liệu, ba góc nhìn.** Mỗi hồ sơ lưu **CV Status** (*Waiting for scan · Qualified · Can’t read · Not Enough Information · Rejected*), **Application Status** (*Not Sent · Sent · Recall · Withdrawn*), **Pipeline Status** (vị trí thẻ) và **2 flag** (Viewed, Downloaded). Admin, NTD và ứng viên chỉ đọc chúng theo cách khác nhau.',
      '**Hồ sơ chỉ tới NTD khi CV Status = Qualified** — ngay lúc nộp, hoặc lúc Operator **Approve**. Approve, Reject và Recall áp cho **mọi hồ sơ dùng cùng phiên bản CV**, ở mọi công ty.',
      '**Ứng viên không tự thu hồi được hồ sơ.** Chỉ Admin / CS **Recall** một hồ sơ đã gửi — không hoàn tác; ứng viên không nộp lại được vào job đó (*All Jobseeker CVs §6*). Ứng viên muốn rút đơn thì liên hệ CS (*Withdraw application*, chốt 16/11): đơn biến mất phía NTD và ứng viên **ứng tuyển lại được** nếu tin còn hiệu lực.',
    ],
    blocks: [
      { kind: 'h', text: '§0 · Ba site, năm màn hình' },
      {
        kind: 'table',
        cols: ['Màn hình', 'Site · đường dẫn', 'Ai dùng', 'Trả lời câu hỏi'],
        rows: [
          ['**How to apply**', 'Jobseeker site · `/jobs/:slug` (+ hộp Batch apply)', 'Ứng viên', 'Tôi nộp tin này bằng CV nào, và nộp thêm tin tương tự thế nào?'],
          ['**Việc đã ứng tuyển** (*My applications*)', 'Jobseeker site · `/my-profile/applications`', 'Ứng viên', 'Hồ sơ của tôi đang ở đâu — 1 trong 9 trạng thái'],
          ['**Applications**', 'Admin · `/recruitment/applications`', 'Operator, Admin / CS', 'Hồ sơ nào đang bị giữ, hồ sơ nào đã tới NTD, NTD đã xem / tải chưa? Approve · Reject · Recall'],
          ['**CV review**', 'Admin · `/recruitment/jobseeker-cvs`', 'Operator', 'CV đang nghi ngờ này có gửi được không? — quyết định này kéo theo mọi hồ sơ cùng phiên bản CV'],
          ['**Kanban của job**', 'Company site · `/applicants`', 'NTD', 'Ai đã nộp tin của tôi, thẻ đang ở cột nào?'],
        ],
      },

      { kind: 'h', text: '§1 · Chuỗi một hồ sơ, từng chặng' },
      {
        kind: 'diagram',
        id: 'cm-overview',
      },
      {
        kind: 'table',
        cols: ['#', 'Chặng', 'Ai', 'Kết quả', 'Ứng viên thấy'],
        rows: [
          ['1', 'Bấm **Apply** trên tin *Open*, chọn CV, tick đồng ý, **Apply job**', 'Ứng viên', 'Một hồ sơ; file + nội dung CV chụp lại theo hồ sơ', '—'],
          ['2a', 'CV **Qualified** (Saramin CV, hoặc file đọc được và đủ trường) → **gửi ngay**', 'Hệ thống', '*Sent*, thẻ ở **Application Received**; NTD nhận email', 'Application Received'],
          ['2b', 'File **Can’t read** / **Not Enough Information** → **giữ lại**', 'Hệ thống', '*Not Sent* — NTD không thấy gì', 'In Review'],
          ['3', '**Approve** hoặc **Reject**', 'Operator', 'Approve: *Sent* (mọi hồ sơ đang chờ cùng phiên bản CV). Reject: *Rejected · Not Sent*', 'Application Received · Invalid Application'],
          ['4', 'NTD mở / tải CV khi thẻ còn ở cột đầu', 'NTD', 'Flag Viewed / Downloaded', 'Application Viewed · Application Saved'],
          ['5', 'Kéo thẻ qua các cột giữa, rồi **Passed** hoặc **Not This Time**', 'NTD', 'Pipeline Status đổi theo cột', 'In Process · Passed · Not This Time'],
          ['6', '**Recall** một hồ sơ đã gửi (bất kỳ cột nào)', 'Admin / CS', '*Rejected · Recall* — mọi hồ sơ đã gửi cùng phiên bản CV. Kết thúc', 'Application Withdrawn'],
        ],
      },

      { kind: 'h', text: '§2 · Các trạng thái trên một hồ sơ' },
      {
        kind: 'table',
        note: 'Đây là bảng nên dùng để viết test case. Năm tổ hợp hợp lệ của CV Status · Application Status và mỗi bên thấy gì nằm ở **Candidate management §2**.',
        cols: ['Nhóm', 'Giá trị', 'Ai ghi', 'Ai thấy'],
        rows: [
          ['**CV Status**', 'Waiting for scan · Qualified · Can’t read · Not Enough Information · Rejected', 'Hệ thống (tự động), Operator (Approve / Reject), Admin / CS (Recall)', 'Admin. NTD và ứng viên **không** thấy'],
          ['**Application Status**', 'Not Sent · Sent · Recall · Withdrawn', 'Hệ thống (Sent khi Qualified), Admin / CS (Recall, Withdraw)', 'Admin. NTD chỉ thấy hồ sơ *Sent*'],
          ['**Pipeline Status**', 'Application Received · In Process · Passed · Not This Time', '**Chỉ NTD** (kéo thẻ)', 'NTD (với tên cột NTD đặt); Admin đọc ở *Stage · Employer*'],
          ['**2 flag**', '`viewed_at` · `downloaded_at` (lần đầu, không reset)', 'Hành động của NTD — không phải Operator / Admin', 'Admin (cột Viewed, Downloaded)'],
          ['**Trạng thái ứng viên thấy**', '9 trạng thái — tính từ 4 thứ trên', 'Không ai ghi — hệ thống tính', 'Ứng viên (*Việc đã ứng tuyển*)'],
        ],
      },
      {
        kind: 'table',
        heading: 'Mỗi sự việc đổi gì',
        cols: ['Sự việc', 'CV · Application', 'Thẻ trên Kanban', 'Ứng viên thấy', 'NTD thấy'],
        rows: [
          ['Nộp, CV Qualified', 'Qualified · Sent', 'Application Received', 'Application Received', 'Thẻ mới + email'],
          ['Nộp, file Can’t read / Not Enough Information', '… · Not Sent', '—', 'In Review', 'Không gì'],
          ['Operator Approve', 'Not Sent → Qualified · Sent', 'Application Received', 'Application Received', 'Thẻ mới + email'],
          ['Operator Reject, hồ sơ chưa gửi', 'Rejected · Not Sent', '—', 'Invalid Application', 'Không gì'],
          ['NTD mở CV (thẻ ở cột đầu)', 'Giữ nguyên', 'Giữ nguyên; lưu `viewed_at`', 'Application Viewed', '—'],
          ['NTD tải CV (thẻ ở cột đầu)', 'Giữ nguyên', 'Giữ nguyên; lưu `downloaded_at`', 'Application Saved', '—'],
          ['NTD kéo thẻ sang cột giữa / Passed / Not This Time', 'Giữ Qualified · Sent', 'Cột mới', 'In Process / Passed / Not This Time', 'Thẻ ở cột mới'],
          ['Recall, hoặc cùng phiên bản CV bị Reject ở hồ sơ khác — hồ sơ đã gửi', 'Rejected · Recall', 'Giữ vị trí lúc thu hồi', 'Application Withdrawn', 'Nhãn thu hồi, toàn bộ thông tin CV **bị khoá** (không xem, không tải, không kéo thẻ), nhận email'],
          ['Phiên bản CV khác bị Reject / Recall', 'Không đổi', 'Không đổi', 'Không đổi', 'Không đổi'],
        ],
      },

      { kind: 'h', text: '§3 · Ai đổi được gì' },
      {
        kind: 'table',
        cols: ['Ai', 'Được', 'Không được'],
        rows: [
          ['**Ứng viên**', 'Nộp; khoá / xoá tài khoản (Phase 1: không xoá được CV)', '**Thu hồi**, sửa hay xoá hồ sơ ở bất kỳ trạng thái nào; đổi CV của hồ sơ đã nộp'],
          ['**Operator**', '**Approve** / **Reject** hồ sơ đang chờ (*Applications* hoặc *CV review*)', 'Recall; kéo thẻ; thao tác lên hồ sơ đã Rejected hoặc đã Sent (trừ Recall)'],
          ['**Admin / CS**', '**Recall** hồ sơ đã gửi, cùng Approve / Reject; khoá / xoá tài khoản (*Jobseeker users*)', 'Hoàn tác Recall; kéo thẻ thay NTD'],
          ['**NTD**', 'Kéo thẻ giữa các cột (kể cả **vào và ra** Passed / Not This Time); thêm / xoá / đổi tên cột giữa; mở / tải CV', 'Thấy hay đụng vào hồ sơ *Not Sent*; thao tác với hồ sơ In Review, Invalid Application, Application Withdrawn; xoá / đổi tên 3 cột cố định'],
        ],
      },

      { kind: 'h', text: '§4 · Ai được báo, lúc nào' },
      {
        kind: 'diagram',
        id: 'cm-notify',
      },
      {
        kind: 'table',
        cols: ['Đối tượng', 'Khi nào', 'Kênh'],
        rows: [
          ['**Ứng viên**', 'Mỗi khi trạng thái hiển thị thay đổi', 'Cập nhật ngay trên *Việc đã ứng tuyển*. **Không** gửi email lẻ'],
          ['**Ứng viên**', 'Hàng tuần', '1 email tổng hợp cuối tuần, gom theo nhóm trạng thái'],
          ['**NTD**', 'Hồ sơ chuyển sang **Sent** (CV đạt lúc nộp, hoặc Operator Approve)', 'Email báo có đơn ứng tuyển mới. Hồ sơ Not Sent không gửi email'],
          ['**NTD**', 'Hồ sơ bị thu hồi', '**Email** thông báo; thẻ mang nhãn thu hồi, thông tin CV bị khoá'],
          ['**NTD**', 'Ứng viên bị khoá / tự tạm dừng tài khoản (build 08/10)', 'Email + chuông *ngừng sử dụng dữ liệu* — chỉ công ty đang giữ hồ sơ đã gửi'],
          ['**NTD**', 'Ứng viên **xoá tài khoản** (Phase 1)', 'Ngay khi xác nhận xoá: **CO 11** cho các công ty đã nhận đơn, **CO 15** cho các công ty đã mở khoá CV; công ty vừa nhận đơn vừa đã mở khoá thì nhận **cả hai**'],
          ['**Ứng viên**', 'Xoá tài khoản (Phase 1)', 'Email **JS 8**; mọi email khác dừng ngay. Không có email lúc dữ liệu bị huỷ (72 giờ)'],
        ],
      },

      { kind: 'h', text: '§5 · Hồ sơ mang theo CV nào' },
      {
        kind: 'list',
        items: [
          '**Ứng viên chọn trong thư viện CV** (Saramin CV hoặc file tải lên).',
          '**Mỗi hồ sơ lưu lại phiên bản CV tại thời điểm nộp** — file và một bản chụp nội dung CV. Ứng viên thay file (v.2) thì NTD vẫn giữ v.1 — Admin hiện `v.1/2` ở cột CV.',
          '**Quyết định đi theo phiên bản CV:** Approve / Reject / Recall một hồ sơ thì mọi hồ sơ dùng **cùng phiên bản** đổi cùng lúc; phiên bản khác và CV khác của cùng ứng viên không đổi.',
          '**Ứng viên đọc lại được** đúng bản đã gửi qua *View application*, ở mọi trạng thái.',
        ],
      },

      {
        kind: 'example',
        heading: 'Ví dụ — vì sao “đã nộp” mà công ty nói chưa thấy',
        scenario:
          'Ứng viên Minh gọi CS: *“Tôi nộp tin Kế toán của ABC từ thứ Hai, trang của tôi ghi CV đang xử lý, mà ABC nói không thấy hồ sơ.”*',
        cols: ['Kiểm ở đâu', 'Thấy gì', 'Nghĩa là'],
        rows: [
          ['*Việc đã ứng tuyển* của Minh', '**In Review**', 'Hồ sơ đang chờ Operator — ABC chưa từng nhận, đúng như thiết kế'],
          ['*Applications*, tab *Not sent*, lọc *Job* = tin Kế toán, tìm *Minh*', 'Not Enough Information · **Not Sent**', 'File của Minh thiếu trường bắt buộc'],
          ['*Overview* → *Overdue · 24h*', 'Hồ sơ của Minh nằm trong số đếm', 'Hàng đợi Operator đang trễ'],
          ['Operator **Approve** (hộp thoại: 1 hồ sơ, 1 công ty)', 'Qualified · **Sent**, Stage *Application Received*', 'ABC có thẻ mới ở cột đầu + email; Minh thấy *Application Received*'],
        ],
        note: 'Nếu thay vào đó hồ sơ là **Sent** mà ABC vẫn nói không thấy: xem *Stage · Employer* và cột *Viewed* — có thể người ABC hỏi không có quyền xem ứng viên. Nếu là **Recall**: hồ sơ đã bị thu hồi; Minh thấy *Application Withdrawn*.',
      },

      {
        kind: 'open',
        text:
          '**Những điểm cần chốt.** (1) **Thư xin việc** chưa được lưu lên hồ sơ (xem *How to apply*). (2) Hiện tên từng vòng ở cột Stage là **giai đoạn 2**.',
      },
    ],
  },
}
