import { useRouter } from 'expo-router';
import { Alert, ScrollView, Text, TouchableOpacity } from 'react-native';
import { useClassForm } from '../../hooks/class/use-class-form';
import { sharedStyles } from '../../themes/shared-styles';
import { SchoolClass } from '../../types/school-class';
import { FormField } from '../form-field/form-field';
import { ShiftSelector } from '../shift-selector/shift-selector';

interface ClassFormProps {
  schoolId: string;
  initial?: SchoolClass;
}

export function ClassForm({ schoolId, initial }: ClassFormProps) {
  const router = useRouter();
  const form = useClassForm({ schoolId, initial });

  const onSubmit = async () => {
    if (!form.isValid) {
      Alert.alert('Atenção', 'Preencha todos os campos corretamente.');
      return;
    }

    try {
      const succeeded = await form.handleSubmit();
      if (succeeded) router.back();
    } catch {
      Alert.alert('Erro', `Não foi possível ${initial ? 'atualizar' : 'criar'} a turma.`);
    }
  };

  return (
    <ScrollView
      style={sharedStyles.scrollContainer}
      contentContainerStyle={sharedStyles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <FormField
        label="Nome da Turma *"
        placeholder="Ex: 1º Ano A"
        value={form.name}
        onChangeText={form.setName}
      />

      <Text style={sharedStyles.label}>Turno *</Text>
      <ShiftSelector value={form.shift} onChange={form.setShift} />

      <FormField
        label="Ano Letivo *"
        placeholder="Ex: 2026"
        value={form.year}
        onChangeText={form.setYear}
        keyboardType="numeric"
        maxLength={4}
      />

      <TouchableOpacity
        style={[sharedStyles.btnSubmit, form.isSubmitting && sharedStyles.btnDisabled]}
        onPress={() => void onSubmit()}
        disabled={form.isSubmitting}
      >
        <Text style={sharedStyles.btnSubmitText}>
          {form.isSubmitting ? 'Salvando...' : initial ? 'Salvar Alterações' : 'Salvar Turma'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={sharedStyles.btnCancel} onPress={() => router.back()}>
        <Text style={sharedStyles.btnCancelText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
