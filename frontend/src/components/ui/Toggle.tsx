import { Switch } from 'react-native';

interface Props {
  value: boolean;
  onChange: (v: boolean) => void;
  activeColor?: string;
}

export function Toggle({ value, onChange, activeColor = '#6B21A8' }: Props) {
  return <Switch value={value} onValueChange={onChange} trackColor={{ true: activeColor }} thumbColor="#fff" />;
}
