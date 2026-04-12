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
    const {
        name, setName,
        shift, setShift,
        year, setYear,
        isValid,
        handleSubmit,
    } = useClassForm({ schoolId, initial: schoolClass });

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
                        <Text style={[styles.shiftText, shift === s && styles.shiftTextActive]}>
                            {s}
                        </Text>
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
    shiftRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    shiftBtn: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: '#1E293B',
    },
    shiftBtnActive: {
        backgroundColor: '#2563EB',
    },
    shiftText: {
        color: '#94A3B8',
        fontWeight: '600',
        fontSize: 14,
    },
    shiftTextActive: {
        color: '#fff',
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