function formatLocalDate(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeAssignee(assignee) {
  if (typeof assignee !== 'string') return 'Chưa giao';
  const trimmed = assignee.trim();
  return trimmed.length > 0 ? trimmed : 'Chưa giao';
}

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = formatLocalDate(now);
  const list = Array.isArray(tasks) ? tasks : [];
  const counts = {};

  for (const t of list) {
    if (!t || t.done === true) continue;
    if (typeof t.due !== 'string' || t.due.length === 0) continue;
    if (t.due < today) {
      const name = normalizeAssignee(t.assignee);
      counts[name] = (counts[name] || 0) + 1;
    }
  }

  return counts;
}
module.exports = { countOverdueByAssignee };