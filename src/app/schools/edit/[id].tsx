import { ActivityIndicator, ScrollView, TouchableOpacity, Text, Alert, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSchoolDetail } from '../../../hooks/school/use-school-details';
import { useSchoolForm } from '../../../hooks/school/use-school-form';
import { FormField } from '../../../components/form-field/form-field';
import { sharedStyles } from '../../../themes/shared-styles';
import { School } from '../../../types/school';

export default function EditSchool() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { school } = useSchoolDetail(id);

  if (!school) {
    return (
      <View style={sharedStyles.centered}>
        <ActivityIndicator color="#2563EB" />
      </View>
    );
  }

  return <EditForm school={school} />;
}

function EditForm({ school }: { school: School }) {
  const router = useRouter();
  const {
    name, setName,
    address, setAddress,
    phone, setPhone,
    principalName, setPrincipalName,
    isValid,
    handleSubmit,
  } = useSchoolForm({ initial: school });

  const onSubmit = () => {
    if (!isValid) {
      Alert.alert('Atenção', 'Nome e endereço são obrigatórios.');
      return;
    }
    handleSubmit();
  };

  return (
    <ScrollView
      style={sharedStyles.scrollContainer}
      contentContainerStyle={sharedStyles.scrollContent}
    >
      <FormField
        label="Nome da Escola *"
        value={name}
        onChangeText={setName}
      />
      <FormField
        label="Endereço *"
        value={address}
        onChangeText={setAddress}
      />
      <FormField
        label="Telefone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <FormField
        label="Diretor(a)"
        value={principalName}
        onChangeText={setPrincipalName}
      />

      <TouchableOpacity style={sharedStyles.btnSubmit} onPress={onSubmit}>
        <Text style={sharedStyles.btnSubmitText}>Salvar Alterações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={sharedStyles.btnCancel} onPress={() => router.back()}>
        <Text style={sharedStyles.btnCancelText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}