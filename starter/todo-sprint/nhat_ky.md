# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `80338bd` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; cả 3 test phần A và 4 test cũ đều qua; thử `filterByStatus(tasks, ' Done ')` trả về `T3`, không làm đổi danh sách gốc. |
| 2 | B | `23cf721` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa `src/report.js`, dùng ngày giờ máy và xử lý `done !== true`, thiếu hạn/người phụ trách; cả 2 test phần B qua; thử `now` không hợp lệ ném lỗi `Thời điểm không hợp lệ`. |
| 3 | C | `6c64c5b` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` trong `src/tasks.js`; cả 3 test phần C qua; thử chuỗi toàn dấu cách `'   '` và chuỗi dài > 60 ký tự đều báo đúng thông báo lỗi, danh sách gốc giữ nguyên. |
| - | D | `ccd65ee` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết hàm `renderTabs` trong `src/tabs.js`; toàn bộ 14/14 test qua; thử `renderTabs(tasks, 'ACTIVE')` trả về đúng `Tất cả (6) · [Đang làm (5)] · Đã xong (1)`. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa hàm filterByStatus(tasks, status) trong src/filters.js, không sửa các hàm khác hay tệp khác.
Quy tắc:
- Một việc đã xong khi và chỉ khi t.done === true; mọi giá trị khác (false, thiếu trường done, 'false', 1, ...) là chưa xong.
- Chuẩn hóa status: nếu là chuỗi thì trim() và toLowerCase(); sau đó 'active' trả việc chưa xong, 'done' trả việc đã xong, 'all' hoặc mọi giá trị khác (không truyền, null, số, chuỗi lạ) trả mọi việc, không ném lỗi.
- Luôn trả mảng mới, giữ nguyên thứ tự gốc, không làm biến đổi mảng tasks hay phần tử bên trong.

### Lượt 2

Chỉ sửa hàm countOverdueByAssignee(tasks, now) trong src/report.js, không sửa tệp khác.
Quy tắc:
- Nếu now không phải Date hợp lệ (ví dụ !(now instanceof Date) || Number.isNaN(now.getTime())), ném lỗi new Error('Thời điểm không hợp lệ').
- Lấy ngày hiện tại theo giờ máy dạng YYYY-MM-DD (dùng getFullYear, getMonth + 1, getDate, không dùng UTC).
- Việc quá hạn khi t.done !== true, t.due là chuỗi không rỗng (null, '', undefined không tính) và t.due < today (đúng ngày hôm nay chưa quá hạn).
- Tên người phụ trách: nếu typeof t.assignee === 'string' và t.assignee.trim() !== '' thì dùng t.assignee.trim(), ngược lại dùng 'Chưa giao'.
- Trả về object { [tên]: sốViệc } chỉ gồm người có số việc quá hạn >= 1; không có thì trả {}. Không làm biến đổi tasks hay phần tử bên trong.

### Lượt 3

Chỉ sửa hàm renameTask(list, id, newTitle) trong src/tasks.js, giữ nguyên mảng tasks và hàm markDone, không sửa tệp khác.
Quy tắc:
- Nếu typeof newTitle !== 'string' hoặc newTitle.trim().length === 0, ném lỗi new Error('Tiêu đề phải là chuỗi khác rỗng').
- Gọi trimmed = newTitle.trim(). Nếu trimmed.length > 60, ném lỗi new Error('Tiêu đề tối đa 60 ký tự').
- Tìm việc có t.id === id; nếu không có việc nào khớp, ném lỗi new Error(`Không có việc ${id}`).
- Trả về mảng mới với bản sao các phần tử, trong đó việc khớp id có title là trimmed, giữ nguyên các trường khác và giữ nguyên danh sách gốc.