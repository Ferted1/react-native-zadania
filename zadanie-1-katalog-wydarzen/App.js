import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

const categories = ["Wszystkie", "Nauka", "Sport", "Muzyka", "Film"];

const initialEvents = [
  {
    id: "1",
    title: "Noc naukowców",
    date: "12 czerwca 2026",
    category: "Nauka",
    location: "Katowice",
    favorite: false,
    badge: "Nowe"
  },
  {
    id: "2",
    title: "Turniej siatkówki akademickiej",
    date: "15 czerwca 2026",
    category: "Sport",
    location: "Dąbrowa Górnicza",
    favorite: true,
    badge: "Popularne"
  },
  {
    id: "3",
    title: "Koncert letni na kampusie",
    date: "20 czerwca 2026",
    category: "Muzyka",
    location: "Gliwice",
    favorite: false,
    badge: "Nowe"
  },
  {
    id: "4",
    title: "Wieczór filmowy studentów",
    date: "24 czerwca 2026",
    category: "Film",
    location: "Tychy",
    favorite: false,
    badge: "Popularne"
  },
  {
    id: "5",
    title: "Warsztaty z robotyki",
    date: "28 czerwca 2026",
    category: "Nauka",
    location: "Jaworzno",
    favorite: true,
    badge: "Nowe"
  },
  {
    id: "6",
    title: "Bieg charytatywny",
    date: "30 czerwca 2026",
    category: "Sport",
    location: "Sosnowiec",
    favorite: false,
    badge: "Popularne"
  }
];

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.appTitle}>Katalog wydarzeń</Text>
      <Text style={styles.appDescription}>
        Znajdź wydarzenie, przefiltruj kategorię i zapisz je jako ulubione.
      </Text>
    </View>
  );
}

function CategoryFilter({ category, activeCategory, onPress }) {
  const isActive = category === activeCategory;

  return (
    <Pressable
      onPress={() => onPress(category)}
      style={[styles.categoryButton, isActive && styles.categoryButtonActive]}
    >
      <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>
        {category}
      </Text>
    </Pressable>
  );
}

function EventCard({ title, date, category, location, favorite, badge, onToggleFavorite }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTopRow}>
        <Text style={styles.badge}>{badge}</Text>
        <Text style={styles.categoryLabel}>{category}</Text>
      </View>

      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardInfo}>📅 {date}</Text>
      <Text style={styles.cardInfo}>📍 {location}</Text>

      <Pressable
        onPress={onToggleFavorite}
        style={[styles.favoriteButton, favorite && styles.favoriteButtonActive]}
      >
        <Text style={[styles.favoriteButtonText, favorite && styles.favoriteButtonTextActive]}>
          {favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
        </Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [events, setEvents] = useState(initialEvents);
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("Wszystkie");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const visibleEvents = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return events.filter((event) => {
      const matchesText = event.title.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        activeCategory === "Wszystkie" || event.category === activeCategory;
      const matchesFavorites = !onlyFavorites || event.favorite;

      return matchesText && matchesCategory && matchesFavorites;
    });
  }, [events, searchText, activeCategory, onlyFavorites]);

  function toggleFavorite(id) {
    setEvents((currentEvents) =>
      currentEvents.map((event) =>
        event.id === id ? { ...event, favorite: !event.favorite } : event
      )
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={visibleEvents}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <Header />

            <TextInput
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Szukaj wydarzenia..."
              placeholderTextColor="#8a8a8a"
            />

            <View style={styles.filtersWrapper}>
              {categories.map((category) => (
                <CategoryFilter
                  key={category}
                  category={category}
                  activeCategory={activeCategory}
                  onPress={setActiveCategory}
                />
              ))}
            </View>

            <Pressable
              onPress={() => setOnlyFavorites((currentValue) => !currentValue)}
              style={[styles.onlyFavoritesButton, onlyFavorites && styles.onlyFavoritesButtonActive]}
            >
              <Text
                style={[
                  styles.onlyFavoritesText,
                  onlyFavorites && styles.onlyFavoritesTextActive
                ]}
              >
                {onlyFavorites ? "Pokazujesz tylko ulubione" : "Pokaż tylko ulubione"}
              </Text>
            </Pressable>

            <Text style={styles.resultsCounter}>
              Widoczne wyniki: {visibleEvents.length}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <EventCard
            title={item.title}
            date={item.date}
            category={item.category}
            location={item.location}
            favorite={item.favorite}
            badge={item.badge}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Brak wydarzeń spełniających kryteria.</Text>
        }
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f4f5fb"
  },
  listContent: {
    padding: 20,
    paddingBottom: 36
  },
  header: {
    marginBottom: 18
  },
  appTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#17122b"
  },
  appDescription: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: "#5d5a70"
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#deddf0",
    marginBottom: 14,
    color: "#17122b"
  },
  filtersWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#deddf0"
  },
  categoryButtonActive: {
    backgroundColor: "#4c2bd9",
    borderColor: "#4c2bd9"
  },
  categoryText: {
    color: "#4d4a60",
    fontWeight: "700"
  },
  categoryTextActive: {
    color: "#ffffff"
  },
  onlyFavoritesButton: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#deddf0",
    marginBottom: 12
  },
  onlyFavoritesButtonActive: {
    backgroundColor: "#fff1c7",
    borderColor: "#f0b429"
  },
  onlyFavoritesText: {
    color: "#4d4a60",
    fontWeight: "700"
  },
  onlyFavoritesTextActive: {
    color: "#8a5b00"
  },
  resultsCounter: {
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "700",
    color: "#17122b"
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#e3e1f4"
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  badge: {
    backgroundColor: "#eee9ff",
    color: "#4c2bd9",
    fontWeight: "800",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: "hidden"
  },
  categoryLabel: {
    color: "#77738a",
    fontWeight: "700"
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#17122b",
    marginBottom: 8
  },
  cardInfo: {
    color: "#5d5a70",
    fontSize: 15,
    marginTop: 3
  },
  favoriteButton: {
    marginTop: 16,
    borderRadius: 14,
    paddingVertical: 12,
    backgroundColor: "#f1f0fa",
    alignItems: "center"
  },
  favoriteButtonActive: {
    backgroundColor: "#4c2bd9"
  },
  favoriteButtonText: {
    color: "#4c2bd9",
    fontWeight: "800"
  },
  favoriteButtonTextActive: {
    color: "#ffffff"
  },
  emptyText: {
    marginTop: 20,
    textAlign: "center",
    color: "#77738a",
    fontSize: 16
  }
});
