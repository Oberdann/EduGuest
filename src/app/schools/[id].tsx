import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SchoolClass } from '../../types/school-class';
import { useSchoolDetail } from '../../hooks/school/use-school-details';
import { useClasses } from '../../hooks/class/use-classes';


export default function SchoolDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { school } = useSchoolDetail(id);
    const { classes, deleteSchoolClass, isLoading } = useClasses(id);

    if (!school) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator color="#2563EB" />
            </View>
        );
    }

    const handleDelete = (item: SchoolClass) => {
        Alert.alert(
            'Excluir Turma',
            `Deseja excluir "${item.name}"?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Excluir', style: 'destructive', onPress: () => deleteSchoolClass(item.id) },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.schoolName}>{school.name}</Text>
                <Text style={styles.schoolAddress}>{school.address}</Text>
                {!!school.principalName && (
                    <Text style={styles.schoolInfo}>Diretor(a): {school.principalName}</Text>
                )}
                {!!school.phone && (
                    <Text style={styles.schoolInfo}>Tel: {school.phone}</Text>
                )}
            </View>

            <Text style={styles.sectionTitle}>Turmas</Text>

            <FlatList
                data={classes}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        {isLoading ? 'Carregando...' : 'Nenhuma turma cadastrada.'}
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.cardBody}>
                            <Text style={styles.cardTitle}>{item.name}</Text>
                            <Text style={styles.cardSub}>{item.shift} · {item.year}</Text>
                        </View>
                        <View style={styles.cardActions}>
                            <TouchableOpacity
                                style={styles.btnEdit}
                                onPress={() => router.push(`/classes/edit/${item.id}?schoolId=${id}`)}
                            >
                                <Text style={styles.btnText}>Editar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.btnDelete}
                                onPress={() => handleDelete(item)}
                            >
                                <Text style={styles.btnText}>Excluir</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push(`/classes/new?schoolId=${id}`)}
            >
                <Text style={styles.fabText}>+ Nova Turma</Text>
            </TouchableOpacity>
        </View>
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
        padding: 16,
    },
    header: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
    },
    schoolName: {
        color: '#F8FAFC',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    schoolAddress: {
        color: '#94A3B8',
        fontSize: 14,
        marginBottom: 4,
    },
    schoolInfo: {
        color: '#64748B',
        fontSize: 13,
        marginTop: 2,
    },
    sectionTitle: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 12,
    },
    list: {
        paddingBottom: 100,
    },
    empty: {
        color: '#64748B',
        textAlign: 'center',
        marginTop: 40,
        fontSize: 15,
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        marginBottom: 12,
        overflow: 'hidden',
    },
    cardBody: {
        padding: 16,
    },
    cardTitle: {
        color: '#F8FAFC',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    cardSub: {
        color: '#94A3B8',
        fontSize: 13,
    },
    cardActions: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: '#0F172A',
    },
    btnEdit: {
        flex: 1,
        padding: 10,
        alignItems: 'center',
        backgroundColor: '#1D4ED8',
    },
    btnDelete: {
        flex: 1,
        padding: 10,
        alignItems: 'center',
        backgroundColor: '#DC2626',
    },
    btnText: {
        color: '#F8FAFC',
        fontWeight: '600',
        fontSize: 13,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        left: 16,
        right: 16,
        backgroundColor: '#2563EB',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
    },
    fabText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
});