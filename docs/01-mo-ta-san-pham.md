# 01 · Mô tả sản phẩm — HOLO Building

## Đối tượng

Cửa hàng vật liệu xây dựng quy mô nhỏ và vừa: bán xi măng, sắt thép, gạch, cát đá, ống nước, thiết bị điện nước cho khách lẻ, thợ/đội thi công và đại lý cấp dưới; thường giao hàng tới công trình và bán chịu theo công trình.

## Vấn đề cần giải quyết

| Vấn đề thực tế | Cách HOLO Building xử lý |
|---|---|
| Cùng một mặt hàng bán theo nhiều đơn vị (bao/tấn, cây/kg/tấn, viên/nghìn viên, m³/xe), quy đổi tay dễ sai tồn | Khai đơn vị gốc và các đơn vị quy đổi nhiều cấp, hệ số lẻ (7,22 kg/cây). Tồn luôn quy về đơn vị gốc |
| Giá khác nhau cho khách lẻ, thợ, đại lý | Ba mức giá trên từng đơn vị bán; giá tự đổi khi chọn khách |
| Bán rồi mới giao, giao nhiều chuyến, giao thiếu | Đơn giao hàng giữ tồn, phiếu giao từng chuyến, xác nhận số thực giao, ký nhận |
| Tiền xe, bốc xếp tính lẫn vào tiền hàng | Phí vận chuyển theo km/chuyến/miễn phí và phí bốc xếp ghi riêng vào công nợ; chi phí chuyến để tính lãi |
| Khách nợ nhiều công trình, khó đối chiếu | Công nợ gắn công trình, hạn thanh toán, nợ quá hạn, biên bản đối chiếu in cho khách |
| Bán chịu quá tay | Hạn mức nợ và chặn bán khi có nợ quá hạn, quản lý duyệt PIN mới bán tiếp |
| Nợ nhà cung cấp ghi sổ tay | Nhập hàng tự ghi nợ nhà cung cấp, trả từng phần, sổ công nợ |

## Phạm vi bản 0.1

- Bán hàng tại quầy hoặc giao tận nơi, báo giá in A4.
- Quy đổi đơn vị nhiều cấp, giá theo đơn vị bán và nhóm khách.
- Phiếu giao, xe, tài xế, phí giao, lãi chuyến; trả hàng; hủy phần chưa giao.
- Công nợ khách theo công trình; công nợ nhà cung cấp.
- Kho, kiểm kê, ca làm việc, báo cáo, sao lưu (kế thừa khuôn POS).
- Vai trò: Chủ cửa hàng, Quản lý, Bán hàng/thu ngân, Thủ kho, Kế toán.

## Ngoài phạm vi 0.1

Nhiều kho / chuyển kho, nhiều chi nhánh, giá riêng theo công trình, phiếu cân, thu cọc riêng, hóa đơn điện tử (xem ADR 0005), định vị xe.
