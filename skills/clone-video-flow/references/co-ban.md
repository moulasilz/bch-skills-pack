# Quy trình cơ bản — clone video Trung → Việt trên Google Flow

> Bản nâng cao kết hợp công thức 6 lớp + 88 mã lệnh: `6-lop.md` (cùng thư mục).
> Thông tin về Flow (model, credit, tên nút, ngày ngừng model) đúng tại **11/2026** — luôn kiểm tra lại trên giao diện Flow trước khi làm.

> Đúc kết từ 2 video thử nghiệm: "Vy yêu đương" (26,5s → 4 cảnh) và "Ngân bỏ học" (37s → 7 cảnh, có mockup sách). Tên nhân vật/số liệu trong tài liệu chỉ là ví dụ.
> Antigravity điều khiển trình duyệt nhân Chromium đang mở của người dùng (Microsoft Edge, Chrome, Brave, Cốc Cốc, Vivaldi, Opera, Chromium) qua **Playwright MCP** (`@playwright/mcp` `--extension` + **Playwright MCP Bridge**); có thể dự phòng bằng **Chrome DevTools MCP** hoặc **`win-computer-use` MCP**.

---

## 1. Mục tiêu và đầu ra

**Mục tiêu:** Tạo lại một video drama ngắn tiếng Trung (khung dọc 9:16) thành phiên bản **tiếng Việt**, giữ nhân vật, bối cảnh, bố cục và nhịp truyện giống bản gốc nhất có thể, đồng thời:
- Xóa toàn bộ chữ nổi: phụ đề, tiêu đề, lời dẫn, dòng cảnh báo, chữ mờ ở góc, họa tiết trang trí (sao, cành hoa, bánh trung thu, bướm…).
- Đổi tên nhân vật sang tên Việt (ví dụ: 小雨 → Vy, 小婷 → Linh/Ngân).
- Bỏ lời kể (narrator) nếu người dùng yêu cầu, chỉ giữ thoại nhân vật.
- Thay sản phẩm/sách Trung Quốc bằng sản phẩm Việt (ví dụ sách "66 bức thư cha mẹ gửi cho con trên hành trình học tập").

**Đầu ra:**
- Một dự án Flow chứa: ảnh khung đã làm sạch (đặt tên K1…K7), mockup sản phẩm, nhân vật (ingredients), và các cảnh video đã tạo (mỗi cảnh 4–9 giây, có thoại tiếng Việt, âm thanh gốc Omni).
- Video từng cảnh được **đổi tên theo thứ tự** ("Cảnh 1 - …") và **tải 1080p** (upscale).
- Kịch bản tiếng Việt dạng bảng (thời gian – cảnh – ai nói – lời thoại) + lời dẫn trên màn hình (đánh dấu phần chữ tô màu) để chèn lại khi dựng.

---

## 2. Công cụ / phần mềm cần có

| Công cụ | Vai trò |
|---|---|
| **Playwright MCP** (`--extension`, qua `playwright-chromium-launcher.mjs`) | Tự nhận diện trình duyệt nhân Chromium đang chạy (Edge, Chrome, Brave, Cốc Cốc, Vivaldi, Opera, Chromium) có **Playwright MCP Bridge**, điều khiển tab Flow & ChatGPT qua `browser_tabs`, `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_file_upload`, `browser_evaluate`, `browser_press_key` |
| **`win-computer-use` MCP** (dự phòng) | Thao tác GUI Windows trực tiếp khi Playwright Extension gặp trục trặc hoặc cần xử lý hộp thoại hệ điều hành |
| **Google Flow** (flow.google.com) – model **Omni 1.2 Flash** | Tạo nhân vật, tạo video từ ingredients, sửa ảnh (Nano Banana 2.1, 0 credit), upscale/tải 1080p |
| **ChatGPT** (tài khoản Plus ổn định hơn Free) | Xóa chữ/họa tiết trên khung hình, tách mockup sách, thay bìa sách trong khung — ảnh không dính hình mờ Flow |
| **ffmpeg / ffprobe** (trên Windows PowerShell) | Đọc thông số video, tách khung hình, ghép lưới xem nhanh, cắt dải phụ đề, dò điểm chuyển cảnh, cắt đoạn ≤15s |
| `88-ma-lenh.md` (cùng thư mục) | Công thức prompt 6 lớp (lưu ý: Flow không hiểu mã `/lệnh`, chỉ phần mô tả tiếng Anh có tác dụng) |

Nếu máy không có Whisper/faster-whisper (không chép lời từ âm thanh được) → lấy lời thoại từ **phụ đề cứng trên hình** (xem ảnh PNG bằng `read_file`). Nếu có, có thể chép lời từ âm thanh rồi đối chiếu với phụ đề.

---

## 3. Các bước thực hiện (theo thứ tự)

### Bước 0 — Kết nối trình duyệt (Chromium-based)
1. Người dùng mở sẵn trình duyệt nhân Chromium (Microsoft Edge, Chrome, Brave, Cốc Cốc, Vivaldi, Opera…) có cài extension **Playwright MCP Bridge** (`mmlmfjhmonkocbjadbfplnigmagldckm`) và đã đăng nhập sẵn **Google Flow** + **ChatGPT**.
   - Các token được lưu theo từng trình duyệt/profile trong `%USERPROFILE%\.gemini\config\playwright-browsers.json`.
