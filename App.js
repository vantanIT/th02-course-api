
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from 'react-native';

import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [keyword, setKeyword] = useState('');

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(
        err?.message === 'Network request failed'
          ? 'Không thể kết nối mạng. Hãy kiểm tra Internet rồi thử lại.'
          : err?.message || 'Đã xảy ra lỗi khi tải dữ liệu.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const filteredCourses = courses.filter((course) => {
    const searchText = keyword.trim().toLowerCase();

    return (
      course.title.toLowerCase().includes(searchText) ||
      course.body.toLowerCase().includes(searchText)
    );
  });

  const renderCourse = ({ item }) => (
    <CourseCard course={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1D4ED8" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>TH02 - HỌC LIỆU</Text>
        <Text style={styles.headerSubtitle}>
          Danh sách lấy từ REST API
        </Text>
      </View>

      <View style={styles.content}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm theo tiêu đề hoặc mô tả..."
          placeholderTextColor="#94A3B8"
          value={keyword}
          onChangeText={setKeyword}
          accessibilityLabel="Tìm kiếm học liệu"
        />

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.message}>Đang tải dữ liệu...</Text>
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.errorTitle}>Không tải được dữ liệu</Text>
            <Text style={styles.errorMessage}>{error}</Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={loadCourses}
              disabled={loading}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Thử lại</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.listHeader}>
              <Text style={styles.resultCount}>
                {keyword.trim()
                  ? `Kết quả tìm kiếm: ${filteredCourses.length}`
                  : `Tổng số học liệu: ${courses.length}`}
              </Text>

              <TouchableOpacity
                style={styles.reloadButton}
                onPress={loadCourses}
                disabled={loading}
                accessibilityRole="button"
              >
                <Text style={styles.reloadText}>Tải lại</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={filteredCourses}
              keyExtractor={(item) => String(item.id)}
              renderItem={renderCourse}
              contentContainerStyle={styles.listContent}
              refreshControl={
                <RefreshControl
                  refreshing={loading}
                  onRefresh={loadCourses}
                  colors={['#2563EB']}
                />
              }
              ListEmptyComponent={
                <View style={styles.center}>
                  <Text style={styles.message}>
                    Không có kết quả phù hợp.
                  </Text>
                </View>
              }
            />
          </>
        )}
      </View>

      <Text style={styles.footer}>
        Dữ liệu mẫu từ JSONPlaceholder API
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 22,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    marginTop: 6,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 14,
    color: '#0F172A',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultCount: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  reloadButton: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  reloadText: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 20,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  message: {
    color: '#475569',
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
  },
  errorTitle: {
    color: '#B91C1C',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  errorMessage: {
    color: '#475569',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 18,
  },
  retryButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
});
