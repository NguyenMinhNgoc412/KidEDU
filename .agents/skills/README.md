# Skill cho agent

`new.py` chép thư mục này vào `.claude/skills/` (Claude Code đọc) và `.agents/skills/` (Codex, Gemini CLI đọc) của repo sản phẩm; `new.py --update` giữ hai bản giống nhau.

Mọi skill ở đây chép nguyên văn từ [mattpocock/skills](https://github.com/mattpocock/skills), commit `abeeaf95660ba9e8b7c753eb38f441ca707a8823` (2026-11-19), giấy phép MIT ở `LICENSE-mattpocock-skills`.

| Skill | Đường dẫn ở repo gốc | Việc | Bước |
| --- | --- | --- | --- |
| `grilling` | `skills/productivity/grilling` | Phỏng vấn theo cây quyết định, từng vòng; agent tự gọi được | 1 |
| `grill-me` | `skills/productivity/grill-me` | Lối vào cho owner gõ `/grill-me`; chạy `grilling` | 1 |
| `prototype` | `skills/engineering/prototype` | Bản thử bỏ đi để trả lời câu hỏi về logic hoặc giao diện | 1, 3 |
| `research` | `skills/engineering/research` | Agent nền tra nguồn chính thức, ghi lại kèm trích dẫn | 1, 2 |
| `tdd` | `skills/engineering/tdd` | Test trước, test ở ranh giới công khai | 4 |
| `codebase-design` | `skills/engineering/codebase-design` | Từ vựng thiết kế module; `tdd` gọi tới | 2, 4 |
| `diagnosing-bugs` | `skills/engineering/diagnosing-bugs` | Dựng vòng lặp pass/fail rồi mới tìm nguyên nhân | 4, 5 |
| `wizard` | `skills/engineering/wizard` | Script dẫn owner làm việc chỉ người làm được | 2, 6 |

Không sửa trực tiếp các skill; cập nhật bằng cách chép lại từ repo gốc và ghi commit mới ở trên. Phần riêng của bộ khung (skill nào dùng ở bước nào, luật nào thắng khi skill nói khác) nằm ở mục "Phỏng vấn owner" và "Skill theo bước" của `AGENTS.md`.