2. Trước khi gọi `browser_tabs` lần đầu, kiểm tra các trình duyệt đang live:
   ```powershell
   & "C:\Program Files\nodejs\node.exe" "%USERPROFILE%\.gemini\config\playwright-chromium-launcher.mjs" --status
   ```
   - Nếu `needsUserChoice` là `true` (có ≥2 trình duyệt/profile đang mở cùng lúc), dùng `ask_question` hỏi người dùng chọn trình duyệt nào rồi chạy `--select <id>` trước khi gọi `browser_tabs`:
     ```powershell
     & "C:\Program Files\nodejs\node.exe" "%USERPROFILE%\.gemini\config\playwright-chromium-launcher.mjs" --select "<id>"
     ```
   - Nếu chỉ có 1 trình duyệt đang live, launcher tự dùng trình duyệt đó + đúng token của nó.
3. Agent kiểm tra kết nối bằng `browser_tabs` (`action: "list"`).
4. Nếu chưa có tab Flow / ChatGPT trong tab group của Playwright, dùng `browser_tabs` (`action: "new"`, `url: "https://flow.google.com"` / `"https://chatgpt.com"`) hoặc `browser_navigate` để mở (tận dụng nguyên cookie đăng nhập sẵn của profile).

### Bước 1 — Phân tích video gốc (ffmpeg trên PowerShell)
```powershell
$F = "D:\duong\dan\toi\video.mp4"
$WorkDir = "%USERPROFILE%\.gemini\antigravity\scratch\clone-video-work"
New-Item -ItemType Directory -Force -Path $WorkDir | Out-Null
Set-Location $WorkDir

ffprobe -v error -show_entries "format=duration:stream=codec_type,width,height,r_frame_rate" -of compact $F

# Lưới khung hình 2 fps có timestamp (xem cảnh + phụ đề)
ffmpeg -y -v error -i $F -vf "fps=2,scale=270:-1,drawtext=text='%{pts\:hms}':x=5:y=440:fontsize=18:fontcolor=yellow:box=1:boxcolor=black" t_%03d.png
ffmpeg -y -v error -i t_%03d.png -vf "tile=9x3" sheet_%d.png

# Dải phụ đề 4 fps để chép lời chính xác theo thời gian (chỉnh crop theo vị trí sub)
ffmpeg -y -v error -i $F -vf "fps=4,crop=1080:100:0:1375,scale=540:-1,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow" sub_%03d.png
ffmpeg -y -v error -i sub_%03d.png -vf "tile=2x35" subs.png

# Dò điểm chuyển cảnh
ffmpeg -i $F -vf "select='gt(scene,0.12)',showinfo" -an -f null - 2>&1 | Select-String -Pattern "pts_time:[0-9.]+" | ForEach-Object { $_.Matches.Value }

# Crop vùng chữ để xem phần tô màu (vàng/trắng)
ffmpeg -y -v error -ss 1.0 -i $F -frames:v 1 -vf "crop=1080:420:0:1150" n1.png
```
Dùng `read_file` mở `sheet_*.png`, `subs.png`, `n1.png` để đọc trực tiếp nội dung hình ảnh.
Đầu ra bước này: bản chép lời gốc, danh sách overlay cần xóa, danh sách lời dẫn + phần chữ tô màu, các mốc cắt cảnh.

### Bước 2 — Chốt thông số & DUYỆT KỊCH BẢN (Cổng dừng bắt buộc)
1. **Bước 2a — Hỏi thông số đầu vào một lượt** (dùng `ask_question` cho các lựa chọn + hỏi text cho tên/sản phẩm):
   - **Tên nhân vật Việt**, **giữ hay bỏ lời kể (narrator)**, **sản phẩm/sách thay thế** (nếu có), xác nhận **quyền sử dụng video gốc**.
   - **Kiểu quy trình:** Cơ bản / **6 lớp điện ảnh** (nếu chọn 6 lớp → đọc `6-lop.md` và `88-ma-lenh.md`).
   - **Lựa chọn B (Bối cảnh)** và **Lựa chọn C (Màu sắc)** bên dưới.
2. **Bước 2b — Lập bảng kịch bản hoàn chỉnh & DUYỆT KỊCH BẢN (BẮT BUỘC):**
   - Dịch thoại tiếng Việt, giữ độ dài câu gần bản gốc; ráp **tên nhân vật Việt** đã chốt; bỏ/giữ lời kể đúng lựa chọn.
   - Gộp cảnh hợp lý: mỗi lượt tạo là 1 "phân cảnh" **4–9s**; cảnh có nhiều shot thì gộp và mô tả **HARD CUT** trong prompt (Omni hỗ trợ). Gộp cảnh liên tiếp (vd cảnh 3+4 "Vy") giúp nhân vật đồng bộ hơn.
   - Xuất cho người dùng xem **Bảng kịch bản & phân cảnh hoàn chỉnh**: `Cảnh | Thời gian (s) | Số shot | Nhân vật nói | Thoại tiếng Việt | Hành động / Lời dẫn màn hình (tô màu) | Ước tính credit (≈3/s ở 720p)` (nếu chọn 6 lớp thì kèm thêm block **6 lớp + mã lệnh**).
   - **BẮT BUỘC hỏi duyệt kịch bản trước khi sang Bước 3** (vd qua `ask_question`: *"Duyệt kịch bản để bắt đầu tách & làm sạch ảnh"* / *"Cần chỉnh sửa kịch bản"*). **Chưa có xác nhận duyệt kịch bản thì KHÔNG chạy ChatGPT làm ảnh hay thao tác Flow.**

