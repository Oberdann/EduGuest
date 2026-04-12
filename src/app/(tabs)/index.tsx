import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { School } from '../../types/school';
import { useSchools } from '../../hooks/use-school';

export default function SchoolsScreen() {
  const router = useRouter();

  const { schools, deleteSchool, isLoading, search, setSearch } = useSchools();

  const handleDelete = (school: School) => {
    Alert.alert(
      'Excluir Escola',
      `Deseja excluir "${school.name}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => deleteSchool(school.id) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Buscar escola..."
        placeholderTextColor="#64748B"
        value={search}
        onChangeText={setSearch}
      />


      <FlatList
        data={schools}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {isLoading ? 'Carregando...' : 'Nenhuma escola encontrada.'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.cardBody}
              onPress={() => router.push(`/schools/${item.id}`)}
            >
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSub}>{item.address}</Text>
            </TouchableOpacity>

            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.btnEdit}
                onPress={() => router.push(`/schools/edit/${item.id}`)}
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
        onPress={() => router.push('/schools/new')}
      >
        <Text style={styles.fabText}>+ Nova Escola</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 16,
  },
  search: {
    backgroundColor: '#1E293B',
    color: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 16,
    fontSize: 15,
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