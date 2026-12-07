# Video Prompt Flow: Hướng Dẫn Soạn Prompt Video Điện Ảnh (88 Mã Lệnh)

Tài liệu này hướng dẫn cấu trúc và tích hợp hệ thống **88 mã lệnh điện ảnh** cho Google Flow / Veo / Sora / Kling, giúp video AI chân thực, bố cục chuẩn điện ảnh và bớt cảm giác "nhựa giả".

> Lưu ý khi dùng với Google Flow: Flow **không hiểu** cú pháp `/mã`. Chỉ dùng mã để ghi chú/trao đổi; trong prompt chỉ dán **thuật ngữ tiếng Anh tương đương** (cột thứ 3 của các bảng dưới).

---

## PHẦN I: CÔNG THỨC & CÁCH TRÌNH BÀY PROMPT ĐIỆN ẢNH

### 1. Công Thức Soạn Prompt Điện Ảnh Chuẩn (The 6-Layer Architecture)

```
[1. Subject & Action] + [2. Environment & Details] + [3. Camera Angle & Framing] + [4. Camera Motion] + [5. Lighting & Atmosphere] + [6. Color Science, Film Look & Optics]
```

1. **Subject & Action (Chủ thể & Hành động):** Ai/cái gì là trung tâm, đang làm gì (nhóm `/sprintmode`, `/unveil`, `/firstlook`, `/weightless`...).
2. **Environment & Atmosphere (Bối cảnh):** Không gian diễn ra ở đâu.
3. **Camera Angle & Framing (Góc máy & Khung hình):** Góc đặt máy, bố cục (`/groundlevel`, `/birdseye`, `/straightdown`, `/thirdgrid`, `/innerframe`, `/tightframe`...).
4. **Camera Motion (Chuyển động máy):** (`/pushin`, `/pullback`, `/followshot`, `/glidecam`, `/hheld`, `/circleshot`...).
5. **Lighting & Mood (Ánh sáng & Tâm trạng):** (`/sunsetglow`, `/duskhour`, `/neonpulse`, `/darkmood`, `/edgelight`, `/spotbeam`, `/lightrays`...).
6. **Film Stock, Color & Optics (Màu phim & Ống kính):** (`/filmlook`, `/orangeteal`, `/amberlook`, `/icylook`, `/crispsubject`, `/blurback`, `/sunflare`, `/timestretch`...).

### 2. Bảng Tóm Tắt 10 Nhóm Mã Lệnh Cốt Lõi

Kết hợp 3–5 mã thuộc các nhóm khác nhau:

* **Nhóm 1 - Góc máy:** `/groundlevel`, `/birdseye`, `/skyview`, `/straightdown`, `/firstperson`, `/secondview`, `/openingshot`, `/focusswap`.
* **Nhóm 2 - Khung hình:** `/fullscene`, `/vastview`, `/closecrop`, `/tightframe`, `/extremeclose`, `/thirdgrid`, `/innerframe`, `/midpoint`, `/allclear`.
* **Nhóm 3 - Chuyển động:** `/pushin`, `/pullback`, `/followshot`, `/circleshot`, `/hheld`, `/glidecam`, `/liftup`, `/settledown`.
* **Nhóm 4 - Hành động:** `/sprintmode`, `/strollmode`, `/spinreveal`, `/unveil`, `/firstlook`, `/lastlook`, `/weightless`, `/dropshot`.
* **Nhóm 5 - Tốc độ & Thời gian:** `/timestretch`, `/fastforward`, `/hypershot`, `/timestop`, `/speedshift`, `/matrixtime`, `/speedblur`.
* **Nhóm 6 - Ánh sáng:** `/sunsetglow`, `/duskhour`, `/neonpulse`, `/darkmood`, `/softbox`, `/edgelight`, `/shadowform`, `/spotbeam`, `/lightrays`, `/glowbehind`, `/nightcity`.
* **Nhóm 7 - Chân dung & Nét:** `/glowskin`, `/softbackdrop`, `/crispsubject`, `/macroeyes`, `/headtotoe`, `/blurback`, `/isolatefocus`, `/gazepoint`, `/coresharp`.
* **Nhóm 8 - Tiêu điểm & Chi tiết:** `/darkedges`, `/layerstack`, `/dropdetail`, `/precisefocus`, `/lightshapes`, `/burstzoom`, `/spinblur`.
* **Nhóm 9 - Màu phim:** `/filmlook`, `/singletone`, `/oldfilm`, `/duotone`, `/grayscale`, `/amberlook`, `/icylook`, `/highcontrast`, `/brightbalance`.
* **Nhóm 10 - Hiệu ứng màu:** `/colorpop`, `/mutedtone`, `/gradeflat`, `/orangeteal`, `/boldcolor`, `/purebw`, `/neonwash`, `/softdots`, `/sunflare`, `/edgefade`, `/rainbowsplit`, `/digitalglitch`.