#### Lựa chọn A — Model tạo video
**Bắt buộc hỏi người dùng chọn model trước khi tạo video** (xem cách hỏi ở Bước 8, mục 0). Mở bảng cài đặt Flow → mục model để lấy danh sách đang có thật (tài khoản/khu vực khác nhau có thể khác nhau), rồi đưa danh sách đó cho người dùng chọn. Nếu Flow chỉ có 1 model, vẫn báo tên model + credit/giây và chờ người dùng xác nhận "tạo" mới bấm gửi.

| Lựa chọn | Khi nào chọn | Lưu ý |
|---|---|---|
| **Omni 1.2 Flash** (mặc định, khuyên dùng) | Hầu hết trường hợp; đã thử thực tế ổn định | ≈3 credit/giây ở 720p; thoại tiếng Việt + khẩu hình ổn |
| **Omni 1.1** | Khi người dùng muốn so sánh chất lượng, hoặc 1.2 liên tục lỗi/từ chối một cảnh | Thông báo trong Flow cho biết sẽ ngừng ngày 5/12 → không dùng cho dự án kéo dài sau ngày này; xem credit thực tế trong bảng cài đặt trước khi tạo |
| Model khác (Veo 3.1 Fast/Quality…) nếu còn hiện | Chỉ khi người dùng yêu cầu | Cũng nằm trong danh sách sắp ngừng |

Quy tắc:
- **Dùng một model cho cả video** để nhân vật, màu và giọng đồng nhất. Nếu buộc phải đổi model cho 1 cảnh, báo người dùng.
- Muốn so sánh: tạo **cùng một cảnh ngắn (4s, 360p hoặc 720p)** bằng cả hai model, người dùng nghe/xem rồi chốt — không tạo cả video bằng hai model.
- Ghi model đã chọn vào bảng cảnh gửi người dùng.

#### Lựa chọn B — Bối cảnh: giữ nguyên hay Việt hóa
| Lựa chọn | Mô tả | Ảnh hưởng quy trình |
|---|---|---|
| **B1. Giữ nguyên bối cảnh gốc** | Giống bản gốc tuyệt đối, chỉ xóa chữ, đổi thoại và tên | Bước 5 chỉ xóa chữ/họa tiết (như đã làm với "Vy" và "Ngân") |
| **B2. Việt hóa bối cảnh** | Đổi đồng phục, trang phục, nhà cửa, đường phố, đồ vật sang kiểu Việt Nam; giữ nguyên gương mặt, bố cục, góc máy, hành động | Bước 5 thêm phần "đổi sang Việt Nam"; Bước 7 mô tả nhân vật theo trang phục mới; Bước 8 prompt thêm câu bối cảnh Việt Nam |

Nếu chọn B2, hỏi thêm mức độ (cho chọn nhiều):
- **Trang phục học sinh** — chọn kiểu: THPT nữ áo dài trắng / áo sơ mi trắng + chân váy hoặc quần xanh đậm; nam áo sơ mi trắng + quần tây xanh đậm; THCS/tiểu học có khăn quàng đỏ; hoặc áo khoác đồng phục thể dục kiểu Việt. Huy hiệu/bảng tên **không có chữ** (Omni và ChatGPT viết chữ Việt dễ sai).
- **Trang phục người lớn** — bố mẹ mặc đồ thường ngày kiểu Việt (áo sơ mi, áo thun, đồ bộ ở nhà).
- **Bối cảnh trong nhà** — nhà phố/căn hộ Việt: gạch men sáng, cửa sắt/cửa gỗ, bàn học gỗ, quạt trần, kệ sách, bàn thờ nhỏ (tùy cảnh). Bỏ câu đối, đèn lồng, chữ Hán.
- **Đường phố/trường học** — xe máy, vỉa hè, cây xanh, hàng rong, cổng trường kiểu Việt, sân trường có cờ đỏ sao vàng (tùy cảnh). Biển hiệu để **mờ/không đọc được chữ**.
- **Đồ vật** — sách vở, điện thoại, đồ ăn kiểu Việt (vd bánh trung thu → bánh nướng Việt, trà sữa…).

Lưu ý B2:
- Việt hóa thì **gương mặt, kiểu tóc, vóc dáng, vị trí nhân vật, góc máy** phải giữ nguyên để vẫn bám nhịp bản gốc.
- Đồng phục đã chọn phải **giống hệt ở mọi khung** — làm khung đầu tiên trước, người dùng duyệt, rồi dùng nó làm tham chiếu cho các khung sau.
- Nhân vật học sinh vẫn có thể bị bộ lọc vị thành niên; tạo từ ảnh (không sửa video) như quy trình chính.

