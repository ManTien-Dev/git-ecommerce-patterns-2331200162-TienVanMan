# 📚 SỔ TAY LÝ THUYẾT TOÀN DIỆN DESIGN PATTERNS (LAB 4)

---

## 1. Singleton Pattern (Mẫu Đơn Nhất)
* **Nhóm:** Creational (Khởi tạo).
* **Ý nghĩa:** `Single` = Đơn chiếc, duy nhất một mình.
* **Bản chất:** Đảm bảo một Class chỉ sinh ra **DUY NHẤT 1 đối tượng (instance)** trong suốt toàn bộ vòng đời ứng dụng.
* **Khẩu quyết:** *"Đã có rồi thì lấy ra dùng lại, chưa có thì mới tạo mới rồi cất đi."*
* **Vấn đề giải quyết:** Tránh tạo nhiều đối tượng làm phân mảnh dữ liệu (Ví dụ: Giỏ hàng `CartService` bị rỗng khi chuyển trang, mở quá nhiều kết nối cơ sở dữ liệu `DatabaseConnection`).

---

## 2. Factory Pattern (Mẫu Nhà Máy)
* **Nhóm:** Creational (Khởi tạo).
* **Ý nghĩa:** `Factory` = Nhà máy, xưởng chế tạo.
* **Bản chất:** Giao toàn bộ việc khởi tạo đối tượng phức tạp (`new Book`, `new Electronic`) cho một "nhà máy" duy nhất. Nơi gọi (Client) chỉ cần truyền yêu cầu dạng chữ (`'book'`, `'electronic'`).
* **Khẩu quyết:** *"Khách chỉ cần gọi tên món, việc chế biến nấu nướng giao hết cho nhà bếp lo."*
* **Vấn đề giải quyết:** 
  * Giảm phụ thuộc chặt (Loose Coupling), nơi gọi không cần biết và không cần `import` các class con.
  * Gom toàn bộ `if-else / switch-case` tạo đối tượng về đúng 1 file duy nhất.

---

## 3. Decorator Pattern (Mẫu Trang Trí / Lớp Bọc)
* **Nhóm:** Structural (Cấu trúc).
* **Ý nghĩa:** `Decorate` = Trang trí, đắp thêm đồ, bọc thêm lớp ngoài.
* **Bản chất:** Bổ sung tính năng và hành vi mới cho một đối tượng hiện có tại thời điểm chạy (runtime) bằng cách "bọc" nó bên trong một đối tượng Decorator khác mà **không cần sửa đổi class gốc**.
* **Khẩu quyết:** *"Như búp bê Nga lồng vào nhau: thêm topping trà sữa thì bọc thêm lớp tính tiền và ghi chú, không cần tạo class mới."*
* **Vấn đề giải quyết:** Tránh bùng nổ số lượng class con (Class Explosion) khi có nhiều tùy chọn kết hợp (Gói quà `GiftWrap`, Bảo hành mở rộng `ExtendedWarranty`).

---

## 4. Facade Pattern (Mẫu Mặt Tiền / Đơn Giản Hóa)
* **Nhóm:** Structural (Cấu trúc).
* **Ý nghĩa:** `Facade` = Mặt tiền tòa nhà (tiếng Pháp).
* **Bản chất:** Cung cấp một giao diện (interface) đơn giản, duy nhất để che giấu sự phức tạp của một hệ thống ngầm gồm nhiều dịch vụ bên trong.
* **Khẩu quyết:** *"Như công tắc tổng bật đèn cả phòng: bấm 1 nút là tự động kích hoạt hàng loạt dịch vụ ngầm phía sau."*
* **Vấn đề giải quyết:** Gom các bước phức tạp (`Inventory` $\rightarrow$ `Payment` $\rightarrow$ `Shipping`) vào đúng 1 hàm `checkout.placeOrder()`.

---

