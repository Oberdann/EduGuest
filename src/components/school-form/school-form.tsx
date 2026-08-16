import { useRouter } from 'expo-router';
import { Alert, ScrollView, Text, TouchableOpacity } from 'react-native';
import { useSchoolForm } from '../../hooks/school/use-school-form';
import { School } from '../../types/school';
import { sharedStyles } from '../../themes/shared-styles';
import { FormField } from '../form-field/form-field';

interface SchoolFormProps {
  initial?: School;
}

export function SchoolForm({ initial }: SchoolFormProps) {
  const router = useRouter();
  const form = useSchoolForm({ initial });

  const onSubmit = async () => {
    if (!form.isValid) {
      Alert.alert('Atenção', 'Nome e endereço são obrigatórios.');
      return;
    }

    try {
      const succeeded = await form.handleSubmit();
      if (succeeded) router.back();
    } catch {
      Alert.alert('Erro', `Não foi possível ${initial ? 'atualizar' : 'criar'} a escola.`);
    }
  };

  return (
    <ScrollView
      style={sharedStyles.scrollContainer}
      contentContainerStyle={sharedStyles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <FormField
        label="Nome da Escola *"
        placeholder="Ex: Escola Municipal João XXIII"
        value={form.name}
        onChangeText={form.setName}
      />
      <FormField
        label="Endereço *"
        placeholder="Ex: Rua das Flores, 123"
        value={form.address}
        onChangeText={form.setAddress}
      />
      <FormField
        label="Telefone"
        placeholder="Ex: (92) 3333-1111"
        value={form.phone}
        onChangeText={form.setPhone}
        keyboardType="phone-pad"
      />
      <FormField
        label="Diretor(a)"
        placeholder="Ex: Maria Silva"
        value={form.principalName}
        onChangeText={form.setPrincipalName}
      />

      <TouchableOpacity
        style={[sharedStyles.btnSubmit, form.isSubmitting && sharedStyles.btnDisabled]}
        onPress={() => void onSubmit()}
        disabled={form.isSubmitting}
      >
        <Text style={sharedStyles.btnSubmitText}>
          {form.isSubmitting ? 'Salvando...' : initial ? 'Salvar Alterações' : 'Salvar Escola'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={sharedStyles.btnCancel} onPress={() => router.back()}>
        <Text style={sharedStyles.btnCancelText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
