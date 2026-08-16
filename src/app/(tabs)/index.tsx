import { View, Text, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { School } from '../../types/school';
import { useSchools } from '../../hooks/school/use-school';
import { sharedStyles } from '../../themes/shared-styles';
import { schoolsScreenStyles as styles } from './index.styles';
import { colors } from '../../themes/theme';

export default function SchoolsScreen() {
  const router = useRouter();
  const { schools, deleteSchool, isLoading, error, search, setSearch } = useSchools();

  const handleDelete = (school: School) => {
    Alert.alert('Excluir Escola', `Deseja excluir "${school.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          void deleteSchool(school.id).catch(() => {
            Alert.alert('Erro', 'Não foi possível excluir a escola.');
          });
        },
      },
    ]);
  };

  return (
    <View style={sharedStyles.container}>
      <TextInput
        style={styles.search}
        placeholder="Buscar escola..."
        placeholderTextColor={colors.textMuted}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={schools}
        keyExtractor={(item) => item.id}
        contentContainerStyle={sharedStyles.list}
        ListEmptyComponent={
          <Text style={sharedStyles.empty}>
            {isLoading ? 'Carregando...' : (error ?? 'Nenhuma escola encontrada.')}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={sharedStyles.card}>
            <TouchableOpacity
              style={sharedStyles.cardBody}
              onPress={() => router.push(`/schools/${item.id}`)}
            >
              <Text style={sharedStyles.cardTitle}>{item.name}</Text>
              <Text style={sharedStyles.cardSub}>{item.address}</Text>
            </TouchableOpacity>

            <View style={sharedStyles.cardActions}>
              <TouchableOpacity
                style={sharedStyles.btnEdit}
                onPress={() => router.push(`/schools/edit/${item.id}`)}
              >
                <Text style={sharedStyles.btnActionText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={sharedStyles.btnDelete} onPress={() => handleDelete(item)}>
                <Text style={sharedStyles.btnActionText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity style={sharedStyles.fab} onPress={() => router.push('/schools/new')}>
        <Text style={sharedStyles.fabText}>+ Nova Escola</Text>
      </TouchableOpacity>
    </View>
  );
}
