---
name: clone-video-flow
description: Clone/làm lại video drama ngắn (thường tiếng Trung, khung dọc 9:16) thành bản tiếng Việt trên Google Flow — giữ nhân vật, bối cảnh, nhịp; xóa chữ nổi; thoại Việt, tên Việt; tùy chọn Việt hóa bối cảnh, đổi màu, prompt 6 lớp điện ảnh. Dùng khi người dùng gửi video và muốn làm lại sang tiếng Việt bằng Flow/Omni/Veo, hoặc hỏi quy trình clone video, viết prompt Flow theo 6 lớp / 88 mã lệnh.
---

# Clone video sang tiếng Việt bằng Google Flow

Skill gồm 3 tài liệu tham chiếu (cùng thư mục `references/`):

| File | Khi nào đọc |
|---|---|
| `references/co-ban.md` | **Luôn đọc** — quy trình đầy đủ: phân tích ffmpeg, làm sạch ảnh bằng ChatGPT, chuyển ảnh sang Flow, tạo nhân vật, tạo video từng cảnh, tải 1080p, cài đặt, bảng lỗi, checklist |
| `references/6-lop.md` | Khi người dùng chọn **bản 6 lớp điện ảnh** — thay cách lập bảng cảnh và viết prompt |
| `references/88-ma-lenh.md` | Khi viết prompt theo 6 lớp — tra thuật ngữ tiếng Anh của từng mã |

## Điều kiện cần có
- **Playwright MCP** (`@playwright/mcp` với `--extension` qua **Playwright MCP Bridge**, hỗ trợ **Microsoft Edge**, **Chrome**, **Brave**, **Cốc Cốc**, **Vivaldi**, **Opera**, **Chromium** — tự động nhận diện qua `playwright-chromium-launcher.mjs` và bảng token `playwright-browsers.json`), kết nối trực tiếp vào trình duyệt đang chạy nơi người dùng đã đăng nhập **Google Flow** (còn credit) và **ChatGPT** (Plus ổn định hơn Free). Nếu có ≥2 trình duyệt đang live cùng lúc, chạy `--status` và dùng `ask_question` để người dùng chọn trình duyệt trước khi mở tab.
  - *Dự phòng:* nếu Playwright MCP chưa kết nối được, có thể dùng **Chrome DevTools MCP** hoặc **`win-computer-use` MCP** (thao tác GUI Windows trực tiếp trên trình duyệt thật).
- Máy có **ffmpeg / ffprobe** (chạy qua PowerShell trên Windows) để phân tích video.
- Người dùng xác nhận **có quyền sử dụng** video gốc.
- Đọc schema tool của `playwright` MCP (như `browser_tabs`, `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_file_upload`, `browser_evaluate`, `browser_press_key`) trước bước trình duyệt đầu tiên.

## Trình tự làm việc
1. Đọc `references/co-ban.md`.
2. **Bước 1 — Phân tích video gốc:** dùng `ffprobe` / `ffmpeg` tách lưới khung hình 2 fps và dải phụ đề 4 fps, xem ảnh bằng `read_file` để bóc thoại, hành động, overlay và các mốc cắt cảnh.
3. **Bước 2a — Hỏi thông số đầu vào một lượt** (dùng `ask_question` cho các lựa chọn trắc nghiệm + hỏi text cho tên/sản phẩm):
   - Tên nhân vật Việt, giữ hay bỏ lời kể, sản phẩm/sách thay thế (nếu có), xác nhận quyền sử dụng video gốc.
   - **Kiểu quy trình:** Cơ bản / **6 lớp điện ảnh** (nâng chất hình ảnh, có bảng mã lệnh). Nếu chọn 6 lớp → đọc thêm `references/6-lop.md` và `references/88-ma-lenh.md`.
   - **B. Bối cảnh:** B1 giữ nguyên / B2 Việt hóa (đồng phục, trang phục, nhà, phố, đồ vật).
   - **C. Màu sắc:** C1 giữ gốc / C2 tươi sáng / C3 u tối / C4 theo từng cảnh.
4. **Bước 2b — Lập & DUYỆT KỊCH BẢN (Cổng dừng bắt buộc):**
   - Lập **Bảng kịch bản & phân cảnh hoàn chỉnh** (thời gian, cảnh 4–9s, người nói, thoại Việt đã ráp tên nhân vật, lời dẫn trên màn hình + chữ tô màu, ước tính credit; kèm 6 lớp + mã lệnh nếu chọn quy trình 6 lớp).
   - Gửi toàn bộ bảng kịch bản cho người dùng xem và dùng `ask_question` (hoặc chờ phản hồi) để **duyệt kịch bản** trước khi sang bước tách ảnh/ChatGPT/Flow. **Chưa có xác nhận duyệt kịch bản thì KHÔNG thực hiện bước làm ảnh hay tạo video.**
5. Làm ảnh khung, mockup, nhân vật theo tài liệu (nếu chọn B2 hoặc C2/C3/C4, gửi ảnh khung đầu tiên cho người dùng duyệt trước khi làm hàng loạt).
6. **A. Model — cổng dừng bắt buộc trước khi tạo cảnh đầu tiên:** mở cài đặt Flow, đọc danh sách model + credit thật, đưa cho người dùng chọn qua `ask_question`. Chưa có câu trả lời thì **không bấm gửi**.
7. Tạo **từng cảnh một**, kiểm tra cài đặt trước mỗi lần, prompt **một dòng** (xuống dòng = Enter = gửi nhiều lần, tốn credit).
8. Hoàn thiện: người dùng nghe thử (đặc biệt ở cảnh thoại đầu tiên), làm lại cảnh lỗi, đổi tên `"Cảnh N - …"`, tải 1080p từng video.

## Quy tắc cứng
- **Bắt buộc duyệt kịch bản trước khi làm ảnh/tạo video** (Bước 2b) và **bắt buộc hỏi chọn Model trước khi tạo cảnh 1** (Bước 6).
- Không sửa trực tiếp video upload có nhân vật học sinh (bộ lọc vị thành niên) — tạo lại từ ảnh khung + nhân vật.
- Không xóa hình mờ / SynthID của Flow.
- Không yêu cầu chữ trong video; lời dẫn trên màn hình đưa cho người dùng để chèn khi dựng.
- Flow không hiểu mã `/lệnh` — chỉ dán thuật ngữ tiếng Anh.
- Báo trước ước tính credit; không tạo nhiều cảnh cùng lúc.
- Thông tin Flow (model, credit, tên nút) trong tài liệu đúng tại 11/2026 — luôn kiểm tra lại trên giao diện thật; nếu khác, làm theo giao diện và báo người dùng.
