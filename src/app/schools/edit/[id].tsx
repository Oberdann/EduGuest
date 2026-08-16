import { ActivityIndicator, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SchoolForm } from '../../../components/school-form/school-form';
import { useSchoolDetail } from '../../../hooks/school/use-school-details';
import { sharedStyles } from '../../../themes/shared-styles';
import { colors } from '../../../themes/theme';

export default function EditSchool() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { school, isLoading, error, isMissing } = useSchoolDetail(id);

  if (!school && (isLoading || (!error && !isMissing))) {
    return (
      <View style={sharedStyles.centered}>
        <ActivityIndicator color={colors.brandPrimary} />
      </View>
    );
  }

  if (!school) {
    return (
      <View style={sharedStyles.centered}>
        <Text style={sharedStyles.empty}>
          {error ?? (isMissing ? 'Escola não encontrada.' : 'Não foi possível carregar a escola.')}
        </Text>
      </View>
    );
  }

  return <SchoolForm initial={school} />;
}
