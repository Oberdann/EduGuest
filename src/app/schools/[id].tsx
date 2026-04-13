import { View, Text, FlatList, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SchoolClass } from '../../types/school-class';
import { useSchoolDetail } from '../../hooks/school/use-school-details';
import { useClasses } from '../../hooks/class/use-classes';
import { sharedStyles } from '../../themes/shared-styles';
import { schoolDetailStyles as styles } from './[id].styles';

export default function SchoolDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { school } = useSchoolDetail(id);
    const { classes, deleteSchoolClass, isLoading } = useClasses(id);

    if (!school) {
        return (
            <View style={sharedStyles.centered}>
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
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => deleteSchoolClass(item.id),
                },
            ]
        );
    };

    return (
        <View style={sharedStyles.container}>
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
                contentContainerStyle={sharedStyles.list}
                ListEmptyComponent={
                    <Text style={sharedStyles.empty}>
                        {isLoading ? 'Carregando...' : 'Nenhuma turma cadastrada.'}
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={sharedStyles.card}>
                        <View style={sharedStyles.cardBody}>
                            <Text style={sharedStyles.cardTitle}>{item.name}</Text>
                            <Text style={sharedStyles.cardSub}>{item.shift} · {item.year}</Text>
                        </View>
                        <View style={sharedStyles.cardActions}>
                            <TouchableOpacity
                                style={sharedStyles.btnEdit}
                                onPress={() => router.push(`/classes/edit/${item.name}?schoolId=${id}`)}
                            >
                                <Text style={sharedStyles.btnActionText}>Editar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={sharedStyles.btnDelete}
                                onPress={() => handleDelete(item)}
                            >
                                <Text style={sharedStyles.btnActionText}>Excluir</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <TouchableOpacity
                style={sharedStyles.fab}
                onPress={() => router.push(`/classes/new?schoolId=${id}`)}
            >
                <Text style={sharedStyles.fabText}>+ Nova Turma</Text>
            </TouchableOpacity>
        </View>
    );
}