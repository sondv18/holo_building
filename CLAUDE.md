# HOLO Building — ghi chú cho AI/agent

Phần mềm quản lý cửa hàng vật liệu xây dựng, dựng từ khuôn `pos_local`. Là khuôn cho HOLO Water, Gas, Furniture, Agriculture (quy đổi đơn vị, giá nhóm khách, giao hàng, công nợ theo công trình).

- Monorepo pnpm: `apps/server` (Fastify + node:sqlite), `apps/web` (React/Vite/Tailwind 4), `packages/shared`, `launcher` (C# 5, .NET 4.8, build bằng `launcher/build.ps1`), `installer` (NSIS).
- Tên kỹ thuật: `BuildingHoloAI`, biến môi trường `BU_`, cổng 48260, gói `@building/...`, localStorage `bu.`, cookie phiên `busid`, CSDL `building.db`, sao lưu `.bubak`.
- Node portable ở `.tools/node` (gitignore): trong bash `export PATH="$PWD/.tools/node:$PATH"`.
- Lệnh: `TZ=UTC pnpm test` (test không được phụ thuộc múi giờ máy), `pnpm typecheck`, `pnpm lint`, `pnpm build`, `pnpm package`.
- Tài liệu: `docs/01-mo-ta-san-pham.md`, `docs/02-dac-ta.md` (quy tắc mã BR-xx), `docs/03-ke-hoach.md`, `docs/architecture.md`, `docs/adr/`. Test theo mã BR ở `tests/building.test.ts`.
- Bất biến: tiền = số nguyên đồng; số lượng = milli; hệ số quy đổi = `factor_milli`; tồn chỉ đổi qua `postMovement`; ghi trong `tx()` + audit; migration chỉ thêm mới; API lỗi dạng `{code,message,details}` (lỗi nhập liệu 422); 428 APPROVAL_REQUIRED ⇒ client hỏi PIN rồi gửi lại với `X-Approval-Token`; thao tác tiền dùng `Idempotency-Key`.
- Mỗi câu `t('...')` mới phải có bản tiếng Anh trong `packages/shared/src/i18n/en/*.ts` (phần riêng ngành ở `en/building.ts`).
- Không đưa dữ liệu khách/thật vào test; dữ liệu thử ở `.devdata/` (gitignore). Dữ liệu mẫu đánh dấu "(mẫu)".
- Giữ `MIEN-TRU-TRACH-NHIEM.md`, `DIEU-KHOAN-BO-SUNG.md`, `SECURITY.md` và ô đồng ý ở Thiết lập lần đầu.
