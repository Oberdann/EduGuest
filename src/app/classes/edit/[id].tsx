import { ActivityIndicator, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ClassForm } from '../../../components/class-form/class-form';
import { useClassDetail } from '../../../hooks/class/use-class-detail';
import { sharedStyles } from '../../../themes/shared-styles';
import { colors } from '../../../themes/theme';

export default function EditClass() {
  const { id, schoolId } = useLocalSearchParams<{ id: string; schoolId: string }>();
  const { schoolClass, isLoading, error, isMissing } = useClassDetail(id, schoolId);

  if (!schoolClass && (isLoading || (!error && !isMissing))) {
    return (
      <View style={sharedStyles.centered}>
        <ActivityIndicator color={colors.brandPrimary} />
      </View>
    );
  }

  if (!schoolClass) {
    return (
      <View style={sharedStyles.centered}>
        <Text style={sharedStyles.empty}>
          {error ?? (isMissing ? 'Turma não encontrada.' : 'Não foi possível carregar a turma.')}
        </Text>
      </View>
    );
  }

  return <ClassForm schoolId={schoolId} initial={schoolClass} />;
}
