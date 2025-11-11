import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { fetchApiSessions } from '../api/studyApi';
import * as storage from '../services/storage'; // Wrapper cho AsyncStorage
import { startOfWeek, isSameDay, addDays, format, parseISO } from 'date-fns';

const SESSION_CACHE_KEY = 'cached_sessions';

// 1. ASYNC THUNK (Q1 - Tải dữ liệu, Caching)
// createAsyncThunk tự động tạo ra các action: pending, fulfilled, rejected
export const loadSessions = createAsyncThunk(
  'study/loadSessions',
  async (_, { dispatch }) => {
    // Tải cache trước để hiển thị ngay
    const cachedSessions = await storage.load(SESSION_CACHE_KEY);
    if (cachedSessions) {
      dispatch(setSessions(cachedSessions)); // Cập nhật UI với cache
    }

    // Tải dữ liệu mới từ API
    const freshSessions = await fetchApiSessions();
    // Lưu dữ liệu mới vào cache
    await storage.save(SESSION_CACHE_KEY, freshSessions);
    // Trả về dữ liệu mới (đây sẽ là payload của action 'fulfilled')
    return freshSessions;
  }
);

// 2. INITIAL STATE
const initialState = {
  sessions: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// 3. CREATE SLICE
const studySlice = createSlice({
  name: 'study',
  initialState,
  // Reducers đồng bộ (cho Q2, Q3)
  reducers: {
    setSessions: (state, action) => {
      state.sessions = action.payload;
    },
    addSession: (state, action) => {
      state.sessions.unshift(action.payload);
    },
    updateSession: (state, action) => {
      const index = state.sessions.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.sessions[index] = action.payload;
      }
    },
    // Q3: Bật/tắt Reminder
    toggleReminder: (state, action) => {
      const session = state.sessions.find(s => s.id === action.payload.id);
      if (session) {
        session.reminderOn = !session.reminderOn;
      }
    },
  },
  // Reducers bất đồng bộ (cho Q1)
  extraReducers: (builder) => {
    builder
      .addCase(loadSessions.pending, (state) => {
        if (state.sessions.length === 0) { // Chỉ loading nếu chưa có cache
          state.status = 'loading';
        }
      })
      .addCase(loadSessions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sessions = action.payload; // Cập nhật state bằng dữ liệu mới nhất
      })
      .addCase(loadSessions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

// 4. EXPORT ACTIONS
export const { addSession, updateSession, toggleReminder, setSessions } = studySlice.actions;

// 5. EXPORT REDUCER
export default studySlice.reducer;

// 6. SELECTORS (Phần tính toán cho Q1, Q4, Q5)
// createSelector giúp ghi nhớ (memoize) kết quả, chỉ tính lại khi state thay đổi
export const selectAllSessions = (state) => state.study.sessions;

// ----- THÊM SELECTOR MỚI DƯỚI ĐÂY -----
export const selectUpcomingSessions = createSelector(
  [selectAllSessions], // Bộ lọc này dựa trên 'selectAllSessions'
  (allSessions) => {
    const now = new Date(); // Lấy thời gian hiện tại
    
    return allSessions
      // 1. Chỉ lọc ra các session CÓ NGÀY TRONG TƯƠNG LAI
      .filter(session => new Date(session.date) > now)
      // 2. Sắp xếp chúng, cái nào gần nhất sẽ lên đầu
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }
);

// Q1: Tính Stats cho Header
export const selectDashboardStats = createSelector(
  [selectAllSessions],
  (sessions) => {
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
    let totalStudyHoursThisWeek = 0;
    let completionCount = 0;
    const courseActivity = {};

    sessions.forEach(s => {
      const sessionDate = parseISO(s.date);
      // Tính giờ trong tuần
      if (sessionDate >= startOfThisWeek) {
        totalStudyHoursThisWeek += s.duration;
      }
      // Tính % hoàn thành
      if (s.completed) {
        completionCount++;
      }
      // Tìm môn học active nhất
      courseActivity[s.course] = (courseActivity[s.course] || 0) + s.duration;
    });

    const mostActiveCourse = Object.keys(courseActivity).reduce(
      (a, b) => (courseActivity[a] > courseActivity[b] ? a : b), 'N/A'
    );

    return {
      totalStudyHoursThisWeek: (totalStudyHoursThisWeek / 60).toFixed(1), // Giờ
      mostActiveCourse,
      completionPercentage: sessions.length > 0 ? (completionCount / sessions.length * 100).toFixed(0) : 0,
      averageDailyTime: (totalStudyHoursThisWeek / 7).toFixed(0), // Phút
    };
  }
);

// Q4: Tính dữ liệu cho Chart
export const selectAnalyticsData = createSelector(
  [selectAllSessions],
  (sessions) => {
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
    const minutesPerDay = [0, 0, 0, 0, 0, 0, 0]; // Mon-Sun
    const courseProgress = {}; // { 'React': { completed: 5, total: 10 } }

    sessions.forEach(s => {
      const sessionDate = parseISO(s.date);
      // Tính chart Bar (phút mỗi ngày)
      if (sessionDate >= startOfThisWeek) {
        const dayIndex = sessionDate.getDay(); // Sunday is 0
        minutesPerDay[dayIndex === 0 ? 6 : dayIndex - 1] += s.duration;
      }
      // Tính chart Progress (theo khóa học)
      if (!courseProgress[s.course]) {
        courseProgress[s.course] = { completed: 0, total: 0 };
      }
      courseProgress[s.course].total++;
      if (s.completed) {
        courseProgress[s.course].completed++;
      }
    });

    return { minutesPerDay, courseProgress };
  }
);

// Q5: Tính toán cho AI Suggestion
export const selectAiRecommendation = createSelector(
  [selectAllSessions],
  (sessions) => {
    if (sessions.length === 0) return null;
    
    // Tìm môn học ít được học nhất (dựa trên thời gian)
    const courseTime = {};
    sessions.forEach(s => {
      courseTime[s.course] = (courseTime[s.course] || 0) + s.duration;
    });

    const weakestCourse = Object.keys(courseTime).reduce(
      (a, b) => (courseTime[a] < courseTime[b] ? a : b)
    );
    
    return {
      type: 'weakest_link',
      course: weakestCourse,
    };
  }
);