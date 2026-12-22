import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  type ProjectArtwork,
  ProjectCard,
  type ProjectTag,
} from '@/components/ProjectCard';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type ProjectItem = {
  id: string;
  title: string;
  author: string;
  description: string;
  upvotes: number;
  tags: ProjectTag[];
  artwork: ProjectArtwork;
};

const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'PulseBoard',
    author: 'aisha.codes',
    description: 'A dashboard kit with charts and dark mode.',
    upvotes: 86,
    tags: [
      { label: 'Flutter', color: '#5EEAD4' },
      { label: 'Open source', color: Colors.accent },
    ],
    artwork: 'dashboard',
  },
  {
    id: 'proj-2',
    title: 'GraphNote',
    author: 'kabir.ml',
    description: 'Notes that link themselves into a map.',
    upvotes: 54,
    tags: [
      { label: 'Python', color: '#FBC057' },
      { label: 'AI', color: '#9580FF' },
    ],
    artwork: 'graph',
  },
];

export default function ProjectsScreen() {
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/explore');
    }
  };

  const handleToggleUpvote = (id: string) => {
    setUpvotedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Projects" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {PROJECTS.map((project) => {
            const isUpvoted = Boolean(upvotedIds[project.id]);
            return (
              <ProjectCard
                key={project.id}
                title={project.title}
                author={project.author}
                description={project.description}
                upvotes={project.upvotes + (isUpvoted ? 1 : 0)}
                upvoted={isUpvoted}
                tags={project.tags}
                artwork={project.artwork}
                onToggleUpvote={() => handleToggleUpvote(project.id)}
                onAuthorPress={() =>
                  router.push({
                    pathname: '/user/[handle]',
                    params: { handle: project.author },
                  })
                }
              />
            );
          })}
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
});
