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
import { SchoolClass } from '../../../types/school-class';
import { useClassDetail } from '../../../hooks/class/use-class-detail';
import { useClassForm } from '../../../hooks/class/use-class-form';

const SHIFTS: SchoolClass['shift'][] = ['Manhã', 'Tarde', 'Noite', 'Integral'];

export default function EditClass() {
  const { id, schoolId } = useLocalSearchParams<{ id: string; schoolId: string }>();
  const { schoolClass } = useClassDetail(id, schoolId);

  if (!schoolClass) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#2563EB" />
      </View>
    );
  }

  return <EditForm schoolClass={schoolClass} schoolId={schoolId} />;
}

function EditForm({ schoolClass, schoolId }: { schoolClass: SchoolClass; schoolId: string }) {
  const router = useRouter();
  const { name, setName, shift, setShift, year, setYear, isValid, handleSubmit } = useClassForm({
    schoolId,
    initial: schoolClass,
  });

  const onSubmit = () => {
    if (!isValid) {
      Alert.alert('Atenção', 'Preencha todos os campos corretamente.');
      return;
    }
    handleSubmit();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nome da Turma *</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#64748B"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Turno *</Text>
      <View style={styles.shiftRow}>
        {SHIFTS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.shiftBtn, shift === s && styles.shiftBtnActive]}
            onPress={() => setShift(s)}
          >
            <Text style={[styles.shiftText, shift === s && styles.shiftTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Ano Letivo *</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#64748B"
        value={year}
        onChangeText={setYear}
        keyboardType="numeric"
        maxLength={4}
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
  btnCancel: {
    alignItems: 'center',
    marginTop: 8,
    padding: 16,
  },
  btnCancelText: {
    color: '#64748B',
    fontSize: 15,
  },
  btnSubmit: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 12,
    marginTop: 32,
    padding: 16,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  centered: {
    alignItems: 'center',
    backgroundColor: '#0F172A',
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    backgroundColor: '#0F172A',
    flex: 1,
  },
  content: {
    padding: 24,
  },
  input: {
    backgroundColor: '#1E293B',
    borderRadius: 10,
    color: '#F8FAFC',
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  label: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 6,
    marginTop: 16,
    textTransform: 'uppercase',
  },
  shiftBtn: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  shiftBtnActive: {
    backgroundColor: '#2563EB',
  },
  shiftRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  shiftText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  shiftTextActive: {
    color: '#fff',
  },
});
