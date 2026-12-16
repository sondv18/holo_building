# HOLO Building

Phần mềm quản lý **cửa hàng vật liệu xây dựng** (xi măng, sắt thép, gạch, cát đá, ống nước…), dùng theo một trong hai cách:

- **Cài trên một máy Windows** tại cửa hàng: không cần Internet, dữ liệu nằm trên máy của bạn.
- **Cài lên máy chủ (VPS)**: chủ, kế toán, thủ kho vào bằng trình duyệt từ bất cứ đâu, kể cả điện thoại.

Phần mềm tự do, giấy phép **GPL-3.0-or-later**, dùng miễn phí.

## Tính năng chính (bản 0.1)

- **Quy đổi đơn vị nhiều cấp**: xi măng bao/tấn, thép kg/cây/tấn (hệ số lẻ như 7,22 kg/cây), gạch viên/nghìn viên, cát đá m³/xe. Giá đặt theo từng đơn vị bán, tồn kho luôn quy về đơn vị gốc.
- **Giá theo nhóm khách**: khách lẻ, thợ/đội thi công, đại lý; sửa giá tay cần quản lý duyệt PIN.
- **Đơn giao hàng**: địa chỉ công trình, giữ hàng trong kho đến khi giao, giao nhiều chuyến, chọn xe và tài xế, phí vận chuyển theo km / theo chuyến / miễn phí, phí bốc xếp, phiếu giao có chỗ ký nhận, lãi từng chuyến.
- **Trả hàng và hủy phần chưa giao**: hàng trả nhập lại kho, tiền trừ công nợ hoặc hoàn tiền mặt/chuyển khoản.
- **Công nợ khách theo công trình**: hạn mức nợ, hạn thanh toán, chặn bán khi vượt hạn mức hoặc có nợ quá hạn (quản lý duyệt để bán tiếp), thu nợ từng phần, biên bản đối chiếu công nợ in cho khách.
- **Công nợ nhà cung cấp**: tự ghi khi nhập hàng, trả tiền từng phần, sổ công nợ.
- Vai trò Chủ cửa hàng / Quản lý / Bán hàng-thu ngân / Thủ kho / Kế toán.
- Kho: nhập hàng, giá vốn bình quân, kiểm kê, xuất hủy, thẻ kho. Ca làm việc, đối chiếu két (gồm hoàn tiền trả hàng, trả nhà cung cấp).
- Báo cáo doanh thu, lãi gộp, nợ đến hạn, doanh thu công trình, lãi chuyến; xuất Excel/CSV.
- In hóa đơn 58/80 mm, phiếu giao A4, báo giá, biên bản đối chiếu; sao lưu tự động, mã hóa tùy chọn.

## Cài đặt (người dùng)

Tải tại [trang Releases](https://github.com/sondv18/holo_building/releases): `BuildingHoloAI-<phiên bản>-Setup.exe` (cài cho người dùng hiện tại, không cần quyền Administrator) hoặc bản `portable.zip` (giải nén và chạy `BuildingHoloAI.exe`). Yêu cầu Windows 10/11 64-bit có Microsoft Edge. Xem [hướng dẫn nhanh](docs/user-guide/HUONG-DAN-NHANH.txt).

## Cài lên máy chủ (VPS)

Một lệnh trên VPS Ubuntu/Debian (Docker + HTTPS tự động):

```bash
curl -fsSL https://raw.githubusercontent.com/sondv18/holo_building/main/deploy/install.sh -o install.sh
sudo bash install.sh
```

Chi tiết: [Cài HOLO Building lên máy chủ](docs/user-guide/cai-dat-may-chu-vps.md). Image: `ghcr.io/sondv18/holo_building`.

## Phát triển

Mã nguồn: https://github.com/sondv18/holo_building


Yêu cầu: Node.js ≥ 26 (dùng `node:sqlite`), pnpm 10, Windows để build launcher.

```powershell
pnpm install
pnpm test            # kiểm thử (vitest): nghiệm thu khuôn gốc + quy tắc BR-01…BR-22 (tests/building.test.ts)
pnpm typecheck
pnpm build           # build web (Vite) + bundle server (esbuild)
pnpm package         # đóng gói release/ (launcher C#, runtime Node, portable zip, Setup.exe nếu có NSIS)
```

Chạy thử khi phát triển: `pnpm --filter @building/server dev` (cổng 48260, dữ liệu theo `BU_DATA_DIR`) và `pnpm --filter @building/web dev` (Vite proxy `/api`).

Cấu trúc:

| Thư mục | Nội dung |
|---|---|
| `apps/server` | Fastify + node:sqlite, nghiệp vụ trong `src/application`, HTTP trong `src/http` |
| `apps/web` | React + Vite + Tailwind, màn bán hàng tại `src/pages/pos` |
| `packages/shared` | Tiền tệ số nguyên, VietQR, mã vạch, phân quyền, schema zod dùng chung |
| `launcher` | Launcher C# .NET Framework 4.8 (khay hệ thống, chạy server ẩn, mở Edge `--app`) |
| `installer` | Script NSIS |
| `docs` | Mô tả sản phẩm, đặc tả (mã BR), kế hoạch, kiến trúc, ADR, hướng dẫn |

## Giấy phép

Copyright © HOLO Building contributors. Phát hành theo [GNU GPL v3 hoặc mới hơn](LICENSE). Phần mềm cung cấp "nguyên trạng", không bảo hành. Các thành phần bên thứ ba giữ giấy phép riêng (xem `THIRD_PARTY_LICENSES.txt` trong bản phát hành).

## Miễn trừ trách nhiệm, điều khoản bổ sung, bảo mật

HOLO Building được cung cấp **nguyên trạng, không có bảo hành**. Tác giả chỉ chịu trách nhiệm về bản phát hành chính thức tại kho mã này; **bản do người khác sửa đổi, đóng gói lại hoặc tải từ nguồn khác thuộc trách nhiệm của người sửa đổi, phân phối**, kể cả lỗi bảo mật do họ gây ra.

- [MIEN-TRU-TRACH-NHIEM.md](MIEN-TRU-TRACH-NHIEM.md): miễn trừ trách nhiệm (tiếng Việt, có tóm tắt tiếng Anh).
- [DIEU-KHOAN-BO-SUNG.md](DIEU-KHOAN-BO-SUNG.md): điều khoản bổ sung theo Điều 7 GPL-3 (bản sửa đổi phải ghi rõ, không dùng tên và thương hiệu HOLO, bồi hoàn).
- [SECURITY.md](SECURITY.md): cơ chế bảo mật và cách báo lỗ hổng (báo riêng, không mở issue công khai).

The additional terms under GPLv3 section 7 in `DIEU-KHOAN-BO-SUNG.md` apply to this program and all modified versions.