#### Lựa chọn C — Màu sắc video
| Lựa chọn | Mô tả | Câu thêm vào prompt Flow (Bước 8) |
|---|---|---|
| **C1. Giữ như bản gốc** (mặc định) | Bám đúng màu, độ sáng, ánh sáng của khung gốc | `Match the exact color grading, brightness and lighting of the first image.` |
| **C2. Tươi sáng hơn** | Hợp cảnh vui, ấm áp, kết có hậu: sáng hơn, màu ấm, bão hòa vừa, bóng mềm | `Bright, warm and cheerful color grading: higher exposure, soft warm sunlight, gently saturated natural colors, soft shadows, clean airy look.` |
| **C3. U tối hơn** | Hợp cảnh buồn, căng thẳng, cãi vã: tối hơn, màu lạnh, giảm bão hòa, tương phản cao | `Darker, moody color grading: lower exposure, cool desaturated tones, deeper shadows, higher contrast, dim low-key lighting, melancholic atmosphere.` |
| **C4. Theo từng cảnh** | Đầu video sáng, cao trào tối, kết sáng lại (theo diễn biến cảm xúc) | Ghi C1/C2/C3 cho từng dòng trong bảng cảnh, dùng câu tương ứng |

Quy tắc C:
- **Đổi màu ngay từ ảnh khung (Bước 5)**, không chỉ trong prompt video — Omni bám màu ảnh tham chiếu rất mạnh, prompt ngược màu ảnh sẽ cho kết quả lẫn lộn.
- Giữ cùng một mức màu cho mọi cảnh liên tiếp trong cùng bối cảnh (trừ khi chọn C4) để không bị "nhảy màu" khi ghép.
- Khi đổi màu, vẫn giữ màu da tự nhiên và màu đồng phục/sản phẩm đúng như đã chọn.
- Có thể làm thử 1 khung bằng màu mới cho người dùng duyệt trước khi làm hết.
- Muốn chỉnh tinh hơn sau khi tải về: có thể chỉnh màu bằng ffmpeg (vd `eq=brightness=0.05:saturation=1.15` cho sáng hơn, `eq=brightness=-0.05:saturation=0.8,colorbalance=bs=0.08` cho u tối) hoặc trong phần mềm dựng.

### Bước 3 — Tách khung hình chính (PowerShell)
```powershell
New-Item -ItemType Directory -Force -Path kf | Out-Null
$times = @("0.6", "5.0", "9.0", "14.0") # thay bằng các mốc giây chọn từ lưới khung
for ($i = 0; $i -lt $times.Count; $i++) {
  $t = $times[$i]
  $out = "kf/f{0:D2}_{1}.jpg" -f ($i + 1), $t
  ffmpeg -y -v error -ss $t -i $F -frames:v 1 -q:v 2 $out
}
```
Chọn: 1 khung mở đầu cho mỗi phân cảnh + khung rõ mặt cho từng nhân vật.

### Bước 4 — (Nếu có sản phẩm) Tách mockup từ link ảnh/GIF
1. Mở link ảnh trong tab trình duyệt (`browser_navigate`).
2. Crop bằng canvas JS qua `browser_evaluate` (có thể đưa vào clipboard hoặc trả về dataURL/lưu thẳng thành file PNG để upload trực tiếp):
```js
() => new Promise(async (resolve) => {
  const im = document.images[0];
  const sx = 150, sy = 630, sw = 570, sh = 867; // VÍ DỤ — đo lại toạ độ vùng sản phẩm theo naturalWidth/Height của ảnh mới
  const c = document.createElement('canvas'); c.width = sw; c.height = sh;
  c.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, sw, sh);
  const png = await new Promise(ok => c.toBlob(ok, 'image/png'));
  try {
    await navigator.clipboard.write([new ClipboardItem({'image/png': png})]);
    resolve('copied');
  } catch (e) {
    resolve(c.toDataURL('image/png')); // fallback: lưu thành file rồi dùng browser_file_upload
  }
})
```
3. Dán (`browser_press_key` `Control+v`) hoặc upload file ảnh đã crop (`browser_file_upload`) vào ChatGPT, prompt:
> Edit this image: isolate ONLY the standing hardcover book (the 3D book mockup) and place it on a plain pure white background, upright, centered, with a soft natural shadow, vertical 9:16 canvas. Remove everything that is not part of the book (… overlapping elements, poster background). Keep the book cover design, illustration, colors and all Vietnamese text exactly identical and sharp ("…tên sách…"). Restore any hidden corner so it matches the rest of the cover.
4. Zoom/chụp kiểm tra chữ trên bìa không bị méo.