### 3. Quy Trình Triển Khai Prompt

1. **Phân tích ý đồ đạo diễn:** thể loại và cảm xúc cần truyền tải.
2. **Liệt kê các mã lệnh lựa chọn.**
3. **Viết prompt tiếng Anh hoàn chỉnh (Master Prompt)** bằng thuật ngữ chuyên ngành tương ứng.
4. **Biến thể phụ (nếu cần):** 1–2 phương án về nhịp độ.

### 4. Ví Dụ Mẫu

**Hành động rượt đuổi** — mã: `/groundlevel /followshot /hheld /sprintmode /nightcity /neonpulse /orangeteal /speedblur`
> Low ground-level handheld tracking shot following an undercover agent sprinting across rain-slicked city streets at night. Neon reflections glistening on wet asphalt, dynamic speed blur on fast movements, high-octane kinetic energy, dramatic orange and teal color grading, authentic 35mm cinematic film grain, photorealistic.

**Chân dung thời trang** — mã: `/tightframe /glidecam /firstlook /glowskin /blurback /softbox /filmlook`
> Smooth glidecam tight close-up shot revealing a high-fashion model turning toward the camera with an intense gaze. Natural radiant skin texture, soft diffused studio softbox lighting, creamy shallow depth of field with dreamy bokeh background, high-end commercial aesthetic, elegant warm tone, 35mm cinematic film stock.

---

## PHẦN II: BẢNG TRA CỨU 88 MÃ LỆNH

### 1. Góc máy (Camera Angles)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/groundlevel` | Đặt máy sát đất | `ground-level angle, low-angle shot from the ground looking up, worm's-eye view` | Nhân vật quyền lực, bề thế |
| `/birdseye` | Nhìn từ trên cao | `bird's-eye view, high overhead shot, top-down perspective` | Đơn độc, nhỏ bé, cô lập |
| `/skyview` | Trên cao bao quát | `aerial shot, sweeping panoramic sky view from high altitude` | Giới thiệu vùng đất/thành phố |
| `/straightdown` | Vuông góc từ trên xuống | `god's-eye view, perpendicular straight-down 90-degree overhead angle` | Bố cục hình học phẳng |
| `/firstperson` | Góc nhìn người trong cuộc | `first-person POV, shot from the subject's direct point of view` | Khán giả nhập vai |
| `/secondview` | Khung đối thoại hai người | `over-the-shoulder (OTS) shot, two-shot dialogue framing` | Cảnh nói chuyện hai nhân vật |
| `/openingshot` | Cảnh thiết lập | `establishing shot, cinematic establishing scene setting the environment` | Giới thiệu bối cảnh |
| `/focusswap` | Chuyển điểm chú ý | `rack focus, focus pull shifting attention between foreground and background` | Đổi trọng tâm kịch tính |

