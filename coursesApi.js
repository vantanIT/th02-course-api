
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchCourses() {
  const response = await fetch(API_URL);

  // Kiểm tra HTTP status
  if (!response.ok) {
    throw new Error(`Lỗi máy chủ: HTTP ${response.status}`);
  }

  // Chuyển JSON thành dữ liệu JavaScript
  const data = await response.json();

  // Kiểm tra kiểu dữ liệu
  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu trả về không phải danh sách.');
  }

  // Kiểm tra các trường cần sử dụng
  const valid = data.every(
    (item) =>
      item &&
      typeof item.id === 'number' &&
      typeof item.title === 'string' &&
      typeof item.body === 'string'
  );

  if (!valid) {
    throw new Error('Dữ liệu API không đúng định dạng.');
  }

  return data;
}
