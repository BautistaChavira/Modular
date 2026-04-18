import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, ScrollView } from 'react-native';
import { useResponsiveDimensions } from './utils/responsive';
import { Colors, ThemeSpacing, BorderRadii } from './utils/theme';
import ResponsiveButton from './components/ResponsiveButton';
import Card from './components/Card';

interface Pet {
  id: number;
  name: string;
  breed: string;
  age?: number;
  image?: string;
  vaccinated?: boolean;
}

interface MisMascotasProps {
  user: any;
}

const MisMascotas: React.FC<MisMascotasProps> = ({ user }) => {
  const [pets, setPets] = useState<Pet[]>([
    { 
      id: 1, 
      name: 'Firulais', 
      breed: 'Golden Retriever',
      age: 3,
      vaccinated: true,
      image: '🐕'
    },
    { 
      id: 2, 
      name: 'Misi', 
      breed: 'Gato Persa',
      age: 2,
      vaccinated: true,
      image: '🐈'
    },
  ]);

  const { styles: resStyles, isTablet } = useResponsiveDimensions();

  const renderPetCard = ({ item }: { item: Pet }) => (
    <View style={{ 
      paddingHorizontal: ThemeSpacing.md, 
      marginBottom: ThemeSpacing.md,
      flex: isTablet ? 0.5 : 1,
    }}>
      <Card variant="elevated" paddingSize="medium">
        <View style={styles.petHeader}>
          <View style={[
            styles.petImage,
            { 
              width: resStyles.largeFontSize + 20,
              height: resStyles.largeFontSize + 20,
            }
          ]}>
            <Text style={[styles.petEmoji, { fontSize: resStyles.largeFontSize }]}>
              {item.image}
            </Text>
          </View>

          <View style={{ flex: 1, marginLeft: ThemeSpacing.md }}>
            <Text style={[styles.petName, { fontSize: resStyles.mediumFontSize }]}>
              {item.name}
            </Text>
            <Text style={[styles.petBreed, { fontSize: resStyles.baseFontSize }]}>
              {item.breed}
            </Text>
            {item.age && (
              <Text style={[styles.petDetail, { fontSize: resStyles.baseFontSize }]}>
                📅 {item.age} años
              </Text>
            )}
          </View>
        </View>

        <View style={[styles.petInfo, { marginTop: ThemeSpacing.lg }]}>
          {item.vaccinated !== undefined && (
            <View style={styles.infoRow}>
              <Text style={[styles.infoIcon, { fontSize: 18 }]}>
                💉
              </Text>
              <Text style={[styles.infoText, { fontSize: resStyles.baseFontSize }]}>
                {item.vaccinated ? 'Vacunado' : 'Sin vacunas'}
              </Text>
            </View>
          )}
        </View>

        <View style={[styles.cardActions, { marginTop: ThemeSpacing.lg }]}>
          <ResponsiveButton
            title="Editar"
            onPress={() => {}}
            variant="outline"
            size="small"
            style={{ flex: 1, marginRight: ThemeSpacing.sm }}
          />
          <ResponsiveButton
            title="Detalles"
            onPress={() => {}}
            size="small"
            style={{ flex: 1 }}
          />
        </View>
      </Card>
    </View>
  );

  const containerMaxWidth = isTablet ? '80%' : '100%';

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { maxWidth: containerMaxWidth, alignSelf: 'center' }]}>
        <Text style={[styles.title, { fontSize: resStyles.largeFontSize }]}>
          Mis Mascotas 🐾
        </Text>
        <Text style={[styles.subtitle, { fontSize: resStyles.baseFontSize }]}>
          Total: {pets.length} {pets.length === 1 ? 'mascota' : 'mascotas'}
        </Text>
      </View>

      {/* Pets List */}
      <FlatList
        data={pets}
        renderItem={renderPetCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={isTablet ? 2 : 1}
        key={isTablet ? '2' : '1'}
        contentContainerStyle={[
          styles.listContent,
          { paddingHorizontal: isTablet ? 0 : ThemeSpacing.md }
        ]}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyIcon, { fontSize: resStyles.extraLargeFontSize }]}>
              🐾
            </Text>
            <Text style={[styles.emptyText, { fontSize: resStyles.mediumFontSize }]}>
              Sin mascotas registradas
            </Text>
            <Text style={[styles.emptySubtext, { fontSize: resStyles.baseFontSize }]}>
              Agrega tu primera mascota
            </Text>
          </View>
        }
      />

      {/* Add Button */}
      <View style={[
        styles.addButtonContainer,
        { 
          paddingHorizontal: ThemeSpacing.lg,
          paddingVertical: ThemeSpacing.lg,
          maxWidth: containerMaxWidth,
          alignSelf: 'center',
          width: '100%',
        }
      ]}>
        <ResponsiveButton
          title="➕ Agregar Nueva Mascota"
          onPress={() => {}}
          size="large"
          fullWidth
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: ThemeSpacing.lg,
    paddingVertical: ThemeSpacing.lg,
    backgroundColor: Colors.primary,
  },
  title: {
    fontWeight: '700',
    color: Colors.textOnPrimary,
  },
  subtitle: {
    color: Colors.primaryLight,
    marginTop: ThemeSpacing.sm,
  },
  listContent: {
    flexGrow: 1,
    paddingVertical: ThemeSpacing.lg,
  },
  petHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petImage: {
    borderRadius: BorderRadii.md,
    backgroundColor: Colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  petEmoji: {
    fontWeight: '700',
  },
  petName: {
    fontWeight: '700',
    color: Colors.textDark,
  },
  petBreed: {
    color: Colors.textMedium,
    marginTop: ThemeSpacing.xs,
  },
  petDetail: {
    color: Colors.textLight,
    marginTop: ThemeSpacing.xs,
  },
  petInfo: {
    paddingTop: ThemeSpacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ThemeSpacing.sm,
  },
  infoIcon: {
    marginRight: ThemeSpacing.md,
  },
  infoText: {
    color: Colors.textMedium,
    fontWeight: '500',
  },
  cardActions: {
    flexDirection: 'row',
    gap: ThemeSpacing.md,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    marginBottom: ThemeSpacing.lg,
  },
  emptyText: {
    fontWeight: '600',
    color: Colors.textDark,
  },
  emptySubtext: {
    color: Colors.textLight,
    marginTop: ThemeSpacing.md,
  },
  addButtonContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
});

export default MisMascotas;