# Đề xuất nâng cấp UI/UX KidEDU

Khảo sát ngày 2026-12-01 từ tài liệu và hình giới thiệu chính thức. Owner đã duyệt hướng nâng cấp ngày 2026-12-01. Phạm vi là trình bày và thao tác trên bốn tab hiện có theo `PRD-NAV-001`, `PRD-GAME-001..004`, `PRD-REWARD-001..003` và Gentle Growth.

## Mẫu giao diện tham khảo

| App               | Mẫu đáng chú ý                                                                                                                                                                                                                                                          | Áp dụng cho KidEDU                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Khan Academy Kids | Màn chính có nút Play mở Learning Path và lối riêng sang Library để tự chọn hoạt động. [Hướng dẫn chính thức](https://khankids.zendesk.com/hc/en-us/articles/360006764812-Parent-and-Home-Account-Users-Getting-Started-and-creating-an-account-with-Khan-Academy-Kids) | Dùng một nút chính theo trạng thái của buổi. Đặt Chọn chủ đề ở vị trí phụ, dễ tìm.                                                             |
| Lingokids         | Khu phụ huynh sau cổng bảo vệ tập trung hồ sơ, tiến độ và cài đặt. [Parents Area](https://lingokids.com/why-lingokids/parents-area)                                                                                                                                     | Đưa đổi hồ sơ, kế hoạch, cài đặt âm và chuyển động về khu Phụ huynh. Tóm tắt tiến độ bằng ghi nhận thực tế của gia đình.                       |
| Speech Blubs      | Hoạt động dùng video làm mẫu bằng người thật với một từ hoặc âm để trẻ xem và bắt chước. [Tài liệu sản phẩm](https://speechblubs.com/blog/spark-joy-learning-fun-activity-pages-for-kids)                                                                               | Với bài có mẫu đã duyệt, dành phần lớn màn hình cho hình hoặc khẩu hình, với nút Nghe hoặc Xem mẫu riêng và khoảng chờ để người lớn tương tác. |

## Bản nâng cấp đề xuất

Otsimo có lộ trình theo thứ tự và danh mục tự chọn. Speech Blubs hướng dẫn người lớn tạm dừng mẫu để trẻ có thời gian đáp lại. Với KidEDU, hai mẫu này củng cố việc tách thao tác xem mẫu khỏi bước chờ và giữ danh sách đầy đủ sau một thao tác phụ. [Hướng dẫn Otsimo](https://otsimo.com/en/otsimo-speech-therapy-user-guide/) · [Hướng dẫn Speech Blubs](https://help.speechblubs.com/article/51-tips-tricks-for-using-speech-blubs)

1. **Tập nói.** Trên màn Buổi hôm nay Android, mục tiêu và nút tiếp tục đã rõ nhưng thẻ vẫn dày chữ, với hai nút phụ lớn. Dùng một hình minh họa đúng bài, tên bài dễ đọc, một câu cho người lớn và một nút chính. Ví dụ “Cho bóng vào hộp”, hình bóng và hộp, “Nói một lần rồi chờ con”, nút “Tiếp tục”. Hiện “Bài 5/14” cạnh tên bài khi đang dở. Dùng hàng gọn cho Xem danh sách và Chọn bài cho buổi sau. Khi còn nhận xét, ưu tiên nút Tiếp tục nhận xét qua Parent Gate. Trong bài, giữ hình hoặc video ở trung tâm. Chi tiết hỗ trợ và hoạt động ngoài màn hình đặt trong phần hướng dẫn có thể mở.
2. **Trò chơi và Bộ sưu tập.** Cho trẻ thấy trước ba trò qua ba hình nhỏ. Một nút Chơi hôm nay hoặc Tiếp tục phiên ở đầu màn. Sau khi hoàn tất, ghi “Đã chơi hôm nay” và cho mở Bộ sưu tập để xem quà. Dùng hình sticker và tranh ghép đã có làm điểm nhấn. Bố trí phản hồi đúng/sai cạnh ô đã tác động, với biểu tượng và chữ ngắn. Giữ quyền điều chỉnh âm, khích lệ và chuyển động theo cài đặt hiện hành.
3. **Phụ huynh.** Đầu màn hiển thị hồ sơ đang dùng, việc cần làm tiếp và một ghi nhận gần nhất nếu có, ví dụ “Lần trước con làm được khi ba mẹ chỉ tay”. Hiện nguồn là ghi nhận của phụ huynh. Đặt Đổi hồ sơ và Xem tiến độ ở vị trí ổn định. Dẫn sang Kế hoạch, Nội dung gia đình và Cài đặt bằng hàng có nhãn rõ. Chỉ hiện trạng thái đồng bộ cạnh nội dung liên quan khi còn chờ hoặc cần thử lại.

Giữ nền kem và hệ màu Gentle Growth. Dùng hình đồ vật quen thuộc đã có, một điểm nhấn màu trên mỗi màn và hình phản hồi tĩnh khi Reduce Motion bật. Vùng chạm của trẻ ≥56px, phụ huynh ≥44px. Nút phát do người dùng kích hoạt. Dừng hiệu ứng khi app về nền và giữ điều khiển ngoài vùng khẩu hình. Giữ giới hạn một phiên trò chơi mỗi ngày và cách ghi nhận hiện hành.

## Thứ tự và tiêu chí thử

| Lát                          | Kịch bản nghiệm thu đề xuất                                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Buổi hôm nay và màn luyện | Trước khi cuộn, phụ huynh chỉ được đích luyện, việc mình làm và nút bắt đầu. Thử trạng thái bắt đầu, tiếp tục, nhận xét và chữ lớn trên Android.                  |
| 2. Trò chơi và Bộ sưu tập    | Trẻ tìm được nút chơi và chọn được hình. Kiểm trạng thái hết lượt, xem lại quà, tắt âm, Reduce Motion và quay lại từ nền.                                         |
| 3. Phụ huynh                 | Phụ huynh tìm được hồ sơ đang dùng, một ghi nhận gần đây và cài đặt âm/chuyển động mà không cần chỉ đường. Kiểm hồ sơ chưa có ghi nhận và trạng thái chờ đồng bộ. |

Các bài thử trên là tiêu chí đề xuất cho đợt thiết kế. Mức độ trẻ bị thu hút và mức độ phụ huynh thấy dễ chịu cần xác nhận qua quan sát gia đình dùng bản thử. Không cần migration cho các thay đổi trình bày. Có thể rollback theo từng màn.

## Kế hoạch triển khai tuần tự

Owner duyệt hướng nâng cấp ngày 2026-12-01. Phụ thuộc Gentle Growth, C50 mục 38 và dữ liệu thử local. Implements PRD-NAV-001, PRD-GAME-001..004, PRD-REWARD-001..003 và TA-ADR-004/005/006 cho luồng học.

| Mục             | Thay đổi                                                                                                                             | Nghiệm thu Android                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| 1. Buổi hôm nay | Đưa hình, tên bài, mục tiêu và một câu hướng dẫn lên đầu. Hiện vị trí bài đang dở. Thu gọn danh sách và đổi bài.                     | Kiểm buổi mới, đang dở, chờ nhận xét và chưa có bài. Nút chính mở đúng đích. Kiểm chữ lớn, TalkBack và mở/thu danh sách.        |
| 2. Màn luyện    | Ưu tiên hình hoặc video mẫu đã duyệt. Đưa hướng dẫn dài vào phần mở rộng, giữ nút nghe/xem và tạm dừng dễ tìm.                       | Kiểm bài âm thanh, đồ thật và video nếu có mẫu. Chạm mới phát, về nền dừng, quay lại im lặng và tiếp tục đúng bài.              |
| 3. Trò chơi     | Hiện ba hình xem trước, một nút chính, phản hồi cạnh ô vừa chọn và lối sang Bộ sưu tập khi hết lượt.                                 | Chơi đủ ba trò và nhận quà. Kiểm phiên dở, hết lượt, tắt âm, Reduce Motion và thao tác thay cho kéo.                            |
| 4. Bộ sưu tập   | Đưa quà mới lên đầu. Hiện sticker, tiến độ tranh ghép và trạng thái chưa có quà.                                                     | Kiểm hồ sơ trống, có sticker, có mảnh tranh và đổi hồ sơ. Quà phải khớp hồ sơ đang chọn.                                        |
| 5. Phụ huynh    | Đưa hồ sơ, việc tiếp theo và ghi nhận gần nhất lên đầu. Chuẩn hóa hàng điều hướng và đặt trạng thái đồng bộ cạnh nội dung liên quan. | Kiểm qua Parent Gate khi tắt bypass, đổi hồ sơ, ghi nhận trống/chờ đồng bộ và tác dụng của cài đặt âm/chuyển động trên màn trẻ. |

### Điều kiện chuyển mục

**Tiến độ mục 1:** Đã thêm hình từ media mẫu, vị trí bài đang dở và hai hàng thao tác gọn. Typecheck, lint theo phạm vi và 10 ca Jest cho kế hoạch và phiên luyện đạt. Trên `KidEDU_QA_D_API36` (Android 16/API 36), Android đã khởi động, Metro báo đang chạy và API local báo sẵn sàng. Expo Go nhận lệnh mở nhưng chưa hiển thị màn KidEDU sau khi mở lại. Giữ mục 1 ở trạng thái chờ nghiệm thu Android.

1. Mở ảnh màn hiện tại và đối chiếu đặc tả trước khi sửa.
2. Chạy typecheck, lint, Jest/native liên quan và toàn bộ kịch bản Android của mục. Kiểm vùng chạm trẻ ≥56px và phụ huynh ≥44px.
3. Ghi AVD, phiên bản Android, dữ liệu thử, kết quả mong đợi và kết quả thực tế. Khi lỗi, sửa và chạy lại ca lỗi cùng các ca liên quan. **Chỉ bắt đầu mục sau khi mục hiện tại đạt toàn bộ ca bắt buộc.**
4. Sau mục 5, chạy hồi quy bốn tab, đổi hồ sơ và trợ năng. Quan sát gia đình dùng bản thử để đánh giá mức độ dễ hiểu và dễ chịu.

Owner cho phép triển khai mục 2–5 trong khi xử lý Expo Go. Hoàn tác UI theo từng mục. Không cần migration. Thay entitlement, luật chơi, phần thưởng và nội dung production nằm ngoài phạm vi.

- **Mục 2:** Thu gọn phần hướng dẫn dài ở màn chuẩn bị và khi đang luyện. Dùng tiếp trình phát hiện có và nút tạm dừng trên thanh đầu màn.
- **Mục 3:** Biểu tượng xem trước ba trò lớn hơn. Trạng thái đã chơi có lối mở Bộ sưu tập và vẫn cho mở lại quà hôm nay.
- **Mục 4:** Bộ sưu tập mặc định mở nhóm quà vừa nhận. Lựa chọn nhóm gắn với hồ sơ đang xem.
- **Mục 5:** Hiển thị ghi nhận gần nhất, nguồn ghi nhận và trạng thái chờ đồng bộ bên cạnh. Hàng Tiến độ dẫn tới chi tiết.

Typecheck, lint theo phạm vi và 60 ca native đạt. Ca native kiểm lối vào Bộ sưu tập cũng đạt sau khi bổ sung assertion. Nghiệm thu Android cho các mục 2–5 còn mở.

Kiểm lại trên `KidEDU_QA_D_API36` (Android 16/API 36): sau khi đóng các hộp thoại hệ thống, Expo Go đã mở được Tập nói. Đã tiếp tục bài Chọn hình tròn và thấy nút xem thêm hướng dẫn, nhưng chưa xác nhận mở rộng vì bài chuyển sang bước chờ. Tab Trò chơi hiển thị đủ ba trò và nút Vào chơi. Bộ sưu tập tự mở Tranh ghép khi quà mới nhất là mảnh ghép, hiển thị tên quà và số mảnh. Tab Phụ huynh hiển thị ghi nhận gần nhất và nhãn nguồn. Typecheck và 60 ca native đạt lại. Các ca còn lại của bảng nghiệm thu vẫn mở.

Kiểm ngày 2026-12-02 trên `KidEDU_QA_Fresh_API36`, Android 16/API 36 và Expo Go 58.0.6. Sau khi tạo lại bundle Metro, đã đăng nhập, thấy buổi dở đúng bài 5/14 trên máy mới, đổi sang hồ sơ thử, chơi đủ 5 màn Tìm bóng, 12 lượt Nghe chọn hình và ghép 5 cặp. Hồ sơ thử ban đầu thiếu giới tính. Sau khi bổ sung trong Phụ huynh, đã mở lại quà, nhận một mảnh ghép và thấy đúng mảnh mới trong Bộ sưu tập qua nút ở màn Đã chơi hôm nay. Đổi sang hồ sơ thử khác cho thấy ghi nhận của hồ sơ mới và không còn hiển thị mảnh quà của hồ sơ trước. TalkBack, các ca âm thanh/chuyển nền và các trạng thái chưa có bài hoặc chờ đồng bộ vẫn cần nghiệm thu theo bảng.

TalkBack đã kết nối dịch vụ trên máy mới. Hộp thoại quyền thông báo của Android Accessibility Suite chặn màn KidEDU trong lần kiểm nên chưa xác nhận được thao tác TalkBack. Đã trả cấu hình trợ năng về giá trị trước khi thử.

Lần kiểm tiếp theo trên `KidEDU_QA_D_API36` (Android 16/API 36): Expo Go đã tải KidEDU và đăng nhập được. Đã mở và thu danh sách 14 bài, tiếp tục đúng bài 5/14, mở thẻ buổi dở ở cỡ chữ 130% và mở đúng màn chuẩn bị trên hồ sơ có buổi mới. Đã trả cỡ chữ về mặc định. Ca chờ nhận xét, ca chưa có bài và nghiệm thu TalkBack còn mở. Android ghi TalkBack đã bật trong cấu hình nhưng chưa kết nối dịch vụ trong lần thử, sau đó đã trả cấu hình về ban đầu.
