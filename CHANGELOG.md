# Nhật ký thay đổi

## 0.1.1 — 2026-12-20 (Hướng dẫn trong phần mềm)
- Hành trình hướng dẫn liền mạch qua 10 màn (Tổng quan → Cài đặt cửa hàng → Sản phẩm → Nhập hàng & kho → Xe & tài xế → Khách hàng & công nợ → Công trình → Giao hàng → Bán hàng → Báo cáo); nút ❓ "Từ màn này đến hết" / "Chỉ màn này"; trang Hướng dẫn xem từ đầu hoặc tiếp tục từ chỗ dừng.
- Bỏ qua màn / bước không có quyền, bộ đếm "Màn x/y · Bước a/b"; khung hướng dẫn theo màu chủ đạo. Xem docs/release-notes/v0.1.1.md.

## 0.1.0 — chưa phát hành (bản đầu tiên HOLO Building)
- Dựng từ khuôn HOLO POS: đăng nhập, phân quyền, ca, kho, in ấn, sao lưu, đa ngôn ngữ, launcher Windows, Docker.
- Quy đổi đơn vị nhiều cấp có hệ số lẻ; giá theo đơn vị bán; tồn quy về đơn vị gốc.
- Giá theo nhóm khách: lẻ, thợ/đội thi công, đại lý.
- Đơn giao hàng: giữ tồn, phiếu giao nhiều chuyến, xe, tài xế, phí km/chuyến, bốc xếp, ký nhận, lãi chuyến.
- Trả hàng, hủy phần chưa giao; hoàn tiền hoặc trừ công nợ.
- Công nợ khách theo công trình, hạn thanh toán, chặn bán khi quá hạn/vượt hạn mức, đối chiếu công nợ.
- Công nợ nhà cung cấp, trả tiền nhà cung cấp.
- Vai trò mới Thủ kho, Kế toán.
- Sửa lỗi màn kiểm kê kế thừa từ khuôn (so trạng thái 'open' trong khi server dùng 'draft').
