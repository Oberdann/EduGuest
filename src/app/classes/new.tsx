import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ClassForm } from '../../components/class-form/class-form';
import { sharedStyles } from '../../themes/shared-styles';

export default function NewClass() {
  const { schoolId } = useLocalSearchParams<{ schoolId: string }>();

  if (!schoolId) {
    return (
      <View style={sharedStyles.centered}>
        <Text style={sharedStyles.empty}>Escola não informada.</Text>
      </View>
    );
  }

  return <ClassForm schoolId={schoolId} />;
}
