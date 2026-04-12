import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSchoolDetail } from '../../../hooks/school/use-school-details';
import { useSchoolForm } from '../../../hooks/school/use-school-form';

export default function EditSchool() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { school } = useSchoolDetail(id);

  if (!school) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#2563EB" />
      </View>
    );
  }

  return <EditForm school={school} />;
}

function EditForm({ school }: { school: NonNullable<ReturnType<typeof useSchoolDetail>['school']> }) {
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
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nome da Escola *</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#64748B"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Endereço *</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#64748B"
        value={address}
        onChangeText={setAddress}
      />

      <Text style={styles.label}>Telefone</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#64748B"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Diretor(a)</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#64748B"
        value={principalName}
        onChangeText={setPrincipalName}
      />

      <TouchableOpacity style={styles.btnSubmit} onPress={onSubmit}>
        <Text style={styles.btnText}>Salvar Alterações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnCancel} onPress={() => router.back()}>
        <Text style={styles.btnCancelText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 24,
  },
  label: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#1E293B',
    color: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
  },
  btnSubmit: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  btnCancel: {
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  btnCancelText: {
    color: '#64748B',
    fontSize: 15,
  },
});