### Bước 5 — Làm sạch khung hình bằng ChatGPT
- Upload từng khung vào **cùng một chat** (`browser_file_upload` vào nút/input "Attach photos", lấy `ref` từ `browser_snapshot`). Nếu hiện hộp "File added to chat only" → bấm ✕ rồi gõ lại prompt.
- Prompt lần đầu (đặt luật chung):
> New task, same rules for every image I send next: remove ALL text overlays (yellow Chinese subtitles, the faint text in both bottom corners and the two-line Chinese warning text at the bottom center) and fill those areas with the natural background. Keep everything else exactly identical: the same people, faces, hair, clothes, objects, background, lighting, colors and camera framing. Output a vertical 9:16 image at the same composition. Do this image now.
- Các ảnh sau: `Same rules for this image: remove all text overlays, keep everything else identical, vertical 9:16.`
- Ảnh có sản phẩm cần thay:
> Same rules for this image, plus one change: the book the father is holding must become the exact book from the first mockup in this chat ("…"), same size and angle in his hands. Keep everything else identical, vertical 9:16.
- **Nếu chọn B2 (Việt hóa)** — prompt lần đầu thay bằng:
> New task, same rules for every image I send next: (1) remove ALL text overlays and fill with natural background; (2) localize the scene to Vietnam: change the students' uniforms to <kiểu đã chọn, vd: a Vietnamese high-school uniform — white short-sleeve shirt and navy-blue trousers for boys, white áo dài for girls, no logos, no text>, change the adults' clothes to everyday Vietnamese clothing, and restyle the setting as <vd: a typical Vietnamese townhouse interior with light ceramic floor tiles, wooden study desk, ceiling fan / a Vietnamese street with motorbikes, sidewalk trees and small shops whose signs are blurred and unreadable>. Remove any Chinese characters, couplets or lanterns. Keep EXACTLY the same people, faces, hairstyles, body poses, positions, camera angle, framing, lighting and mood. Output a vertical 9:16 image. Do this image now.
- Ảnh sau (B2): `Same rules for this image: remove text, localize to Vietnam with the exact same uniform and style as the previous images, keep people, faces, poses and framing identical, vertical 9:16.`
- B2: gửi khung đầu tiên cho người dùng duyệt đồng phục/bối cảnh trước khi làm các khung còn lại.
- **Nếu chọn C2/C3 (đổi màu)** — thêm vào cuối prompt ảnh: `Also regrade the colors: <brighter, warmer, cheerful lighting, softer shadows | darker, cooler, desaturated, moody low-key lighting, deeper shadows>, keeping natural skin tones.` C1 thì thêm `Keep the original colors and lighting exactly.`
- Chờ ~60–70s/ảnh, cuộn xuống cuối để kiểm tra.
- Dự phòng (khi ChatGPT hết lượt ảnh): sửa ảnh ngay trong Flow (Nano Banana 2.1, 0 credit) với prompt tương tự — chấp nhận có ✦ hình mờ nhỏ.

### Bước 6 — Chuyển ảnh ChatGPT → Flow (clipboard hoặc tải xuống + upload)
1. Trong tab ChatGPT, chạy `browser_evaluate` để gom blob ảnh đã tạo (danh sách bị ảo hóa nên phải cuộn để thu thập, rồi lọc trùng theo kích thước blob):
```js
async () => {
  window.__gen = [];
  const sc = [...document.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 500 && getComputedStyle(e).overflowY != 'visible' && e.querySelector('img'));
  const collect = () => document.querySelectorAll('img').forEach(i => { if (i.alt.startsWith('Generated image') && i.naturalWidth > 300 && !window.__gen.includes(i.src)) window.__gen.push(i.src); });
  if (sc) { for (let y = 0; y <= sc.scrollHeight; y += 400) { sc.scrollTop = y; await new Promise(r => setTimeout(r, 350)); collect(); } } else { collect(); }
  const seen = new Set(); window.__blobs = [];
  for (const s of window.__gen) { const b = await fetch(s).then(r => r.blob()); if (!seen.has(b.size)) { seen.add(b.size); window.__blobs.push(b); } }
  window.__cp = async (i) => {
    const bm = await createImageBitmap(window.__blobs[i]);
    const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height;
    c.getContext('2d').drawImage(bm, 0, 0);
    const png = await new Promise(ok => c.toBlob(ok, 'image/png'));
    await Promise.race([
      navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]),
      new Promise((_, rej) => setTimeout(() => rej(new Error('clipboard timeout')), 8000))
    ]);
    return 'copied ' + i;
  };
  return window.__blobs.length;
}
```
2. **Cách 1 (Clipboard):** Lặp cho từng ảnh: **click vào vùng trống trang ChatGPT (để có focus)** → `browser_evaluate` gọi `() => window.__cp(i)` → chuyển tab Flow (`browser_tabs` `select`), click ô prompt → `browser_press_key` `"Control+v"` (ảnh tự tải vào dự án).
   - **Cách 2 (Dự phòng ổn định hơn nếu clipboard timeout):** Trong ChatGPT bấm nút tải xuống từng ảnh sạch (hoặc xuất base64 ra file `kf/clean_K1.png`…), rồi sang tab Flow dùng `browser_file_upload` đưa thẳng lên dự án.
3. Xong thì bấm ✕ trên ô prompt để gỡ các ảnh đính kèm.
4. **Đổi tên từng ảnh** (double-click tiêu đề ở góc trên trái màn hình chi tiết; dùng dải thumbnail phía trên để chuyển ảnh): `K1 - Cong truong xe may`, `K2 - …`, `SACH - 66 buc thu (mockup)`… → về sau tìm trong ô "Tìm kiếm thành phần" rất nhanh.