## 5. Strategy Pattern (Mẫu Chiến Lược)
* **Nhóm:** Behavioral (Hành vi).
* **Ý nghĩa:** `Strategy` = Chiến lược, phương án xử lý.
* **Bản chất:** Đóng gói từng thuật toán/cách tính toán vào từng class riêng biệt, giúp ta có thể **hoán đổi qua lại linh hoạt** giữa các thuật toán tại thời điểm chạy.
* **Khẩu quyết:** *"Đi học có thể đi bộ, đi xe bus hoặc đi Grab: tùy hoàn cảnh mà đổi phương tiện, đích đến vẫn là trường học."*
* **Vấn đề giải quyết:** Xóa bỏ các khối `if-else` dài ngoằng khi tính toán (Ví dụ: tính phí ship đồng giá `FlatRateStrategy` hay tính theo cân nặng `WeightBasedStrategy`).

---

## 6. Command Pattern (Mẫu Mệnh Lệnh)
* **Nhóm:** Behavioral (Hành vi).
* **Ý nghĩa:** `Command` = Mệnh lệnh, yêu cầu.
* **Bản chất:** Đóng gói toàn bộ một yêu cầu hành động (thao tác, đối tượng nhận, tham số) thành một **đối tượng độc lập** có 2 phương thức: `execute()` (thực thi) và `undo()` (hoàn tác).
* **Khẩu quyết:** *"Mỗi nút bấm là một tờ phiếu yêu cầu: có thể ghi vào hàng đợi, phát lại hoặc bấm nút Ctrl+Z (Undo) để thu hồi."*
* **Vấn đề giải quyết:** Hỗ trợ tính năng Undo/Redo, xếp hàng đợi lệnh (Queue) và ghi nhật ký thao tác (Transaction Log).

---

## 7. Observer Pattern (Mẫu Người Quan Sát / Đăng Ký - Thông Báo)
* **Nhóm:** Behavioral (Hành vi).
* **Ý nghĩa:** `Observer` = Người theo dõi, người quan sát.
* **Bản chất:** Định nghĩa mối quan hệ 1 - Nhiều (Publisher - Subscribers). Khi đối tượng trung tâm (`Subject / OrderTracker`) có sự thay đổi trạng thái, nó sẽ **tự động phát thông báo đến tất cả các bên đã đăng ký lắng nghe** (`Observers / EmailNotifier, DashboardNotifier`).
* **Khẩu quyết:** *"Như nút Đăng ký Kênh (Subscribe) trên YouTube: Idol ra video mới là tất cả chuông thông báo của fan đều tự động reo lên."*
* **Vấn đề giải quyết:** Giúp các dịch vụ tự động đồng bộ trạng thái với nhau mà không cần bên này phải liên tục chạy vòng lặp hỏi thăm bên kia.

---

### 📊 BẢNG TỔNG KẾT 7 MẪU DESIGN PATTERNS (LAB 4)

| STT | Tên Pattern | Phân loại | Câu hỏi then chốt | File trong bài |
| :---: | :--- | :--- | :--- | :--- |
| **2A** | **Singleton** | Creational | *"Có bao nhiêu đối tượng được phép tồn tại?"* | `CartService.js` |
| **2B** | **Factory** | Creational | *"Ai sẽ chịu trách nhiệm tạo ra đối tượng?"* | `ProductFactory.js` |
| **3A** | **Decorator** | Structural | *"Làm sao cộng thêm tính năng mà không sửa class gốc?"* | `ProductDecorator.js` |
| **3B** | **Facade** | Structural | *"Làm sao gom nhiều bước phức tạp thành 1 hàm duy nhất?"* | `CheckoutFacade.js` |
| **4A** | **Strategy** | Behavioral | *"Làm sao hoán đổi linh hoạt các thuật toán khác nhau?"* | `ShippingStrategy.js` |
| **4B** | **Command** | Behavioral | *"Làm sao đóng gói hành động để hỗ trợ Undo/Redo?"* | `Command.js` |
| **4C** | **Observer** | Behavioral | *"Làm sao tự động gửi thông báo khi trạng thái thay đổi?"* | `Observer.js` |
