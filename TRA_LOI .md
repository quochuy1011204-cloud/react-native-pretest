# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A16
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào :
Nội dung văn bản do người dùng nhập vào ô nhập liệu.
Các thao tác của người dùng gồm nhấn nút Lưu và nút Xóa.
Kết quả giao diện cần hiển thị:
Ô nhập nội dung để người dùng nhập văn bản
Nút Lưu để lưu nội dung đã nhập
Nút Xóa để xóa nội dung
Vùng hiển thị kết quả sau khi lưu

### 1.2. Các state và vai trò

State content:Quản lý nội dung văn bản người dùng đang nhập vào ô nhập liệu
State savedContent: Quản lý nội dung đã lưu để hiển thị kết quả trên giao diện

### 1.3. Luồng nhập / Lưu / Xóa

Khi người dùng nhập văn bản, giao diện tiếp nhận nội dung được nhập
Nhấn Lưu, ứng dụng tiếp nhận thao tác, kiểm tra nội dung và loại bỏ khoảng trắng ở đầu và cuối. Nếu nội dung hợp lệ thì lưu lại và hiển thị kết quả. Nếu nội dung rỗng hoặc chỉ chứa khoảng trắng thì giữ nguyên kết quả cũ
nhấn Xóa, ứng dụng xóa nội dung đã nhập và đưa kết quả hiển thị về trạng thái ban đầu là "Chưa lưu nội dung"

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống: Người dùng nhập email và mật khẩu trên giao diện. Khi nhấn nút đăng nhập, màn hình gửi dữ liệu cho phần logic. Logic kiểm tra dữ liệu đầu vào có rỗng hay không. Nếu hợp lệ, lớp dịch vụ sẽ gửi yêu cầu đến máy chủ. Máy chủ trả về kết quả thành công hoặc thất bại. Ứng dụng cập nhật trạng thái rồi giao diện hiển thị thông báo lỗi hoặc chuyển sang màn hình chính
Cách xử lý: Kiểm tra dữ liệu đầu vào, nếu nội dung rỗng hoặc chỉ chứa khoảng trắng thì không thực hiện lưu và giữ nguyên kết quả đã lưu trước đó

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@baidau/baiktr

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Khi người dùng nhấn nút, giao diện sẽ nhận sự kiện và thực hiện xử lý logic. Tuy nhiên, trong đoạn code này, hàm `increase()` được gọi ngay khi component hiển thị thay vì chờ người dùng nhấn nút. Điều này có thể làm giá trị `count` tăng liên tục và khiến giao diện render lặp.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập nội dung chưa có dữ liệu

**Hành động:**

nhập nội dung Quochuy  và nhấn nút Lưu

**Kết quả mong đợi:**

Ứng dụng nhận sự kiện, xử lý dữ liệu và hiển thị nội dung đã lưu

**Kết quả quan sát:**

Giao diện hiển thị “Nội dung đã lưu: Quochuy”

**Kết luận:** Chưa kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập nội dung đang trống, kết quả hiển thị “Chưa lưu nội dung”

**Hành động:**

nhấn nút Lưu khi chưa nhập nội dung

**Kết quả mong đợi:**

Ứng dụng kiểm tra dữ liệu đầu vào. Nếu dữ liệu rỗng thì không lưu và giữ nguyên kết quả cũ.

**Kết quả quan sát:**

Giao diện vẫn hiển thị “Chưa lưu nội dung”, không có nội dung mới được lưu

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập nội dung đang trống, kết quả hiển thị “Chưa lưu nội dung”

**Hành động:**

Người dùng nhấn nút Lưu khi chưa nhập nội dung

**Kết quả mong đợi:**

Ứng dụng kiểm tra dữ liệu đầu vào. Nếu dữ liệu rỗng thì không lưu và giữ nguyên kết quả cũ.

**Kết quả quan sát:**

Giao diện vẫn hiển thị “Chưa lưu nội dung”, không có nội dung mới được lưu

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung “Quochuy”, kết quả hiển thị “Nội dung đã lưu: Quochuy”

**Hành động:**

nhấn nút Xóa

**Kết quả mong đợi:**

Ứng dụng xóa nội dung đang nhập, xóa nội dung đã lưu và cập nhật giao diện về trạng thái ban đầu “Chưa lưu nội dung”

**Kết quả quan sát:**

Ô nhập trống, giao diện hiển thị “Chưa lưu nội dung”

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/quochuy1011204-cloud/React-Native/tree/main/Baiktra
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
