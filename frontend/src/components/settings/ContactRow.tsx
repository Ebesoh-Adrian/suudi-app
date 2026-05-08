import { View, Text, TouchableOpacity } from 'react-native';
import { AvatarCircle } from '@components/ui/AvatarCircle';

interface Props {
  name: string;
  detail: string;
  isHidden?: boolean;
  onToggleHide?: () => void;
  onDelete?: () => void;
}

export function ContactRow({ name, detail, isHidden, onToggleHide, onDelete }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 4, opacity: isHidden ? 0.5 : 1 }}>
      <AvatarCircle name={name} size={40} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={{ fontWeight: '700', color: '#1E1B2E', fontSize: 15 }}>{name}</Text>
        <Text style={{ color: '#6B7280', fontSize: 12 }}>{detail}</Text>
        {isHidden && <Text style={{ color: '#DC2626', fontSize: 11 }}>Hidden from Emergency Hub</Text>}
      </View>
      {onToggleHide && (
        <TouchableOpacity onPress={onToggleHide} style={{ padding: 8 }}>
          <Text style={{ fontSize: 18 }}>{isHidden ? '👁‍🗨' : '👁'}</Text>
        </TouchableOpacity>
      )}
      {onDelete && (
        <TouchableOpacity onPress={onDelete} style={{ padding: 8 }}>
          <Text style={{ color: '#DC2626', fontSize: 18 }}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
