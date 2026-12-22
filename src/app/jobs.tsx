import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type JobFilter = 'All' | 'Remote' | 'Mobile' | 'AI' | 'Frontend';

type JobListing = {
  id: string;
  role: string;
  company: string;
  initials: string;
  logoColor: string;
  location: string;
  salary: string;
  category: Exclude<JobFilter, 'All'>;
  tags: { label: string; color: string }[];
};

const FILTERS: JobFilter[] = ['All', 'Remote', 'Mobile', 'AI', 'Frontend'];

const JOBS: JobListing[] = [
  {
    id: 'job-1',
    role: 'Senior React Native Engineer',
    company: 'Linear Labs',
    initials: 'LL',
    logoColor: '#9580FF',
    location: 'Remote · Full-time',
    salary: '$165k – $195k',
    category: 'Mobile',
    tags: [
      { label: 'Expo', color: Colors.accent },
      { label: 'TypeScript', color: '#5EEAD4' },
      { label: 'Remote', color: '#FBC057' },
    ],
  },
  {
    id: 'job-2',
    role: 'Design Engineer',
    company: 'Raycast',
    initials: 'RC',
    logoColor: '#F86E87',
    location: 'Remote · Europe / US',
    salary: '$150k – $185k',
    category: 'Frontend',
    tags: [
      { label: 'React', color: Colors.accent },
      { label: 'Animations', color: '#F86E87' },
      { label: 'Figma', color: '#5EEAD4' },
    ],
  },
  {
    id: 'job-3',
    role: 'Applied AI Engineer',
    company: 'VectorCraft',
    initials: 'VC',
    logoColor: '#5EEAD4',
    location: 'San Francisco / Remote',
    salary: '$180k – $220k',
    category: 'AI',
    tags: [
      { label: 'Python', color: '#FBC057' },
      { label: 'LLMs', color: '#9580FF' },
      { label: 'Rust', color: '#F86E87' },
    ],
  },
  {
    id: 'job-4',
    role: 'Flutter UI Specialist',
    company: 'Pulse Studio',
    initials: 'PS',
    logoColor: Colors.accent,
    location: 'Remote · Contract',
    salary: '$120k – $145k',
    category: 'Remote',
    tags: [
      { label: 'Flutter', color: '#5EEAD4' },
      { label: 'Dart', color: '#9580FF' },
    ],
  },
];

export default function JobsScreen() {
  const [filter, setFilter] = useState<JobFilter>('All');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/explore');
    }
  };

  const visibleJobs = JOBS.filter((job) => {
    if (filter === 'All') return true;
    if (filter === 'Remote') return job.location.includes('Remote');
    return job.category === filter;
  });

  const handleApply = (job: JobListing) => {
    if (appliedIds[job.id]) return;
    setAppliedIds((prev) => ({ ...prev, [job.id]: true }));
    Alert.alert(
      'Application sent',
      `Your devInsta profile was shared with ${job.company} for ${job.role}.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Jobs" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Filter chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersRow}
          >
            {FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <Pressable
                  key={item}
                  style={[
                    styles.filterChip,
                    isActive && styles.filterChipActive,
                  ]}
                  onPress={() => setFilter(item)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isActive && styles.filterTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Job cards */}
          <View style={styles.jobsList}>
            {visibleJobs.map((job) => {
              const isSaved = Boolean(savedIds[job.id]);
              const isApplied = Boolean(appliedIds[job.id]);

              return (
                <View key={job.id} style={styles.card}>
                  <View style={styles.cardTop}>
                    <View style={styles.companyRow}>
                      <Avatar
                        initials={job.initials}
                        backgroundColor={job.logoColor}
                        size={42}
                      />
                      <View style={styles.roleBlock}>
                        <Text style={styles.roleTitle}>{job.role}</Text>
                        <Text style={styles.companyMeta}>
                          {job.company} · {job.location}
                        </Text>
                      </View>
                    </View>

                    <Pressable
                      onPress={() =>
                        setSavedIds((prev) => ({
                          ...prev,
                          [job.id]: !prev[job.id],
                        }))
                      }
                      hitSlop={10}
                    >
                      <Feather
                        name="bookmark"
                        size={18}
                        color={isSaved ? Colors.accent : Colors.textMuted}
                      />
                    </Pressable>
                  </View>

                  <Text style={styles.salary}>{job.salary}</Text>

                  <View style={styles.tagsRow}>
                    {job.tags.map((tag) => (
                      <View key={tag.label} style={styles.tagChip}>
                        <Text style={[styles.tagText, { color: tag.color }]}>
                          {tag.label}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <Pressable
                    style={({ pressed }) => [
                      styles.applyButton,
                      isApplied && styles.appliedButton,
                      pressed && styles.pressed,
                    ]}
                    onPress={() => handleApply(job)}
                  >
                    <Text
                      style={[
                        styles.applyText,
                        isApplied && styles.appliedText,
                      ]}
                    >
                      {isApplied ? 'Applied ✓' : 'Quick apply'}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 32,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 16,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  filterText: {
    color: Colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: Colors.accentText,
    fontWeight: '700',
  },
  jobsList: {
    gap: 14,
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  roleBlock: {
    flex: 1,
    gap: 3,
  },
  roleTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  companyMeta: {
    color: Colors.textMuted,
    fontSize: 12.5,
  },
  salary: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#181C28',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  applyButton: {
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  appliedButton: {
    backgroundColor: Colors.statusSurface,
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  applyText: {
    color: Colors.accentText,
    fontSize: 14,
    fontWeight: '700',
  },
  appliedText: {
    color: Colors.accent,
  },
  pressed: {
    opacity: 0.84,
  },
});
