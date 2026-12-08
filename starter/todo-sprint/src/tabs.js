function normalizeTab(current) {
  const val = typeof current === 'string' ? current.trim().toLowerCase() : '';
  if (val === 'active' || val === 'done') return val;
  return 'all';
}

function formatTab(label, count, isSelected) {
  const text = `${label} (${count})`;
  return isSelected ? `[${text}]` : text;
}

/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];
  const totalCount = list.length;
  const doneCount = list.filter(t => Boolean(t && t.done === true)).length;
  const activeCount = totalCount - doneCount;
  const selected = normalizeTab(current);

  const allTab = formatTab('Tất cả', totalCount, selected === 'all');
  const activeTab = formatTab('Đang làm', activeCount, selected === 'active');
  const doneTab = formatTab('Đã xong', doneCount, selected === 'done');

  return `${allTab} · ${activeTab} · ${doneTab}`;
}
module.exports = { renderTabs };