import { create } from 'zustand';
import type { Course } from '../types/course';
import type { MockCourse } from '../types/user';
import APIService from '../services/api';
import { transformMockCourseToAppCourse, transformAppCourseToMockCourse } from '../utils/courseTransform';

interface CourseState {
  courses: Course[];
  loading: boolean;
  error: string | null;
}

interface CourseActions {
  addCourse: (courseData: Omit<Course, 'id'>) => Promise<void>;
  updateCourse: (course: Course) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  getCourseById: (id: string) => Course | undefined;
  refreshCourses: () => Promise<void>;
  setCourses: (courses: Course[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  loadInitialCourses: () => Promise<void>;
}

interface CourseStore extends CourseState, CourseActions {}

export const useCourseStore = create<CourseStore>((set, get) => ({
  // Initial state
  courses: [],
  loading: false,
  error: null,

  // Actions
  addCourse: async (courseData: Omit<Course, 'id'>) => {
    set({ loading: true, error: null });
    
    try {
      const mockCourseData = transformAppCourseToMockCourse(courseData);
      const newMockCourse = await APIService.createCourse(mockCourseData as Omit<MockCourse, 'id' | 'createdAt'>);
      const newCourse = transformMockCourseToAppCourse(newMockCourse);
      
      const { courses } = get();
      set({ 
        courses: [...courses, newCourse],
        loading: false,
        error: null 
      });
    } catch (error) {
      console.error('Error adding course:', error);
      set({ 
        loading: false,
        error: 'Failed to add course' 
      });
    }
  },

  updateCourse: async (course: Course) => {
    set({ loading: true, error: null });
    
    try {
      const mockCourseData = transformAppCourseToMockCourse(course);
      const updatedMockCourse = await APIService.updateCourse(course.id, mockCourseData);
      const updatedCourse = transformMockCourseToAppCourse(updatedMockCourse);
      
      const { courses } = get();
      const updatedCourses = courses.map(c =>
        c.id === course.id ? updatedCourse : c
      );
      
      set({ 
        courses: updatedCourses,
        loading: false,
        error: null 
      });
    } catch (error) {
      console.error('Error updating course:', error);
      set({ 
        loading: false,
        error: 'Failed to update course' 
      });
    }
  },

  deleteCourse: async (id: string) => {
    set({ loading: true, error: null });
    
    try {
      await APIService.deleteCourse(id);
      
      const { courses } = get();
      const filteredCourses = courses.filter(course => course.id !== id);
      
      set({ 
        courses: filteredCourses,
        loading: false,
        error: null 
      });
    } catch (error) {
      console.error('Error deleting course:', error);
      set({ 
        loading: false,
        error: 'Failed to delete course' 
      });
    }
  },

  getCourseById: (id: string): Course | undefined => {
    const { courses } = get();
    return courses.find(course => course.id === id);
  },

  refreshCourses: async () => {
    set({ loading: true, error: null });
    
    try {
      const mockCourses = await APIService.getAllCourses();
      const transformedCourses = mockCourses.map(transformMockCourseToAppCourse);
      
      set({ 
        courses: transformedCourses,
        loading: false,
        error: null 
      });
    } catch (error) {
      console.error('Error refreshing courses:', error);
      set({ 
        loading: false,
        error: 'Failed to refresh courses' 
      });
    }
  },

  loadInitialCourses: async () => {
    set({ loading: true, error: null });
    
    try {
      const mockCourses = await APIService.getAllCourses();
      const transformedCourses = mockCourses.map(transformMockCourseToAppCourse);
      
      set({ 
        courses: transformedCourses,
        loading: false,
        error: null 
      });
    } catch (error) {
      console.error('Error loading courses:', error);
      set({ 
        loading: false,
        error: 'Failed to load courses from API' 
      });
    }
  },

  setCourses: (courses: Course[]) => {
    set({ courses });
  },

  setLoading: (loading: boolean) => {
    set({ loading });
  },

  setError: (error: string | null) => {
    set({ error });
  }
}));