### Bước 7 — Tạo nhân vật (ingredients)
- Menu **+** → **Tạo nhân vật** → **Thêm từ dự án** → gõ tên ảnh (vd `K3`) → **Thêm nội dung nghe nhìn**.
- Đặt tên (bút chì cạnh tên) + điền "Thông tin nhân vật" (tiếng Anh), mẫu:
> Ngan is a Vietnamese high-school girl, about 17, long straight black hair with soft bangs, wearing a blue and white school tracksuit jacket. Sweet and emotional, stubborn when upset, cries easily. Speaks Vietnamese in a soft young voice.
- Ảnh có nhiều người → ghi rõ "the woman standing in the center of this image", "the boy on the left in this image".
- B2: mô tả trang phục **mới** (vd "wearing a white Vietnamese áo dài school uniform"), không mô tả đồng phục gốc.
- Bấm **Xong**. Không cần chọn giọng (giọng thư viện thiên tiếng Anh).

### Bước 8 — Tạo video từng phân cảnh (mỗi lần 1 cảnh)
0. **Hỏi chọn model trước khi tạo (bắt buộc, trước cảnh đầu tiên):**
   - Mở cài đặt → mục model → đọc danh sách model + số credit hiển thị cho cảnh 1.
   - Hỏi người dùng bằng `ask_question`, ví dụ: *"Tạo video bằng model nào? (cảnh 1 dài 6s, 720p)"* — các lựa chọn lấy đúng từ Flow, vd `Omni 1.2 Flash – 18 credit (Khuyên dùng)`, `Omni 1.1 – … credit (ngừng 5/12)`, `Tạo thử cảnh 1 bằng cả hai để so sánh`.
   - **Chưa có câu trả lời thì không bấm gửi.** Nếu người dùng không có mặt (chạy tự động), dừng ở bước này, báo danh sách model và chờ.
   - Model đã chọn áp dụng cho mọi cảnh còn lại; chỉ hỏi lại khi người dùng muốn đổi, khi model đó lỗi/từ chối một cảnh, hoặc khi model đó biến mất khỏi danh sách.
1. Mở cài đặt (nút "Video · 720p · …" cạnh nút gửi) → **kiểm tra**: Video · Thành phần · 9:16 · **model người dùng vừa chọn** · 720p · Độ dài theo cảnh · x1. Chỉnh độ dài: click núm thanh trượt rồi dùng phím `ArrowLeft` / `ArrowRight` qua `browser_press_key` (mỗi bước 1 giây). Xem số credit ở cuối bảng.
2. **+ (Thêm thành phần)** → ô "Tìm kiếm thành phần" gõ tên (`browser_snapshot` lấy `ref`, rồi `browser_type`) → chọn → **Thêm vào câu lệnh**. Thứ tự: ảnh khung mở đầu trước, ảnh tham chiếu shot sau/sản phẩm, rồi các nhân vật (tối đa 6 ảnh).
3. Gõ prompt **trên một dòng duy nhất** (không xuống dòng!), rồi bấm nút gửi **một lần**.
4. Chờ ~60–80s đến khi thẻ video đầu danh sách có nút ▶, mới làm cảnh tiếp.

**Mẫu prompt – 1 shot liền:**
> Use the first image as the exact opening frame and setting: <bối cảnh>. The girl is <Tên> and the woman is her mother (use the two character references for their faces and clothes). Single continuous shot, same camera angle and framing as the first image, slow subtle push-in, cinematic, realistic, <ánh sáng>, vertical 9:16. 0-1.5s: <hành động>. 1.5-3.5s: <Tên> turns to her mother and says casually in Vietnamese: "<thoại>" 3.5-4.5s: the mother asks gently in Vietnamese: "<thoại>" … Audio: only the characters' natural Vietnamese voices with accurate lip-sync, soft quiet room ambience. No narrator, no background music. No text, no subtitles, no captions on screen.

**Mẫu prompt – nhiều shot có cắt:**
> Short drama scene in 3 shots with hard cuts, <bối cảnh>, cinematic, realistic, vertical 9:16. Use the first image as the exact opening frame and setting, and the second image for the look of shot 3. <Nhân vật = character references, keep identical in every shot>. SHOT 1 (0-2.5s): … says in Vietnamese: "…" HARD CUT. SHOT 2 (2.5-4.5s): … HARD CUT. SHOT 3 (4.5-9s): … Audio: … No text, no subtitles, no captions on screen.

**Nếu chọn B2:** thêm câu "The setting is in Vietnam: <bối cảnh>; the students wear <đồng phục đã chọn> exactly as in the reference images; any shop signs or background text are blurred and unreadable." và "no Chinese characters anywhere".

**Có sản phẩm:** thêm câu "The second image is the exact book (…) and must look identical whenever it appears" và "No subtitles or captions on screen; the only text allowed is the printed text on the book cover." + một shot insert cận bìa sách.

**Gộp 2 cảnh liên tiếp bị lệch (vd cảnh 3+4 "Vy"):** một shot 9s liền, "no cuts", máy quay "smoothly arcs around behind <A>'s shoulder" để chuyển sang góc của khung thứ hai; ghi rõ vị trí trái/phải của nhân vật theo bản gốc.

### Bước 9 — Hoàn thiện
1. Người dùng nghe thử giọng/khẩu hình (agent không nghe được audio) → làm lại riêng cảnh lỗi.
2. Mở từng video → double-click tiêu đề → đặt tên `Cảnh N - <mô tả>`.
3. Nút tải xuống → **1080p (Đã tăng độ phân giải)**. Làm **từng video một**, chờ thông báo "Đã tăng độ phân giải và tải video xuống!" rồi mới sang video khác.
4. Gửi người dùng: bảng cảnh, tổng thời lượng/credit, lời dẫn trên màn hình (có đánh dấu phần tô màu) để chèn khi dựng.

