# Từ vựng ứng viên KidEDU

Danh mục lưu 640 mục nguồn thuộc 32 chủ đề. Giữ nguyên cách ghi, thứ tự và nhóm trong tệp owner cung cấp. Mỗi mục có ID theo vị trí nguồn và đường dẫn tới WAV đọc mẫu. Có 631 WAV vì các mục có cùng nội dung đọc dùng chung tệp. Hai từ giống chữ ở các chủ đề khác nhau vẫn có ID riêng và cần duyệt theo ngữ cảnh. Hai mươi mục tiếng Anh dùng âm thanh đọc nghĩa tiếng Việt để rà nội dung.

## Đợt thử Động vật quen thuộc

- Cả 20 mục có ảnh và bài Nhận biết local. Dùng lại ảnh chó, mèo, gà có sẵn. 17 ảnh mới do ImageGen tạo, xuất JPEG 512 × 512 từ các ô minh họa.
- Bản thử trò chơi và phiên full local mới dùng vịt, lợn, bò và thỏ trong phần nghe chọn hoặc tìm đôi. Âm thanh từ đơn đã được bổ sung cho các từ của game local. Thiết kế bóng khuyết dùng các đường bao có sẵn.
- 36 clip local gồm 16 từ của game và 20 câu lệnh cho bài học. File WAV ngoài thư mục assets là tài liệu biên soạn và không được app import.

## Đợt thử Trái cây và rau củ

- Cả 20 mục có ảnh ImageGen JPEG 512 × 512, một bài Nhận biết và một câu lệnh nghe local.
- Mở qua Tập nói → Chọn chủ đề → Trái cây và rau củ. Mỗi bài có ba lựa chọn cùng chủ đề và một gợi ý luyện với người lớn trong sinh hoạt.
- Tổng số clip local sau hai đợt là 56. Chủ đề mới chỉ xuất hiện ở bản thử local và chưa được thêm vào phạm vi năm bộ free phát hành.

## Hoàn tất danh mục local

- Đã nối 30 chủ đề mở rộng, mỗi chủ đề 20 bài Nhận biết. Toàn bộ danh sách hiện có 32 chủ đề, 640 từ. Đường dẫn là Tập nói → Chọn chủ đề → Xem các chủ đề mở rộng.
- 600 ảnh bổ sung ở dạng JPEG RGB 400 × 400. Trong đó 510 ảnh cắt từ 26 atlas ImageGen đã đối chiếu theo từng mục, 90 hình được dựng chính xác bằng script cho màu, hình, số, vị trí và các ví dụ cần chữ hoặc con số cụ thể. [Nguồn atlas](./atlas-provenance.json).
- Bản local có thêm 600 câu lệnh tổng hợp, tổng cộng 656 clip local gồm 640 câu lệnh bài học và 16 từ của trò chơi. 631 WAV biên soạn giữ riêng.
- `build-diagrams.py` dựng ảnh quy tắc. `build-local-topics.py --atlas topic-NN <png>` tách atlas. Chạy `build-local-topics.py` để đồng bộ catalog và registry sau khi xác nhận đủ ảnh, WAV. Cần Python 3.10+ và Pillow cho bước ảnh.

## Tái tạo âm thanh

Chạy `python3 content-candidates/vocabulary-v1/build-audio.py` từ thư mục gốc với eSpeak NG 1.51 đã cài. Script dùng giọng tiếng Việt `vi`, tốc độ 140, mono PCM WAV. File đã có được kiểm tra thay vì ghi đè. Để thay giọng hoặc câu lệnh, tạo bản ứng viên mới có provenance tương ứng.

Ảnh mới và giọng tổng hợp là dữ liệu kiểm thử local. Trước khi phát hành cần owner duyệt ngữ nghĩa và hình, nghe rà tiếng Việt và xác nhận sẵn sàng theo hoạt động. Hình và câu lệnh đều ở trạng thái ứng viên. Duyệt từng ảnh, phát âm và tình huống trước khi dùng làm nội dung phát hành.

## Tiếng Anh cơ bản trên local

- Hai mươi bài dùng giọng Microsoft Zira Desktop (en-US) để đọc từ tiếng Anh và hiển thị nghĩa tiếng Việt dưới nút âm thanh. Nguồn chữ lấy từ chủ đề 32 của catalog. WAV nghĩa tiếng Việt trong thư mục ứng viên dùng cho biên soạn.
- Trên Windows có voice phù hợp, chạy `pwsh -File content-candidates/vocabulary-v1/build-local-english-audio.ps1` để tạo lại 20 tệp WAV local. Chạy `python content-candidates/vocabulary-v1/build-local-topics.py` rồi định dạng registry bằng Prettier.

## Rà phát âm audio trong app

636 clip tiếng Việt dùng trong bản local được tạo bằng VieNeu-TTS v3 Nano, giọng Trúc Ly. Script `render-local-vietnamese-vieneu.py` tạo WAV ở thư mục staging. Giọng đọc dùng tốc độ 0,82 của mẫu gốc, giữ nguyên cụm từ và tổng thời lượng mỗi clip từ 2 đến 3 giây. Câu lệnh có ít nhất 360 ms nghỉ cuối, từ mẫu có ít nhất 240 ms. Clip ngắn có thêm thời gian chờ ở cuối. Mẫu tiếng Anh dùng quy trình riêng.

Với `vieneu==3.8.5` và sáu tệp inference ONNX/config/constants của bản `aba295e`, chạy `python content-candidates/vocabulary-v1/render-local-vietnamese-vieneu.py <thu-muc-model> <thu-muc-staging>`. Có thể thêm các ID như `topic-03-12 target_vit` để chỉ tạo mẫu cần nghe rà.

Nguồn giọng hiện tại: Phạm Nguyễn Ngọc Bảo, VieNeu-TTS v3 Nano, preset Trúc Ly, Apache 2.0. Tệp được resample, giới hạn đỉnh và thêm khoảng nghỉ. Bản Piper cũ có thể tái tạo bằng `render-local-vietnamese-audio.py` với model VAIS-1000. [Dự án VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS), [model card và giấy phép](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Nano), [nguồn Piper](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/vi/vi_VN/vais1000/medium/MODEL_CARD).

Chạy `python content-candidates/vocabulary-v1/audit-bundled-audio.py <đường-dẫn-json>` từ repo để xuất danh sách audio đang đóng gói cho bài nhận biết và trò Nghe chọn hình. Mỗi dòng có đường dẫn WAV, câu cần đọc, vai trò, locale và thời lượng. Kiểm PCM, số kênh và độ dài chỉ xác nhận cấu trúc tệp. Người nghe tiếng Việt vẫn cần duyệt phát âm theo [quy trình media](../../docs-v2/product/06-content-media-production-spec.md).