### 2. Khung hình (Framing & Composition)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/fullscene` | Toàn cảnh | `wide shot, full scene, environmental establishing wide frame` | Đầy đủ không gian |
| `/vastview` | Toàn cảnh cực rộng | `extreme wide shot, vast vista, epic expansive panorama` | Hùng vĩ, hoành tráng |
| `/closecrop` | Cận cảnh | `close-up shot, tight framing focusing on the subject` | Tập trung chủ thể |
| `/tightframe` | Cận cảnh chi tiết | `tight close-up, intimate crop capturing subtle facial expressions` | Cảm xúc mãnh liệt |
| `/extremeclose` | Siêu cận | `extreme close-up (ECU), macro shot revealing fine textures` | Chi tiết siêu nhỏ |
| `/thirdgrid` | Một phần ba | `rule-of-thirds composition, off-center cinematic balance` | Bố cục vàng |
| `/innerframe` | Khung lồng khung | `frame-within-a-frame, framed through a window/doorway/arch` | Đóng khung chủ thể |
| `/midpoint` | Đặt chính giữa | `center-weighted symmetry, symmetrical center framing` | Ấn tượng thị giác mạnh |
| `/allclear` | Rõ nét toàn cảnh | `deep focus, front-to-back sharp clarity, infinite depth of field` | Mọi chi tiết sắc nét |

### 3. Chuyển động camera (Camera Movement)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/pushin` | Tiến dần vào | `slow push-in, slow dolly forward creeping in on the subject` | Tăng căng thẳng, đào sâu tâm lý |
| `/pullback` | Lùi dần ra | `dolly zoom out, slow pull-back revealing the surroundings` | Hé lộ, mở rộng bối cảnh |
| `/followshot` | Bám theo | `tracking shot, continuous tracking movement following the subject` | Đi cùng nhân vật |
| `/circleshot` | Quay vòng quanh | `360-degree orbital camera rotation circling around the subject` | Tôn vinh nhân vật |
| `/hheld` | Rung máy tự nhiên | `handheld camera motion, subtle organic camera shake, cinéma vérité` | Chân thực, khẩn trương |
| `/glidecam` | Mượt mà | `smooth steadicam glide, silky smooth gimbal camera floating motion` | Sang trọng, bay bổng |
| `/liftup` | Nâng máy lên | `pedestal up, camera ascending vertically upward` | Hé lộ không gian bên trên |
| `/settledown` | Hạ máy xuống | `pedestal down, camera descending vertically downward to subject level` | Thân mật, lắng đọng |

### 4. Hành động (Action & Staging)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/sprintmode` | Giàu năng lượng | `high-energy rapid motion, dynamic athletic sprint action` | Rượt đuổi, thể thao |
| `/strollmode` | Tự nhiên | `casual relaxed stroll, natural organic pacing, leisurely movement` | Đời thường, bình yên |
| `/spinreveal` | Xoay 360 sản phẩm | `seamless turntable spin reveal, rotating showcase from all angles` | Trình diễn sản phẩm |
| `/unveil` | Hé lộ kịch tính | `dramatic slow unveil, curtain rising, emergent reveal from shadow` | Bất ngờ, tò mò |
| `/firstlook` | Xuất hiện mạnh mẽ | `commanding first entrance, dramatic hero introduction reveal` | Màn debut nhân vật |
| `/lastlook` | Kết cảnh cảm xúc | `lingering final look, evocative closing glance, emotional farewell` | Đọng dư âm |
| `/weightless` | Nhẹ như mơ | `weightless floating motion, zero gravity drift, dreamlike buoyancy` | Siêu thực |
| `/dropshot` | Cú rơi gấp | `sudden plunge downward, rapid steep drop camera fall` | Hẫng hụt, sốc |

