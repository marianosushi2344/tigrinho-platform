import { ScrollView, Text, View, TouchableOpacity, Switch, Alert } from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useColors } from "@/hooks/use-colors";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const colors = useColors();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [betLimit, setBetLimit] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem("tigrinho_settings");
      if (saved) {
        const settings = JSON.parse(saved);
        setSoundEnabled(settings.soundEnabled ?? true);
        setBetLimit(settings.betLimit ?? false);
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    }
  };

  const saveSettings = async (newSound: boolean, newLimit: boolean) => {
    try {
      await AsyncStorage.setItem(
        "tigrinho_settings",
        JSON.stringify({ soundEnabled: newSound, betLimit: newLimit })
      );
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const handleSoundToggle = (value: boolean) => {
    setSoundEnabled(value);
    saveSettings(value, betLimit);
  };

  const handleBetLimitToggle = (value: boolean) => {
    setBetLimit(value);
    saveSettings(soundEnabled, value);
  };

  const handleResetData = () => {
    Alert.alert(
      "Resetar Dados",
      "Tem certeza que deseja resetar todos os dados? Esta ação não pode ser desfeita.",
      [
        {
          text: "Cancelar",
          onPress: () => {},
          style: "cancel",
        },
        {
          text: "Resetar",
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove([
                "tigrinho_balance",
                "tigrinho_history",
                "tigrinho_deposits",
                "tigrinho_settings",
              ]);
              Alert.alert("Sucesso", "Dados resetados com sucesso!");
            } catch (error) {
              Alert.alert("Erro", "Falha ao resetar dados");
              console.error("Error resetting data:", error);
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Title */}
          <Text className="text-2xl font-bold text-foreground">Configurações</Text>

          {/* Sound Settings */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-foreground font-semibold">Som</Text>
                <Text className="text-muted text-sm">Ativar efeitos sonoros</Text>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={handleSoundToggle}
                trackColor={{ false: "#767577", true: "#ffd700" }}
                thumbColor={soundEnabled ? "#ffd700" : "#f4f3f4"}
              />
            </View>
          </View>

          {/* Bet Limit Settings */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-foreground font-semibold">Limite de Aposta</Text>
                <Text className="text-muted text-sm">Restringir apostas altas</Text>
              </View>
              <Switch
                value={betLimit}
                onValueChange={handleBetLimitToggle}
                trackColor={{ false: "#767577", true: "#ffd700" }}
                thumbColor={betLimit ? "#ffd700" : "#f4f3f4"}
              />
            </View>
          </View>

          {/* Theme Info */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-foreground font-semibold mb-2">Tema</Text>
            <View className="flex-row items-center gap-2">
              <Text className="text-2xl">{colorScheme === "dark" ? "🌙" : "☀️"}</Text>
              <Text className="text-foreground">
                {colorScheme === "dark" ? "Modo Escuro" : "Modo Claro"}
              </Text>
            </View>
            <Text className="text-muted text-sm mt-2">Automático (baseado nas configurações do dispositivo)</Text>
          </View>

          {/* About Section */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-foreground font-semibold mb-3">Sobre o App</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-muted">Nome</Text>
                <Text className="text-foreground font-semibold">Tigrinho</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-muted">Versão</Text>
                <Text className="text-foreground font-semibold">1.0.0</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-muted">Desenvolvido por</Text>
                <Text className="text-foreground font-semibold">Manus</Text>
              </View>
            </View>
          </View>

          {/* Disclaimer */}
          <View className="bg-warning bg-opacity-10 rounded-2xl p-4 border border-warning">
            <Text className="text-warning font-semibold mb-2">⚠️ Aviso Importante</Text>
            <Text className="text-muted text-sm">
              Este é um jogo de simulação para fins educacionais. Não é um cassino real e não envolve dinheiro verdadeiro.
            </Text>
          </View>

          {/* Reset Button */}
          <TouchableOpacity
            onPress={handleResetData}
            className="bg-error rounded-lg py-4 items-center"
          >
            <Text className="text-white font-bold text-lg">Resetar Todos os Dados</Text>
          </TouchableOpacity>

          {/* Footer */}
          <View className="items-center py-4">
            <Text className="text-muted text-xs">Tigrinho © 2024</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