---

## 4. Cài đặt quan trọng

| Hạng mục | Giá trị |
|---|---|
| Video gốc | 1080×1920, 30 fps, H.264 + AAC 44,1 kHz stereo |
| Tỉ lệ khung Flow | **9:16** |
| Model | Theo **Lựa chọn A**: mặc định **Omni 1.2 Flash**; Omni 1.1 nếu người dùng chọn (Omni 1.1, Veo 3.1 Fast/Quality sẽ ngừng 5/12). Một model cho cả video |
| Bối cảnh | Theo **Lựa chọn B**: B1 giữ nguyên / B2 Việt hóa (đồng phục, trang phục, nhà, phố, đồ vật) |
| Màu sắc | Theo **Lựa chọn C**: C1 giữ gốc / C2 tươi sáng / C3 u tối / C4 theo từng cảnh — áp dụng từ ảnh khung + prompt video |
| Chế độ | Video → **Thành phần** (Ingredients) |
| Độ phân giải tạo | **720p** (360p rẻ hơn ~3 lần, dùng để thử) |
| Độ dài/lượt | 3–15s (mặc định 10s); kéo dài nối đuôi tối đa 30s |
| Số kết quả | **x1** |
| Chi phí tham khảo | 720p ≈ **3 credit/giây** (4s=12, 5s=15, 6s=18, 7s=21, 9s=27); 360p 8s = 8; sửa ảnh Nano Banana & tạo nhân vật = 0 |
| Tham chiếu | Tối đa 6 ảnh/lượt; ảnh nhân vật nên rõ mặt, nền đơn giản |
| Tải về | 1080p upscale (4K cần nâng cấp gói) |
| Hình mờ | Việt Nam bắt buộc hình mờ hiển thị (trừ gói AI Ultra 20x) + SynthID ẩn — không xóa |
| Cắt đoạn để upload (nếu cần) | `ffmpeg -ss <a> -i $F -t <dài> -c:v libx264 -preset veryfast -b:v 2400k -maxrate 2600k -bufsize 2600k -c:a aac -b:a 128k upN.mp4` |

---

## 5. Lỗi đã gặp và cách sửa

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| Playwright báo `Extension not found` ở Chrome | Extension đang cài ở Edge hoặc trình duyệt Chromium khác (Brave, Cốc Cốc, Vivaldi…) | Dùng `playwright-chromium-launcher.mjs` (tự dò Edge/Chrome/Brave/Cốc Cốc/Vivaldi/Opera) hoặc đặt `PLAYWRIGHT_BROWSER` trong `mcp_config.json`; dự phòng `win-computer-use` |
| Flow "Rất tiếc, không tạo được video này" khi **sửa video upload** | Bộ lọc an toàn với nhân vật trông như học sinh/vị thành niên (cả khi chỉ xóa chữ) | Bỏ hướng sửa video; chuyển sang **tạo lại từ khung hình + nhân vật** |
| Hộp "Quyền sử dụng video này" khi upload | Cam kết pháp lý | Người dùng tự bấm "Tôi đồng ý" |
| Bấm "Tải lên" mở hộp chọn file hệ thống | Native picker | Dùng `browser_file_upload` trực tiếp lên phần tử/nút upload; nếu cần mở hộp thoại Windows thì dùng `win-computer-use` |
| **Prompt bị gửi 5 lần, tốn credit** | Ký tự xuống dòng = Enter = Gửi | **Viết prompt 1 dòng**, bấm nút gửi 1 lần |
| "Hạn mức sử dụng của bạn đã hết" | Quota tài khoản | Đổi tài khoản Flow có credit / chờ; kiểm tra credit ở avatar |
| ChatGPT "You're out of images" | Gói Free hết lượt ảnh | Dùng tài khoản Plus, hoặc người dùng tự tạo ảnh rồi agent chuyển sang Flow |
| "File added to chat only / storage full" | Thư viện file ChatGPT đầy | Bấm ✕ đóng thông báo, gõ lại prompt (ảnh vẫn dùng được trong chat) |
| `navigator.clipboard.write` timeout | Tab không có focus | Click vào vùng trống của trang trước khi chạy JS; bọc `Promise.race` timeout 8s, hoặc tải ảnh về máy rồi upload bằng `browser_file_upload` |
| Đếm ảnh ChatGPT sai / trùng | Danh sách tin nhắn ảo hóa, blob URL đổi | Cuộn toàn bộ để thu thập, lọc trùng theo `blob.size` |
| Tab group biến mất sau khi đóng 1 tab | Hành vi của extension | Gọi `browser_tabs` (`action: "list"` / `"new"`) để mở lại URL dự án |
| Nút gửi/ô "+" bấm trượt | Chiều cao viewport đổi (730↔780), ô prompt dịch lên khi có đính kèm | Chụp màn hình / gọi lại `browser_snapshot` để lấy `ref` mới trước khi `browser_click` |
| Ô tìm kiếm thành phần không nhận chữ / lọc bị kẹt ở "Nhân vật" | Panel dịch vị trí, bộ lọc giữ trạng thái | `browser_snapshot` → lấy `ref` "Tìm kiếm thành phần"; bấm lại "Tất cả" |
| Double-click đổi tên dự án lại mở nhầm ảnh | Click trúng thẻ ảnh | Đổi tên ở màn hình trống; kiểm tra lịch sử xem có lỡ gửi lệnh sửa ảnh không |
| Cảnh 3 và 4 không đồng bộ, nhân vật đổi bên | 2 lượt tạo độc lập | **Gộp thành 1 shot liền** 9s, ghi rõ trái/phải, dùng ảnh cảnh 4 làm tham chiếu cho đoạn cuối |
| "Không tăng được độ phân giải!" khi tải 1080p | Lỗi upscale của Flow / gửi nhiều yêu cầu liên tiếp | Thử tối đa 2–3 lần, cách nhau vài phút; tải 720p gốc nếu vẫn lỗi; không upscale song song |
| Không chép được lời từ âm thanh | Không có Whisper | Đọc **phụ đề cứng** bằng dải crop 4 fps qua `read_file` |
| Mã lệnh `/pushin`, `/filmlook`… | Flow không có cú pháp này | Chỉ dùng mô tả tiếng Anh đầy đủ |
| (B2) Đồng phục/bối cảnh khác nhau giữa các khung | ChatGPT tự biến tấu mỗi ảnh | Duyệt khung đầu tiên, các ảnh sau nhắc "exact same uniform as the previous images"; ghi kiểu đồng phục cụ thể trong prompt |
| Chữ tiếng Việt trên màn hình bị lỗi | Omni render chữ không phải tiếng Anh kém | Không yêu cầu chữ trong video; chèn chữ khi dựng |

