import { useEffect } from 'react';
import { useCourseStore } from '../stores/courseStore';

/**
 * Hook untuk inisialisasi course data
 * Harus dipanggil di App component atau root component
 */
export const useInitializeData = () => {
  const { courses, loadInitialCourses } = useCourseStore();

  useEffect(() => {
    // Load courses only if not already loaded
    if (courses.length === 0) {
      loadInitialCourses();
    }
  }, [courses.length, loadInitialCourses]);
};
