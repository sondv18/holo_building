// SPDX-License-Identifier: GPL-3.0-or-later
// Bản dịch tiếng Anh của module Hướng dẫn. Khóa = câu tiếng Việt gốc (như packages/shared/src/i18n/en).
// Để riêng trong module để chép sang app HOLO khác chỉ cần chép cả thư mục onboarding/.
const en: Record<string, string> = {
  // Giao diện chung
  'Hướng dẫn': 'Guide',
  'Hướng dẫn màn này': 'Guide for this screen',
  'Tiếp': 'Next',
  'Trước': 'Back',
  'Xong': 'Done',
  'Đóng': 'Close',
  'Bước {current}/{total}': 'Step {current}/{total}',
  'Xem': 'Start',
  'Xem lại': 'Replay',
  'Đã xem': 'Viewed',
  'Có cập nhật': 'Updated',
  'Mới': 'New',
  'Tất cả hướng dẫn': 'All guides',
  'Bấm "Xem" để được chỉ từng bước ngay trên màn hình. Chỉ liệt kê các màn tài khoản của bạn được dùng.':
    'Click "Start" for an on-screen walkthrough. Only screens your account can use are listed.',
  'Hiện lại hướng dẫn cho người mới': 'Show beginner guides again',
  'Đã bật lại hướng dẫn cho người mới.': 'Beginner guides are back on.',
  'Bật hướng dẫn và mẹo trên màn hình': 'Show on-screen guides and tips',
  'Tắt thì không tự hiện hướng dẫn, ẩn nút ❓ và danh sách việc cần làm. Lưu riêng trên máy này cho tài khoản của bạn.':
    'When off, guides no longer start on their own and the ❓ button and to-do list are hidden. Saved on this device for your account.',
  'Hướng dẫn đang tắt. Bật lại để dùng nút ❓ và danh sách việc cần làm.': 'Guides are turned off. Turn them on to use the ❓ button and the to-do list.',
  'Hướng dẫn đã bị tắt khi đóng gói phần mềm.': 'Guides were disabled when this build was made.',
  'Hướng dẫn nhanh (văn bản)': 'Quick guide (text)',
  'Bản hướng dẫn dạng chữ hiện có bằng tiếng Việt.': 'The text guide is currently available in Vietnamese only.',
  'Không mở được hướng dẫn trên màn này.': 'Could not open the guide on this screen.',
  // Checklist
  'Việc cần làm để bắt đầu': 'Getting started',
  'Bấm một việc để được hướng dẫn từng bước.': 'Click a task for a step-by-step walkthrough.',
  '{done}/{total} việc': '{done}/{total} tasks',
  'Thu gọn': 'Collapse',
  'Mở rộng': 'Expand',
  'Ẩn': 'Hide',
  'Hiện danh sách việc cần làm': 'Show the to-do list',
  'Đã ẩn danh sách việc cần làm. Mở lại ở trang Hướng dẫn.': 'To-do list hidden. Reopen it from the Guide page.',
  'Tuyệt vời! Bạn đã hoàn thành các bước bắt đầu.': 'Great! You have finished getting started.',
  'Điền thông tin cửa hàng': 'Fill in store details',
  'Nhập hàng vào kho': 'Receive stock',
  'Bán đơn hàng đầu tiên': 'Make your first sale',
  'In hóa đơn': 'Print a receipt',
  // Tour: Chào mừng
  'Làm quen menu, màn bán hàng và danh sách việc cần làm.': 'Get to know the menu, the sales screen and the to-do list.',
  'Hướng dẫn sẽ đi lần lượt qua các màn chính. Bấm "Tiếp" để xem, "Bỏ qua" để dừng; mở lại và tiếp tục bất cứ lúc nào ở mục Hướng dẫn.':
    'The guide walks you through the main screens in order. Click "Next" to continue or "Skip" to stop; reopen it and continue any time from the Guide page.',
  'Menu chính': 'Main menu',
  'Màn bán hàng (F1)': 'Sales screen (F1)',
  'Bấm đây hoặc phím F1 ở bất kỳ đâu để vào màn bán hàng.': 'Click here or press F1 anywhere to open the sales screen.',
  'Danh sách 6 việc tự đánh dấu khi bạn làm xong (tính từ dữ liệu cửa hàng). Bấm một việc để được hướng dẫn từng bước.':
    'Six tasks that tick themselves off as you complete them (based on your store data). Click a task for a step-by-step walkthrough.',
  'Cần trợ giúp?': 'Need help?',
  'Nút ❓ ở góc màn hình mở hướng dẫn từ màn đang xem đến hết, hoặc chỉ màn đó. Trang Hướng dẫn trong menu cho xem lại toàn bộ hoặc tiếp tục từ chỗ dừng.':
    'The ❓ button in the corner runs the guide from the current screen to the end, or for that screen only. The Guide page in the menu lets you replay everything or continue where you left off.',
  // Tour: Bán hàng
  'Bán hàng': 'Sales',
  'Tìm hàng, chọn khách, nhiều đơn cùng lúc, thanh toán và in lại.': 'Find products, pick customers, handle several orders, check out and reprint.',
  'Mở ca trước khi bán': 'Open a shift before selling',
  'Nhập tiền mặt đang có trong két rồi bấm "Mở ca". Hướng dẫn sẽ tự đi tiếp khi ca đã mở.':
    'Enter the cash currently in the drawer and click "Open shift". The guide continues once the shift is open.',
  'Tìm hàng (F3)': 'Find products (F3)',
  'Quét mã vạch hoặc gõ tên, mã hàng (không cần dấu) rồi Enter để thêm vào đơn. Phím F3 đưa con trỏ về ô này.':
    'Scan a barcode or type a name or SKU (accents optional), then press Enter to add it. F3 jumps back to this box.',
  'Nhiều đơn cùng lúc (F2)': 'Several orders at once (F2)',
  'Mỗi tab là một đơn đang bán dở. F2 tạo đơn mới, Ctrl+Tab chuyển đơn: khách chưa trả xong vẫn phục vụ được khách khác.':
    'Each tab is an open order. F2 starts a new one and Ctrl+Tab switches between them, so you can serve another customer while one is still paying.',
  'Giỏ hàng': 'Cart',
  'Sửa số lượng (+/-), bấm vào đơn giá để giảm giá hoặc sửa giá dòng. Mũi tên ↑↓ chọn dòng, Delete xóa dòng.':
    'Change quantities (+/-) and click a unit price to discount or change it. ↑↓ select a line, Delete removes it.',
  'Chọn khách (F4)': 'Pick a customer (F4)',
  'Tổng tiền và giảm giá đơn (F8)': 'Total and order discount (F8)',
  'Kiểm tra số tiền khách cần trả. F8 giảm giá cả đơn; vượt hạn mức sẽ cần quản lý nhập PIN.':
    'Check the amount due. F8 discounts the whole order; going over your limit needs a manager PIN.',
  'Thanh toán (F9)': 'Check out (F9)',
  'In lại đơn trước (F10)': 'Reprint last receipt (F10)',
  'Khách cần thêm một bản hóa đơn? Bấm đây hoặc F10.': 'Customer needs another copy? Click here or press F10.',
  'Phím tắt': 'Keyboard shortcuts',
  'Các phím tắt luôn hiện ở đây. Thuộc vài phím là bán nhanh hơn nhiều.': 'Shortcuts are always shown here. Learning a few makes selling much faster.',
  // Tour: Sản phẩm
  'Sản phẩm': 'Products',
  'Thêm sản phẩm, đơn vị quy đổi, mã vạch, nhập từ Excel.': 'Add products, conversion units, barcodes, import from Excel.',
  'Sản phẩm, danh mục, đơn vị': 'Products, categories, units',
  'Tìm và lọc': 'Search and filter',
  'Gõ tên (không dấu), mã hàng hoặc quét mã vạch; lọc theo danh mục, đang bán hoặc ngừng bán.':
    'Type a name (accents optional) or SKU, or scan a barcode; filter by category, active or inactive.',
  'Nhập nhiều sản phẩm từ Excel': 'Import many products from Excel',
  'Tải file mẫu, điền danh sách hàng, xem trước rồi nhập một lần.': 'Download the template, fill in your products, preview and import them in one go.',
  'Thêm sản phẩm': 'Add product',
  'Bấm "Thêm sản phẩm" để mở form. Hướng dẫn sẽ tự đi tiếp khi form hiện ra.': 'Click "Add product" to open the form. The guide continues once the form appears.',
  'Thông tin sản phẩm': 'Product details',
  // Tour: Kho
  'Nhập hàng và tồn kho': 'Receiving and stock',
  'Tạo phiếu nhập, xác nhận nhập kho, xem tồn và hàng sắp hết.': 'Create goods receipts, confirm them, check stock and items running out.',
  'Tạo phiếu nhập': 'New goods receipt',
  'Danh sách phiếu nhập': 'Goods receipts',
  'Phiếu nháp có thể sửa tiếp; phiếu đã nhập kho không sửa được, chỉ hủy (tồn kho được trả lại).':
    'Drafts can still be edited; confirmed receipts cannot, only cancelled (stock is reversed).',
  'Tồn kho': 'Stock',
  'Số mặt hàng, giá trị tồn theo giá vốn và số hàng đã hết hoặc âm.': 'Number of items, stock value at cost and items that are out or negative.',
  'Hàng sắp hết': 'Running low',
  'Đánh dấu "Chỉ hàng hết / âm" để biết cần nhập gì. Bấm vào một dòng để xem thẻ kho (lịch sử nhập, xuất).':
    'Tick "Only out / negative" to see what to reorder. Click a row to open its stock card (in/out history).',
  // Tour: Báo cáo
  'Báo cáo': 'Reports',
  'Các loại báo cáo': 'Report types',
  'Khoảng ngày và cách nhóm': 'Date range and grouping',
  'Chọn hôm nay, tuần, tháng hoặc khoảng tùy ý; nhóm theo ngày, sản phẩm, danh mục, thu ngân hoặc hình thức thanh toán.':
    'Choose today, this week, this month or any range; group by day, product, category, cashier or payment method.',
  'Số liệu tổng': 'Totals',
  'Doanh thu thuần, lãi gộp, bán ghi nợ và đơn hủy trong khoảng đã chọn.': 'Net revenue, gross profit, credit sales and voided orders in the selected range.',
  'Xuất Excel / CSV': 'Export to Excel / CSV',
  'Tải báo cáo về máy để gửi kế toán hoặc lưu trữ.': 'Download the report to send to your accountant or keep on file.',
  // Tour: Thông tin cửa hàng, In
  'Thông tin cửa hàng': 'Store details',
  'Tên, số điện thoại, địa chỉ in trên hóa đơn.': 'Name, phone and address printed on receipts.',
  'Lưu cài đặt': 'Save settings',
  'Bấm "Lưu cài đặt" sau khi sửa. Việc này trong danh sách tự đánh dấu xong khi đã có số điện thoại hoặc địa chỉ.':
    'Click "Save settings" after editing. This task ticks itself off once a phone number or address is saved.',
  'Khổ giấy, in im lặng, in lại hóa đơn đã bán.': 'Paper width, silent printing, reprinting past receipts.',
  'Cài đặt in': 'Print settings',
  'Chọn khổ giấy 80 mm hoặc 58 mm. Bật "In im lặng" để in thẳng ra máy in mặc định, không hiện hộp thoại.':
    'Choose 80 mm or 58 mm paper. Turn on silent printing to print straight to the default printer without a dialog.',
  'In lại hóa đơn đã bán': 'Reprint past receipts',
  'Bấm vào một đơn để xem chi tiết và in lại. Ở màn bán hàng, F10 in lại đơn vừa bán.': 'Click an order to see it and print it again. On the sales screen, F10 reprints the last sale.',
  // Tour: Có gì mới
  'Có gì mới': "What's new",
  // Hành trình
  'Hướng dẫn đầy đủ': 'Complete walkthrough',
  'Tổng quan': 'Overview',
  'Cài đặt cửa hàng': 'Store settings',
  'Nhập hàng & kho': 'Receiving & stock',
  'Tiếp: {screen} →': 'Next: {screen} →',
  'Màn {screen}/{screens} · Bước {current}/{total}': 'Screen {screen}/{screens} · Step {current}/{total}',
  'Bỏ qua': 'Skip',
  'Dừng hướng dẫn': 'Stop the guide',
  'Xem toàn bộ từ đầu': 'Start from the beginning',
  'Tiếp tục từ chỗ dừng': 'Continue where you left off',
  'Đang dừng ở: {screen}': 'Stopped at: {screen}',
  'Từ màn này đến hết': 'From this screen to the end',
  'Chỉ màn này': 'This screen only',
  'Hướng dẫn theo từng màn': 'Guides by screen',
  'Xem lại một màn riêng lẻ.': 'Replay a single screen.',
  'Chạy liền mạch qua {n} màn; màn tài khoản của bạn không dùng sẽ tự bỏ qua.': 'Runs through {n} screens in one go; screens your account cannot use are skipped.',
  // Nội dung riêng HOLO Building (cửa hàng vật liệu xây dựng)
  'Chào mừng đến HOLO Building': 'Welcome to HOLO Building',
  'Các màn được chia theo nhóm: Bán hàng, Hàng hóa & kho, Giao hàng & công trình, Quản trị. Bạn chỉ thấy các màn mà tài khoản được phép dùng.':
    'Screens are grouped into Sales, Products & inventory, Deliveries & sites and Administration. You only see the screens your account may use.',
  'Điền số điện thoại, địa chỉ, mã số thuế và lời chào cuối hóa đơn. Các thông tin này được in trên hóa đơn, phiếu giao hàng và biên bản đối chiếu công nợ.':
    'Fill in the phone number, address, tax code and receipt footer. They are printed on receipts, delivery notes and debt statements.',
  'Ba thẻ để quản lý danh sách sản phẩm, nhóm hàng (danh mục) và đơn vị tính (Bao, Tấn, Cây, Kg, m³, Xe...).':
    'Three tabs for products, categories and units (bag, tonne, bar, kg, m³, truckload...).',
  'Nhập tên, đơn vị cơ bản và giá lẻ, giá thợ, giá đại lý. Thêm đơn vị quy đổi (1 Tấn = 20 Bao), mỗi đơn vị một mã vạch. Bấm Lưu khi xong.':
    'Enter the name, base unit and retail, contractor and dealer prices. Add conversion units (1 tonne = 20 bags), each with its own barcode. Click Save when done.',
  'Mỗi lần nhập hàng từ nhà cung cấp (xi măng, thép, gạch...) tạo một phiếu: chọn hàng, số lượng, giá nhập rồi "Xác nhận nhập kho". Giá vốn tự tính bình quân.':
    'Each delivery from a supplier (cement, steel, bricks...) is one receipt: pick items, quantities and cost, then "Confirm receipt". Average cost is calculated automatically.',
  'Xe và tài xế': 'Vehicles and drivers',
  'Xe & tài xế': 'Vehicles & drivers',
  'Khai báo xe giao hàng và tài xế để gắn vào phiếu giao.': 'Set up delivery vehicles and drivers to assign them to delivery notes.',
  'Xe giao hàng và tài xế': 'Delivery vehicles and drivers',
  'Thêm biển số, tên xe và tài xế. Khi lập phiếu giao chỉ cần chọn xe, tài xế; báo cáo tính được lãi từng chuyến.':
    'Add plate numbers, vehicle names and drivers. Then just pick them on a delivery note; reports show the profit of each trip.',
  'Khách hàng và công nợ': 'Customers and debts',
  'Khách hàng & công nợ': 'Customers & debts',
  'Nhóm giá, hạn mức nợ, hạn thanh toán, thu nợ, đối chiếu công nợ.': 'Price groups, credit limits, payment terms, collections, debt statements.',
  'Thêm khách': 'Add customer',
  'Chọn nhóm khách (khách lẻ, thợ/đội thi công, đại lý) để áp giá, đặt hạn mức nợ và số ngày được nợ.':
    'Pick a customer group (walk-in, contractor crew, dealer) to apply its prices, and set a credit limit and payment term.',
  'Tìm khách, lọc khách đang nợ': 'Find customers, filter debtors',
  'Gõ tên, số điện thoại hoặc mã khách. Đánh dấu "Chỉ khách đang nợ" để xem ai cần thu.':
    'Type a name, phone number or customer code. Tick "Only customers with debt" to see who to collect from.',
  'Mở một khách': 'Open a customer',
  'Bấm vào một khách để xem sổ công nợ, khoản quá hạn và công nợ tách theo từng công trình. Hướng dẫn tự đi tiếp khi chi tiết hiện ra.':
    'Click a customer to see the debt ledger, overdue amounts and debt split by site. The guide continues when the details appear.',
  'Đang nợ, quá hạn, hạn mức': 'Owed, overdue, credit limit',
  'Bên dưới chia theo sổ công nợ, khoản chưa trả, công trình và lịch sử mua. Nút "Thu nợ" thu từng phần, "Đối chiếu công nợ" in biên bản cho khách ký.':
    'Below are tabs for the ledger, unpaid items, sites and purchase history. "Collect" takes partial payments; "Debt statement" prints a statement for the customer to sign.',
  'Công trình': 'Sites',
  'Mỗi khách nhiều công trình; doanh thu và công nợ tách riêng.': 'Several sites per customer, with revenue and debt kept separate.',
  'Thêm công trình': 'Add site',
  'Gắn công trình với khách (chủ nhà, đội thợ, công ty) và ghi địa chỉ giao hàng. Khi bán chỉ cần chọn công trình.':
    'Link a site to a customer (homeowner, crew, company) and record the delivery address. When selling, just pick the site.',
  'Tìm và lọc công trình': 'Find and filter sites',
  'Tìm theo tên, mã, địa chỉ, khách; lọc công trình đang thi công hoặc đã đóng.': 'Search by name, code, address or customer; filter active or closed sites.',
  'Doanh thu và công nợ từng công trình': 'Revenue and debt per site',
  'Mỗi dòng cho biết đã bán bao nhiêu và còn nợ bao nhiêu ở công trình đó; in đối chiếu công nợ riêng cho từng công trình.':
    'Each row shows how much was sold and how much is still owed for that site; print a debt statement per site.',
  'Chọn khách là tự áp đúng bảng giá (lẻ, thợ, đại lý), gắn công trình và cho ghi nợ. Không chọn = khách lẻ.':
    'Picking a customer applies the right price list (retail, contractor, dealer), links a site and allows selling on credit. None = walk-in customer.',
  'Lấy tại cửa hàng hay giao tận nơi': 'Pick up or deliver',
  'Chọn "Giao tận nơi" và công trình để giữ hàng chờ giao; tồn kho trừ khi xác nhận phiếu giao ở màn Giao hàng.':
    'Choose "Deliver" and a site to reserve goods for delivery; stock is reduced when the delivery note is confirmed on the Deliveries screen.',
  'Tiền mặt (tự tính tiền thừa), chuyển khoản VietQR, thẻ, kết hợp hoặc ghi nợ theo công trình. Thanh toán xong hóa đơn được in.':
    'Cash (change is calculated), VietQR transfer, card, split payment or credit per site. The receipt prints after payment.',
  'Giao hàng': 'Deliveries',
  'Lập phiếu giao nhiều chuyến, xác nhận đã giao, in phiếu cho khách ký.': 'Create delivery notes over several trips, confirm delivery, print notes for signing.',
  'Theo dõi giao hàng': 'Track deliveries',
  'Đơn chờ giao, phiếu chờ giao, đã giao, đã hủy. Một đơn có thể giao làm nhiều chuyến.':
    'Orders to deliver, planned notes, delivered, cancelled. One order can be delivered over several trips.',
  'Tìm phiếu, đơn': 'Find notes and orders',
  'Gõ số phiếu, số đơn, tên khách hoặc địa chỉ công trình.': 'Type a note number, order number, customer name or site address.',
  'Lập phiếu giao, xác nhận đã giao': 'Create a delivery note, confirm delivery',
  'Ở "Đơn chờ giao" bấm "Lập phiếu giao": chọn hàng chuyến này, xe, tài xế, phí vận chuyển và bốc xếp. Giao xong mở phiếu, bấm "Xác nhận đã giao", ghi người nhận và hàng thiếu, vỡ nếu có; in phiếu giao cho khách ký.':
    'Under "Orders to deliver" click "Create delivery note": pick the goods for this trip, vehicle, driver, shipping and loading fees. After delivery open the note, click "Confirm delivered" and record the receiver and any short or broken goods; print the note for the customer to sign.',
  'Doanh thu, lãi gộp, nợ đến hạn, công trình, lãi từng chuyến; xuất Excel.': 'Revenue, gross profit, debts due, sites, profit per trip; export to Excel.',
  'Doanh thu và lãi gộp, công nợ khách hàng, nợ đến hạn, doanh thu từng công trình, lãi từng chuyến xe, đơn hủy.':
    'Revenue and gross profit, customer debts, debts due, revenue per site, profit per trip, voided orders.',
  'Thêm sản phẩm và đơn vị quy đổi': 'Add products and conversion units',
  'Thêm khách và công trình': 'Add a customer and a site',
  'Lập phiếu giao hàng': 'Create a delivery note',
  'Đi lần lượt qua các màn chính, từ chuẩn bị cửa hàng, hàng hóa, khách và công trình tới bán, giao hàng và báo cáo.':
    'Walk through the main screens: store setup, products, customers and sites, selling, deliveries and reports.',
};

export default en;
