# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `80338bd` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; cả 3 test phần A và 4 test cũ đều qua; thử `filterByStatus(tasks, ' Done ')` trả về `T3`, không làm đổi danh sách gốc. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa hàm filterByStatus(tasks, status) trong src/filters.js, không sửa các hàm khác hay tệp khác.
Quy tắc:
- Một việc đã xong khi và chỉ khi t.done === true; mọi giá trị khác (false, thiếu trường done, 'false', 1, ...) là chưa xong.
- Chuẩn hóa status: nếu là chuỗi thì trim() và toLowerCase(); sau đó 'active' trả việc chưa xong, 'done' trả việc đã xong, 'all' hoặc mọi giá trị khác (không truyền, null, số, chuỗi lạ) trả mọi việc, không ném lỗi.
- Luôn trả mảng mới, giữ nguyên thứ tự gốc, không làm biến đổi mảng tasks hay phần tử bên trong.