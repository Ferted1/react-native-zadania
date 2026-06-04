import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

const bioLimit = 120;

function ProfileCard({ name, city, bio, darkMode }) {
  return (
    <View style={[styles.profileCard, darkMode && styles.darkCard]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
      </View>

      <View style={styles.profileTextWrapper}>
        <Text style={[styles.profileName, darkMode && styles.darkText]}>{name}</Text>
        <Text style={[styles.profileCity, darkMode && styles.darkMutedText]}>{city}</Text>
        <Text style={[styles.profileBio, darkMode && styles.darkMutedText]}>{bio}</Text>
      </View>
    </View>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  secureTextEntry,
  darkMode
}) {
  return (
    <View style={styles.fieldWrapper}>
      <Text style={[styles.label, darkMode && styles.darkText]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.bioInput,
          darkMode && styles.darkInput
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={darkMode ? "#9a96ab" : "#8a8a8a"}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

function SettingsRow({ title, description, onPress, active, danger, darkMode }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.settingsRow,
        darkMode && styles.darkSettingsRow,
        danger && styles.dangerRow
      ]}
    >
      <View>
        <Text
          style={[
            styles.settingsTitle,
            darkMode && styles.darkText,
            danger && styles.dangerText
          ]}
        >
          {title}
        </Text>
        <Text style={[styles.settingsDescription, darkMode && styles.darkMutedText]}>
          {description}
        </Text>
      </View>

      <Text
        style={[
          styles.settingsStatus,
          active && styles.settingsStatusActive,
          danger && styles.dangerText
        ]}
      >
        {danger ? "→" : active ? "ON" : "OFF"}
      </Text>
    </Pressable>
  );
}

export default function App() {
  const [form, setForm] = useState({
    name: "Anna Nowak",
    email: "anna.nowak@example.com",
    city: "Katowice",
    bio: "Studentka informatyki, zainteresowana projektowaniem aplikacji mobilnych.",
    password: "haslo123"
  });

  const [savedProfile, setSavedProfile] = useState(form);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [privacy, setPrivacy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function updateField(fieldName, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [fieldName]: value
    }));
  }

  function saveChanges() {
    if (form.name.trim().length === 0) {
      setMessage("Błąd: imię nie może być puste.");
      setMessageType("error");
      return;
    }

    if (!form.email.includes("@")) {
      setMessage("Błąd: e-mail musi zawierać znak @.");
      setMessageType("error");
      return;
    }

    if (form.bio.length > bioLimit) {
      setMessage(`Błąd: bio nie może mieć więcej niż ${bioLimit} znaków.`);
      setMessageType("error");
      return;
    }

    setSavedProfile(form);
    setMessage("Sukces: dane profilu zostały zapisane.");
    setMessageType("success");
  }

  const isBioTooLong = form.bio.length > bioLimit;

  return (
    <SafeAreaView style={[styles.screen, darkMode && styles.darkScreen]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, darkMode && styles.darkText]}>
          Panel użytkownika
        </Text>
        <Text style={[styles.subtitle, darkMode && styles.darkMutedText]}>
          Edytuj dane profilu, sprawdź walidację formularza i dostosuj ustawienia aplikacji.
        </Text>

        <ProfileCard
          name={savedProfile.name}
          city={savedProfile.city}
          bio={savedProfile.bio}
          darkMode={darkMode}
        />

        <View style={[styles.section, darkMode && styles.darkCard]}>
          <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>
            Edycja danych
          </Text>

          <FormField
            label="Imię"
            value={form.name}
            onChangeText={(value) => updateField("name", value)}
            placeholder="Wpisz imię"
            darkMode={darkMode}
          />

          <FormField
            label="E-mail"
            value={form.email}
            onChangeText={(value) => updateField("email", value)}
            placeholder="Wpisz e-mail"
            darkMode={darkMode}
          />

          <FormField
            label="Miasto"
            value={form.city}
            onChangeText={(value) => updateField("city", value)}
            placeholder="Wpisz miasto"
            darkMode={darkMode}
          />

          <FormField
            label="Bio"
            value={form.bio}
            onChangeText={(value) => updateField("bio", value)}
            placeholder="Napisz kilka zdań o sobie"
            multiline
            darkMode={darkMode}
          />

          <Text
            style={[
              styles.counter,
              darkMode && styles.darkMutedText,
              isBioTooLong && styles.counterError
            ]}
          >
            {form.bio.length}/{bioLimit} znaków
          </Text>

          <View style={styles.passwordTopRow}>
            <Text style={[styles.label, darkMode && styles.darkText]}>Hasło</Text>
            <Pressable onPress={() => setShowPassword((currentValue) => !currentValue)}>
              <Text style={styles.showPasswordText}>
                {showPassword ? "Ukryj" : "Pokaż"}
              </Text>
            </Pressable>
          </View>

          <TextInput
            style={[styles.input, darkMode && styles.darkInput]}
            value={form.password}
            onChangeText={(value) => updateField("password", value)}
            secureTextEntry={!showPassword}
            placeholder="Wpisz hasło"
            placeholderTextColor={darkMode ? "#9a96ab" : "#8a8a8a"}
          />

          <Pressable style={styles.saveButton} onPress={saveChanges}>
            <Text style={styles.saveButtonText}>Zapisz zmiany</Text>
          </Pressable>

          {message.length > 0 && (
            <Text
              style={[
                styles.message,
                messageType === "success" ? styles.successMessage : styles.errorMessage
              ]}
            >
              {message}
            </Text>
          )}
        </View>

        <View style={[styles.section, darkMode && styles.darkCard]}>
          <Text style={[styles.sectionTitle, darkMode && styles.darkText]}>
            Ustawienia
          </Text>

          <SettingsRow
            title="Powiadomienia"
            description="Informacje o nowych aktywnościach"
            active={notifications}
            onPress={() => setNotifications((currentValue) => !currentValue)}
            darkMode={darkMode}
          />

          <SettingsRow
            title="Prywatność"
            description="Ukryj profil przed wyszukiwaniem"
            active={privacy}
            onPress={() => setPrivacy((currentValue) => !currentValue)}
            darkMode={darkMode}
          />

          <SettingsRow
            title="Ciemny motyw"
            description="Zmień wygląd całego ekranu"
            active={darkMode}
            onPress={() => setDarkMode((currentValue) => !currentValue)}
            darkMode={darkMode}
          />

          <SettingsRow
            title="O aplikacji"
            description="Wersja demonstracyjna panelu użytkownika"
            active={false}
            onPress={() => setMessage("To przykładowy ekran wykonany w React Native.")}
            darkMode={darkMode}
          />

          <SettingsRow
            title="Wyloguj"
            description="Zakończ bieżącą sesję użytkownika"
            danger
            active={false}
            onPress={() => {
              setMessage("Użytkownik został wylogowany demonstracyjnie.");
              setMessageType("success");
            }}
            darkMode={darkMode}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f4f5fb"
  },
  darkScreen: {
    backgroundColor: "#11111a"
  },
  content: {
    padding: 20,
    paddingBottom: 36
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#17122b"
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: "#5d5a70",
    marginBottom: 18
  },
  profileCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e3e1f4"
  },
  darkCard: {
    backgroundColor: "#1d1c2a",
    borderColor: "#343149"
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#4c2bd9",
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "800"
  },
  profileTextWrapper: {
    flex: 1
  },
  profileName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#17122b"
  },
  profileCity: {
    marginTop: 3,
    color: "#5d5a70",
    fontWeight: "700"
  },
  profileBio: {
    marginTop: 6,
    color: "#5d5a70",
    lineHeight: 20
  },
  section: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e3e1f4"
  },
  sectionTitle: {
    color: "#17122b",
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 14
  },
  fieldWrapper: {
    marginBottom: 12
  },
  label: {
    color: "#17122b",
    fontWeight: "800",
    marginBottom: 7
  },
  input: {
    backgroundColor: "#f7f7fc",
    borderColor: "#deddf0",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#17122b",
    fontSize: 15
  },
  darkInput: {
    backgroundColor: "#151521",
    borderColor: "#38354d",
    color: "#ffffff"
  },
  bioInput: {
    minHeight: 90,
    textAlignVertical: "top"
  },
  counter: {
    textAlign: "right",
    color: "#5d5a70",
    marginBottom: 12,
    fontWeight: "700"
  },
  counterError: {
    color: "#d62828"
  },
  passwordTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  showPasswordText: {
    color: "#4c2bd9",
    fontWeight: "800",
    marginBottom: 7
  },
  saveButton: {
    backgroundColor: "#4c2bd9",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 14
  },
  saveButtonText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 16
  },
  message: {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    fontWeight: "700"
  },
  successMessage: {
    backgroundColor: "#dcfce7",
    color: "#166534"
  },
  errorMessage: {
    backgroundColor: "#fee2e2",
    color: "#991b1b"
  },
  settingsRow: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eceaf6",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  darkSettingsRow: {
    borderBottomColor: "#343149"
  },
  settingsTitle: {
    color: "#17122b",
    fontSize: 16,
    fontWeight: "800"
  },
  settingsDescription: {
    marginTop: 3,
    color: "#5d5a70"
  },
  settingsStatus: {
    color: "#9a96ab",
    fontWeight: "900"
  },
  settingsStatusActive: {
    color: "#4c2bd9"
  },
  dangerRow: {
    borderBottomWidth: 0,
    marginTop: 4
  },
  dangerText: {
    color: "#d62828"
  },
  darkText: {
    color: "#ffffff"
  },
  darkMutedText: {
    color: "#c4c0d4"
  }
});
