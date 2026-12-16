# 03 · Kế hoạch xây dựng — HOLO Building

Nguyên tắc:
- **Dựng từ khuôn HOLO POS** (`pos_local`): giữ đăng nhập, phân quyền, ca, kho, in ấn, sao lưu, i18n, giao diện, launcher Windows, bộ cài, Docker, CI. Bổ sung quy đổi đơn vị, giá nhóm khách, giao hàng, công nợ công trình, công nợ nhà cung cấp.
- **Mỗi giai đoạn kết thúc bằng một bản dùng được.** Quy tắc theo mã trong `02-dac-ta.md`, test đặt tên theo mã.
- Giấy phép & miễn trừ bắt buộc: `MIEN-TRU-TRACH-NHIEM.md`, `DIEU-KHOAN-BO-SUNG.md`, `SECURITY.md`, ô đồng ý ở Thiết lập lần đầu.
- Là khuôn cho HOLO Water, Gas, Furniture, Agriculture: phần lõi để ở `packages/shared/src/building.ts` và `money.ts`.

## Tên

| | Giá trị |
|---|---|
| Tên hiển thị | HOLO Building |
| Tên kỹ thuật (exe, thư mục dữ liệu, registry, mutex) | `BuildingHoloAI` |
| Repo | GitHub `sondv18/holo_building` (thư mục máy `D:/ai_code/holo_building`) |
| Thư mục dữ liệu Windows | `%LOCALAPPDATA%\BuildingHoloAI\data` |
| Tiền tố biến môi trường | `BU_` (`BU_DATA_DIR`, `BU_WEB_DIR`, `BU_PORT`, `BU_MODE`…) |
| Khóa localStorage | `bu.` |
| Cookie phiên | `busid` |
| Gói | `@building/shared`, `@building/web`, `@building/server` |
| Cổng mặc định | 48260 |
| Ảnh Docker | `ghcr.io/sondv18/holo_building` |

> Đã phát hành thì **không đổi tên kỹ thuật**.

## Giai đoạn 0 — Dựng khung ✔

- Sao chép khuôn, đổi tên theo bảng; icon mới; sửa lỗi màn kiểm kê kế thừa (so `'open'` thay vì `'draft'`).
- Đơn vị mẫu ngành (Bao, Tấn, Kg, Cây, Viên, Nghìn viên, m³, Xe…), nhóm khách Lẻ / Thợ / Đại lý, dữ liệu mẫu vật liệu.

**Xong khi:** typecheck, lint, test, build qua; đăng nhập được.

## Giai đoạn 1 — Lõi ngành → bản 0.1 ✔

| STT | Hạng mục | Mã |
|---|---|---|
| 1 | Quy đổi đơn vị nhiều cấp, hệ số lẻ | BR-01, BR-02 |
| 2 | Giá theo nhóm khách | BR-03, BR-04 |
| 3 | Bán giao tận nơi, giữ tồn, báo giá | BR-05 |
| 4 | Phiếu giao, xe, tài xế, phí, ký nhận, lãi chuyến | BR-06…BR-09 |
| 5 | Trả hàng, hủy phần chưa giao | BR-10, BR-11, BR-20 |
| 6 | Công trình, công nợ theo công trình, hạn mức, hạn thanh toán, đối chiếu | BR-12…BR-17 |
| 7 | Công nợ nhà cung cấp, đối soát ca | BR-18, BR-19 |
| 8 | Vai trò Thủ kho, Kế toán | BR-22 |
| 9 | Báo cáo nợ đến hạn, doanh thu công trình, lãi chuyến; Tổng quan | |

**Xong khi:** test BR qua với `TZ=UTC`, kiểm trên trình duyệt cổng 48260 với dữ liệu mẫu.

## Giai đoạn 2 — Mở rộng (sau 0.1)

- Nhiều kho, chuyển kho; chi nhánh và phân quyền theo chi nhánh.
- Giá riêng theo công trình / hợp đồng; chiết khấu theo sản lượng.
- Phiếu cân (xe cát đá), ghi thiếu/thừa theo cân.
- Thu cọc riêng trước khi giao; lịch giao, điều phối xe theo ngày.
- Báo cáo tồn theo đơn vị quy đổi, doanh thu theo sản phẩm trừ hàng trả.
