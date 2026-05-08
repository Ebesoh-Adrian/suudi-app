import { TouchableOpacity, Text } from 'react-native';

interface Props {
  answer: 'yes' | 'no';
  onPress: () => void;
  disabled?: boolean;
  state?: 'idle' | 'correct' | 'wrong';
}

const CONFIG = {
  yes: { label: '✅  YES', idle: '#16A34A', light: '#DCFCE7' },
  no:  { label: '❌  NO',  idle: '#DC2626', light: '#FEE2E2' },
};

export function QuizAnswerButton({ answer, onPress, disabled, state = 'idle' }: Props) {
  const cfg = CONFIG[answer];
  const bg  = state === 'correct' ? cfg.light : state === 'wrong' ? '#FFF' : cfg.idle;
  const txt = state === 'idle' ? '#fff' : cfg.idle;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{ backgroundColor: bg, borderRadius: 20, paddingVertical: 22, paddingHorizontal: 32, alignItems: 'center', flex: 1, marginHorizontal: 6, borderWidth: state !== 'idle' ? 2 : 0, borderColor: cfg.idle }}
      activeOpacity={0.85}
    >
      <Text style={{ color: txt, fontSize: 20, fontWeight: '700' }}>{cfg.label}</Text>
    </TouchableOpacity>
  );
}