---

## 6. Checklist chạy lại

**Chuẩn bị**
- [ ] Người dùng xác nhận có quyền dùng video gốc
- [ ] Playwright MCP đã kết nối trình duyệt Chromium đang mở (Edge/Chrome/…); tab Flow (tài khoản còn credit) + ChatGPT (Plus) đã đăng nhập
- [ ] Biết số credit hiện có (avatar Flow)

**Phân tích & Duyệt kịch bản**
- [ ] `ffprobe` thông số; lưới khung 2 fps; dải phụ đề 4 fps; dò điểm cắt cảnh
- [ ] Chốt thông số với người dùng: tên nhân vật Việt, giữ/bỏ lời kể, sản phẩm thay thế, Cơ bản / 6 lớp, Lựa chọn B (bối cảnh), Lựa chọn C (màu sắc)
- [ ] Chia phân cảnh 4–9s (gộp shot bằng HARD CUT), ước tính credit (≈3/giây ở 720p) và xuất **Bảng kịch bản hoàn chỉnh** (thoại Việt + lời dẫn + chữ tô màu)
- [ ] **Cổng duyệt kịch bản:** Người dùng đã xác nhận **duyệt kịch bản** trước khi tách ảnh / gửi ChatGPT

**Ảnh**
- [ ] Tách khung mở đầu mỗi cảnh + khung rõ mặt từng nhân vật
- [ ] (Nếu có) tách mockup sản phẩm, kiểm tra chữ bìa
- [ ] Làm sạch từng khung trong 1 chat ChatGPT; thay sản phẩm trong khung có sản phẩm
- [ ] (B2) Việt hóa khung đầu → người dùng duyệt → làm các khung còn lại cùng đồng phục/bối cảnh
- [ ] (C2/C3/C4) Đổi màu ngay trong ảnh khung; prompt video thêm câu màu tương ứng
- [ ] Chuyển ảnh sạch sang dự án Flow mới (clipboard hoặc `browser_file_upload`); gỡ đính kèm khỏi ô prompt
- [ ] Đổi tên ảnh K1…Kn, SACH…

**Nhân vật**
- [ ] Tạo từng nhân vật từ ảnh sạch, đặt tên, mô tả tiếng Anh (ngoại hình, tính cách, giọng nói tiếng Việt)

**Video**
- [ ] **Cổng chọn Model (trước cảnh 1):** mở cài đặt Flow lấy danh sách + credit thật, hỏi qua `ask_question`, nhận câu trả lời rồi mới tạo

**Video (lặp cho từng cảnh)**
- [ ] Kiểm tra cài đặt: Video · Thành phần · 9:16 · model đã chốt · 720p · độ dài đúng · x1 · số credit
- [ ] Thêm thành phần đúng thứ tự (khung mở đầu → tham chiếu → nhân vật)
- [ ] Prompt **một dòng**, có mốc thời gian, thoại tiếng Việt trong ngoặc kép, mô tả âm thanh, "No text, no subtitles"
- [ ] Bấm gửi **1 lần**, chờ xong mới làm cảnh tiếp
- [ ] Xem nhanh khung hình kết quả; nhờ người dùng nghe giọng ở cảnh thoại đầu tiên trước khi làm tiếp

**Hoàn thiện**
- [ ] Làm lại cảnh lỗi (hoặc gộp cảnh lệch)
- [ ] Đổi tên video "Cảnh N - …"
- [ ] Tải 1080p từng video một; ghi lại video nào lỗi upscale
- [ ] Gửi người dùng: bảng cảnh, tổng thời lượng & credit, lời dẫn trên màn hình để chèn khi dựng
- [ ] Đóng các tab Playwright đã mở (nếu người dùng yêu cầu)
