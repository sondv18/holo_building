# 02 · Đặc tả — HOLO Building

Quy tắc nghiệp vụ đánh mã **BR-xx**; test đặt tên theo mã trong `tests/building.test.ts`. Quy tắc chung kế thừa từ khuôn POS (tiền số nguyên đồng, thời gian ms UTC, tồn chỉ đổi qua `postMovement`, audit, chống gửi trùng) vẫn áp dụng.

## 1. Đơn vị và giá

- **BR-01 Quy đổi đơn vị.** Mỗi sản phẩm có một đơn vị gốc (hệ số 1). Đơn vị khác có hệ số `factor_milli` (nghìn phần, cho phép số lẻ như 7,22) quy về đơn vị gốc; có thể khai theo đơn vị cha (Tấn = 1000 Kg, Cây = 7,22 Kg). Số lượng quy về gốc = làm tròn half-up đến 0,001. Tồn, giá vốn, thẻ kho luôn theo đơn vị gốc.
- **BR-02 Giá theo đơn vị bán.** Giá khai riêng cho từng đơn vị (không suy từ hệ số). Không sửa hệ số của đơn vị đã có giao dịch (bán, nhập, kiểm kê); muốn đổi phải tạo đơn vị mới.
- **BR-03 Giá theo nhóm khách.** Nhóm khách có mức giá `retail` (lẻ), `contractor` (thợ/đội thi công), `dealer` (đại lý). Đơn vị thiếu giá riêng thì dùng giá lẻ. Đổi khách trên đơn tạm thì tính lại giá các dòng chưa sửa tay.
- **BR-04 Sửa giá tay, giảm giá** vượt hạn mức vai trò cần quản lý duyệt PIN (kế thừa khuôn), lưu người duyệt và lý do.

## 2. Giao hàng

- **BR-05 Đơn giao hàng** (`fulfillment = delivery`) bắt buộc có khách và địa chỉ (nhập tay hoặc lấy từ công trình). Lúc bán **không trừ tồn**; phần chưa giao được giữ (reserved). Không bán vượt tồn khả dụng = tồn thực − giữ (trừ khi cho phép tồn âm).
- **BR-06 Trừ tồn khi xác nhận giao**, theo số lượng thực giao, ghi giá vốn tại thời điểm giao.
- **BR-07 Giao nhiều lần.** Một đơn có nhiều phiếu giao; tổng đã lên phiếu (chưa hủy) không vượt phần còn lại. Trạng thái đơn: chờ giao → giao một phần → đã giao đủ.
- **BR-08 Xác nhận phiếu giao** ghi người nhận, số thực giao từng dòng (được ít hơn kế hoạch, phần thiếu quay lại chờ giao), ký nhận. Phiếu đã xác nhận không sửa; gửi lại do mất mạng trả kết quả cũ. Phiếu chưa giao hủy được kèm lý do.
- **BR-09 Phí giao.** Theo km (đơn giá × km), theo chuyến, hoặc miễn phí; cộng phí bốc xếp. Khi xác nhận, phí ghi vào công nợ khách (gắn công trình của đơn). Chi phí chuyến chỉ dùng tính **lãi chuyến** = phí vận chuyển + bốc xếp − chi phí.

## 3. Trả hàng, hủy

- **BR-10 Trả hàng.** Không trả vượt số đã giao (đơn giao) hoặc đã bán (đơn tại quầy) trừ phần đã trả. Hàng trả cộng lại tồn. Tiền = đơn giá thực sau chiết khấu × số lượng, trừ công nợ hoặc hoàn tiền mặt/chuyển khoản. Cần quyền `returns.create` hoặc quản lý duyệt.
- **BR-11 Hủy phần chưa giao.** Chỉ với đơn giao hàng, không vượt phần chưa giao và chưa lên phiếu, không đụng tồn; tiền xử lý như BR-10.
- **BR-20 Không hủy cả đơn** đã có phiếu giao được xác nhận hoặc đã có phiếu trả; phải dùng trả hàng / hủy phần chưa giao. Hủy đơn giao chưa giao thì hủy luôn các phiếu giao đang chờ.

## 4. Công nợ khách

- **BR-12 Công nợ theo công trình.** Mỗi bút toán công nợ có thể gắn công trình. Công trình thuộc một khách; đơn chỉ gắn công trình đang thi công của chính khách đó.
- **BR-13 Hạn mức nợ.** Bán ghi nợ làm dư nợ vượt hạn mức bị chặn, cần quyền `debt.override_limit` hoặc quản lý duyệt PIN.
- **BR-14 Nợ quá hạn chặn bán.** Khi bật cài đặt (mặc định bật), khách có nợ quá hạn thì bán ghi nợ thêm cần quản lý duyệt.
- **BR-15 Hạn thanh toán.** Khách có số ngày hạn; mỗi khoản tăng nợ có `due_at` = thời điểm phát sinh + số ngày. Khoản giảm phân bổ FIFO vào khoản tăng cũ nhất; nợ quá hạn là phần chưa phân bổ của khoản đã qua hạn.
- **BR-16 Thu nợ từng phần**, có thể chỉ định công trình (không vượt nợ của công trình), chống gửi trùng bằng `Idempotency-Key`, in phiếu thu.
- **BR-17 Đối chiếu công nợ** theo kỳ (có thể theo công trình): nợ đầu kỳ + phát sinh tăng − phát sinh giảm = nợ cuối kỳ; in biên bản có chỗ ký hai bên.

## 5. Nhà cung cấp, ca, kiểm soát

- **BR-18 Công nợ nhà cung cấp.** Xác nhận phiếu nhập có nhà cung cấp ghi tăng nợ phải trả; trả tiền từng phần không vượt số đang nợ; ghi tăng nợ đầu kỳ/điều chỉnh có lý do.
- **BR-19 Đối soát ca.** Tiền mặt dự kiến = đầu ca + bán tiền mặt + thu nợ tiền mặt − hoàn hủy đơn − hoàn trả hàng tiền mặt − trả nhà cung cấp tiền mặt. Trả tiền mặt cho nhà cung cấp cần ca đang mở.
- **BR-21 Kiểm kê.** Phiếu kiểm kê ở trạng thái nháp (`draft`) sửa được số đếm; đã chốt thì không.
- **BR-22 Phân quyền.** Thủ kho: nhập kho, kiểm kê, xe, phiếu giao; không bán, không xem báo cáo. Kế toán: công nợ khách và nhà cung cấp, thu nợ, báo cáo, ca; không bán, không nhập kho.

## 6. Chứng từ

| Tiền tố | Chứng từ |
|---|---|
| `BH` | Đơn bán |
| `PG` | Phiếu giao |
| `TH` | Trả hàng |
| `HG` | Hủy phần chưa giao |
| `TN` | Thu nợ khách |
| `TNCC` | Trả nhà cung cấp |
| `CT` | Mã công trình |