### 5. Thời gian & Tốc độ (Timing & Speed)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/timestretch` | Làm chậm | `slow-motion, 120fps slow-mo, temporal expansion, cinematic slowdown` | Nhấn mạnh chi tiết |
| `/fastforward` | Tăng tốc | `timelapse, hyper-speed forward motion, clouds and shadows rushing` | Thời gian trôi |
| `/hypershot` | Lao qua không gian | `hyperspeed forward rush, warp speed zoom traversal through space` | Chuyển cảnh ngoạn mục |
| `/timestop` | Đóng băng | `time freeze, temporal standstill, frozen moment in mid-action` | Khoảnh khắc quyết định |
| `/speedshift` | Nhanh sang chậm | `speed ramp, sudden transition from rapid motion to dramatic slow-mo` | Tăng tác động |
| `/matrixtime` | Bullet time | `bullet-time camera effect, rotating view around a frozen subject` | Ấn tượng thị giác |
| `/speedblur` | Thể hiện tốc độ | `streak motion blur, directional speed streaks emphasizing velocity` | Di chuyển chớp nhoáng |

### 6. Ánh sáng (Lighting & Atmosphere)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/sunsetglow` | Giờ vàng ấm | `golden hour lighting, warm honey sunlight, long soft shadows` | Lãng mạn, bình yên |
| `/duskhour` | Chạng vạng | `blue hour twilight, cool ambient dusk sky, deep atmospheric gradient` | Bí ẩn, cô đơn |
| `/neonpulse` | Neon rực rỡ | `pulsing neon lighting, vivid magenta and cyan cyber glow` | Đêm đô thị, cyberpunk |
| `/darkmood` | Tối & tương phản | `chiaroscuro moody lighting, deep dramatic shadows, high key contrast` | Trinh thám, u uất |
| `/softbox` | Studio mềm | `diffused softbox studio lighting, flattering even illumination` | Chân dung, sạch sẽ |
| `/edgelight` | Viền sáng | `sharp rim light, striking backlight accentuating the silhouette edge` | Tách chủ thể khỏi nền |
| `/shadowform` | Silhouette | `stark silhouette against bright backdrop, back-lit shadow outline` | Bí ẩn, tượng trưng |
| `/spotbeam` | Luồng sáng tập trung | `narrow spotlight beam cutting through haze, theatrical key light` | Nổi bật một vật thể |
| `/lightrays` | Tia sáng | `volumetric light rays, god rays streaming through haze and dust` | Thiêng liêng, kỳ vĩ |
| `/glowbehind` | Ngược sáng mơ màng | `dreamy rear back-illumination, glowing ethereal ambient backlight` | Bay bổng, hồi ức |
| `/nightcity` | Thành phố đêm | `cinematic nocturnal city ambience, streetlamp reflections on asphalt` | Đêm đô thị |

### 7. Chân dung & Độ nét (Portraits & Focus)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/glowskin` | Da sáng tự nhiên | `radiant natural skin texture, soft facial glow, hyper-realistic pores` | Da thật, không bệt nhựa |
| `/softbackdrop` | Nền mờ nhẹ | `subtly defocused background, gentle falloff, minimal distraction` | Khử nhiễu hậu cảnh |
| `/crispsubject` | Nét sắc chân dung | `pin-sharp subject delineation, ultra-crisp facial clarity` | Tóc, mắt rõ nét |
| `/macroeyes` | Cận ánh mắt | `extreme macro eye shot, reflections mirrored in iris and pupil` | Cảm xúc sâu |
| `/headtotoe` | Toàn thân | `full-length body shot from head to toe, posture and costume display` | Trang phục, dáng |
| `/blurback` | Xóa phông | `creamy shallow depth of field, heavily blurred background bokeh` | Cô lập chủ thể |
| `/isolatefocus` | Tách hậu cảnh | `optically isolated subject, crisp separation from receding background` | Khẳng định chủ thể |
| `/gazepoint` | Hướng vào mắt | `gaze focus, intense eye contact commanding viewer engagement` | Cuốn hút ánh nhìn |
| `/coresharp` | Sắc trung tâm | `center-weighted sharpness with gentle perimeter optical softness` | Kính vintage |

