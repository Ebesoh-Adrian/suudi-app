import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@hooks/useLanguage';
import { useProgress } from '@hooks/useProgress';
import modules from '@config/modules.json';

const STATUS_COLORS = { completed: '#0D9488', active: '#6B21A8', locked: '#E5E7EB' };
const STATUS_ICONS  = { completed: '✅', active: '▶', locked: '🔒' };

export default function LearnScreen() {
  const router = useRouter();
  const { t }  = useLanguage();
  const { isCompleted, isUnlocked } = useProgress();

  const getStatus = (id: string, order: number) => {
    if (isCompleted(id))         return 'completed';
    if (isUnlocked(id, order))   return 'active';
    return 'locked';
  };

  return (
    <SafeAreaView className="flex-1 bg-off-white" edges={['top']}>
      {/* Header */}
      <View className="bg-purple-deep pb-6 px-5 pt-4 rounded-b-3xl">
        <Text className="text-white text-2xl font-bold">{t.learn.title}</Text>
        <Text className="text-purple-soft text-sm mt-1">{t.learn.subtitle}</Text>
        <View className="mt-3 bg-white/10 self-start px-3 py-1 rounded-full">
          <Text className="text-purple-soft text-xs font-semibold">
            {t.learn.progress(modules.filter(m => isCompleted(m.id)).length)}
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-text-muted text-xs uppercase tracking-widest mb-3 font-semibold">YOUR MODULES</Text>
        {modules.map((mod) => {
          const status = getStatus(mod.id, mod.order);
          const color  = STATUS_COLORS[status];
          return (
            <TouchableOpacity
              key={mod.id}
              onPress={() => status !== 'locked' && router.push(`/(tabs)/learn/${mod.id}` as any)}
              className="bg-white rounded-2xl mb-3 flex-row items-center overflow-hidden shadow-sm"
              style={{ opacity: status === 'locked' ? 0.55 : 1 }}
              activeOpacity={status === 'locked' ? 1 : 0.8}
            >
              {/* Left color accent */}
              <View style={{ width: 4, alignSelf: 'stretch', backgroundColor: color }} />
              {/* Number badge */}
              <View className="w-10 h-10 rounded-full items-center justify-center mx-3" style={{ backgroundColor: color }}>
                <Text className="text-white font-bold text-base">{mod.order}</Text>
              </View>
              {/* Text */}
              <View className="flex-1 py-4">
                <Text className="text-text-dark font-bold text-base">{mod.title}</Text>
                <Text className="text-text-muted text-xs mt-0.5">{mod.topic}</Text>
              </View>
              {/* Status icon */}
              <Text className="text-2xl px-4">{STATUS_ICONS[status]}</Text>
            </TouchableOpacity>
          );
        })}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
