const API_URL = "https://687319aac75558e273535336.mockapi.io/api/courses";

export async function fetchApiSessions() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    // ----- BẮT ĐẦU SỬA LỖI -----
    // Chuyển đổi (transform) dữ liệu API
    // để khớp với state của ứng dụng
    const transformedData = data.map(session => ({
      // Dữ liệu app mong muốn (camelCase) <-- Dữ liệu API trả về
      id: session.id,
      course: session.course_name,  // <-- Fix 1: Đổi "course_name" thành "course"
      duration: session.duration,
      date: session.date,
      notes: session.notes,
      completed: session.completion, // <-- Fix 2: Đổi "completion" thành "completed"
      reminderOn: false            // Thêm trường reminder mặc định
    }));
    
    return transformedData;
    // ----- KẾT THÚC SỬA LỖI -----

  } catch (error) {
    console.error("Failed to fetch API:", error);
    return []; // Trả về mảng rỗng nếu lỗi
  }
}