### 8. Chi tiết & Tiêu điểm (Details & Optics)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/darkedges` | Tối góc | `vignette edges, darkened perimeter drawing eye toward center` | Hướng mắt vào giữa |
| `/layerstack` | Đa tầng | `layered depth composition, multi-plane foreground, midground, background` | Chiều sâu 3D |
| `/dropdetail` | Chi tiết cực nhỏ | `micro-detail focus on raindrops, embers, dust particles, fabric weave` | Tăng chân thực |
| `/precisefocus` | Kiểm soát nét | `surgical focal plane accuracy, razor-thin focal transition` | Lấy nét chính xác |
| `/lightshapes` | Bokeh tạo hình | `custom optical bokeh shapes, geometric out-of-focus highlights` | Ánh sáng hậu cảnh |
| `/burstzoom` | Zoom giật | `rapid snap zoom, dramatic crash zoom toward target` | Sốc thị giác |
| `/spinblur` | Mờ xoay | `swirling radial motion blur, dizzying rotational camera blur` | Chóng mặt |

### 9. Màu phim (Film Looks & Tones)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/filmlook` | Chất phim chiếu rạp | `35mm cinematic film stock look, organic grain, cinematic color science` | Bỏ cảm giác "nhựa AI" |
| `/singletone` | Đơn sắc | `monochromatic color harmony, single hue dominance, nostalgic mood` | Hoài niệm |
| `/oldfilm` | Phim cổ điển | `vintage 16mm/35mm archival film aesthetic, film scratches, subtle flicker` | Hoài cổ |
| `/duotone` | Hai tông | `stylized duotone palette, two contrasting color temperatures` | Poster, MV |
| `/grayscale` | Đen trắng kịch tính | `dramatic black and white, high-contrast monochrome cinematography` | Chiều sâu tâm lý |
| `/amberlook` | Hổ phách ấm | `warm amber and sepia tint, cozy nostalgic warmth, vintage golden glow` | Ấm cúng, ký ức |
| `/icylook` | Băng giá | `cold desaturated icy blue tone, chilled clinical atmosphere` | Cô đơn, lạnh |
| `/highcontrast` | Tương phản mạnh | `high dynamic contrast, rich inky blacks and crisp luminous highlights` | Sắc sảo, giật gân |
| `/brightbalance` | Phơi sáng sạch | `clean neutral high-key exposure, balanced white point, pristine grading` | Sạch, hiện đại |

### 10. Hiệu ứng màu (Color Grading & FX)
| Mã | Ý nghĩa | Thuật ngữ tiếng Anh | Mục đích |
|---|---|---|---|
| `/colorpop` | Màu sống động | `selective vibrant color pop, vivid saturation on key elements` | Nổi bật một vật |
| `/mutedtone` | Tông dịu | `muted pastel tones, desaturated subtle color grading, understated elegance` | Phim nghệ thuật |
| `/gradeflat` | Màu phẳng | `flat log color profile, wide dynamic range, smooth filmic tonal curve` | Dịu mắt |
| `/orangeteal` | Cam – xanh | `cinematic orange and teal color grading, Hollywood blockbuster palette` | Bom tấn |
| `/boldcolor` | Màu nổi bật | `saturated bold color blocking, striking chromatic presence` | Thời trang, MV pop |
| `/purebw` | Đen trắng thanh lịch | `timeless fine-art monochrome, velvety deep tones and pure highlights` | Sang trọng |
| `/neonwash` | Phủ neon | `futuristic neon wash, pervasive chromatic synthwave glow` | Sci-fi |
| `/softdots` | Bokeh mềm | `creamy circular bokeh bubbles, gentle out-of-focus light spheres` | Lãng mạn |
| `/sunflare` | Lóe sáng mặt trời | `anamorphic horizontal sun flare, natural golden optical lens flare` | Ngược nắng |
| `/edgefade` | Tối viền | `gentle peripheral shadow fade, gradual edge vignette` | Gom mắt vào giữa |
| `/rainbowsplit` | Tán sắc | `chromatic aberration, subtle optical prism rainbow flare splitting` | Kính anamorphic |
| `/digitalglitch` | Nhiễu số | `digital glitch artifacts, scanlines, subtle RGB displacement glitch` | Công nghệ, lỗi tín hiệu |
