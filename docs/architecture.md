# Kiến trúc HOLO Building

```
BuildingHoloAI.exe (C# launcher, khay hệ thống)
   │ chạy ẩn                       │ mở
   ▼                               ▼
runtime\node.exe server\main.cjs   msedge --app=http://127.0.0.1:<port>/pos --kiosk-printing
   │  Fastify 127.0.0.1 only  ◄────┘  (React SPA từ web\)
   ▼
%LOCALAPPDATA%\BuildingHoloAI\data\building.db (SQLite WAL) + backups\*.bubak + logs\
```

## Nguyên tắc dữ liệu
- Tiền: số nguyên đồng (`*_minor`). Số lượng: nghìn phần (`qty_milli`). Hệ số quy đổi: nghìn phần (`factor_milli`, ví dụ 7220 = 7,22 kg/cây), quy về đơn vị gốc bằng `toBaseQty`. Làm tròn half-up bằng BigInt (`packages/shared/src/money.ts`).
- Tồn kho theo đơn vị cơ bản; mọi thay đổi tồn đi qua `postMovement` (ghi `stock_movements` + `stock_balances` + giá vốn bình quân) trong cùng transaction.
- Mọi lệnh ghi: `BEGIN IMMEDIATE` (lồng nhau dùng SAVEPOINT), audit log + outbox trong cùng transaction.
- Số chứng từ theo ngày kinh doanh (múi giờ cửa hàng): `BH-YYYYMMDD-0001`, `PN-`, `KK-`, `DC-`, `TN-`, phiếu giao `PG-`, trả hàng `TH-`, hủy phần chưa giao `HG-`, trả nhà cung cấp `TNCC-`; không tái sử dụng.
- Checkout / thu nợ idempotent bằng `Idempotency-Key`. Đơn tạm có `version` (optimistic).
- Snapshot tên/giá/giá vốn vào `sale_items`; sửa sản phẩm không ảnh hưởng đơn cũ.

## Bảo mật cục bộ
- Server chỉ nghe 127.0.0.1; kiểm tra Host/Origin (chống DNS rebinding / CSRF từ trang khác).
- Cookie phiên HttpOnly SameSite=Strict + header `X-CSRF-Token`; CSP chặn script ngoài.
- Mật khẩu/PIN băm scrypt; giới hạn đăng nhập sai.
- Thao tác vượt quyền trả `428 APPROVAL_REQUIRED`; quản lý nhập PIN ⇒ token duyệt dùng 1 lần, hết hạn 2 phút, ghi `approver_id` vào audit.
- Endpoint launcher dùng token ngẫu nhiên trong file `data/launcher.token`.

## Sao lưu
`.bubak` = zip(manifest.json, building.db) tạo bằng `DatabaseSync.backup()` (an toàn khi đang chạy); tùy chọn mã hóa AES-256-GCM (header `BUBAKENC1`, khóa dẫn xuất scrypt). Khôi phục: kiểm tra checksum, schema, `integrity_check` trên bản tạm, tự sao lưu bản hiện tại trước khi thay.

## In
- Hóa đơn: iframe ẩn tải `/print/sale/:id?auto=1` ⇒ `window.print()`; với `--kiosk-printing` đi thẳng máy in mặc định.
- Tem mã vạch: server dựng HTML (`/label-print/:token`, token 30 phút) và mở bằng trình duyệt mặc định để người dùng chọn máy in tem.

## Nghiệp vụ riêng vật liệu xây dựng
- Lõi dùng lại được nằm ở `packages/shared/src/building.ts` (giá theo nhóm khách, phí giao, tiến độ giao/trả, phân bổ nợ FIFO, đối chiếu) và `packages/shared/src/money.ts` (quy đổi đơn vị). Không phụ thuộc cơ sở dữ liệu, test thuần được.
- Nghiệp vụ server: `apps/server/src/application/building.ts` (công trình, xe, tài xế, phiếu giao, trả hàng, báo cáo); bán hàng và công nợ mở rộng trong `sales.ts`, `partners.ts`.
- Đơn giao hàng không trừ kho lúc bán: số lượng chưa giao được tính là **giữ tồn** (`reservedQty`), tồn khả dụng = tồn thực − giữ. Xác nhận phiếu giao mới ghi `stock_movements` loại `delivery` và giá vốn.
- Công nợ khách: `customer_ledger_entries` có `project_id` và `due_at`; nợ quá hạn tính bằng phân bổ FIFO các khoản giảm vào khoản tăng cũ nhất.
- Migration `0002_building` chỉ thêm bảng/cột mới so với khuôn.
