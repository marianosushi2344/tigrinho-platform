import { ScrollView, Text, View, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface GameResult {
  id: string;
  bet: number;
  result: "win" | "loss";
  multiplier: number;
  payout: number;
  timestamp: number;
}

type FilterType = "all" | "24h" | "7d";

export default function HistoryScreen() {
  const [history, setHistory] = useState<GameResult[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [stats, setStats] = useState({ totalBet: 0, totalWon: 0, winRate: 0 });

  useEffect(() => {
    loadHistory();
  }, [filter]);

  const loadHistory = async () => {
    try {
      const savedHistory = await AsyncStorage.getItem("tigrinho_history");
      if (savedHistory) {
        const allHistory = JSON.parse(savedHistory) as GameResult[];
        const filtered = filterHistory(allHistory);
        setHistory(filtered);
        calculateStats(filtered);
      }
    } catch (error) {
      console.error("Error loading history:", error);
    }
  };

  const filterHistory = (data: GameResult[]): GameResult[] => {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;

    switch (filter) {
      case "24h":
        return data.filter((item) => now - item.timestamp < day);
      case "7d":
        return data.filter((item) => now - item.timestamp < 7 * day);
      default:
        return data;
    }
  };

  const calculateStats = (data: GameResult[]) => {
    const totalBet = data.reduce((sum, item) => sum + item.bet, 0);
    const totalWon = data.reduce((sum, item) => sum + item.payout, 0);
    const wins = data.filter((item) => item.result === "win").length;
    const winRate = data.length > 0 ? (wins / data.length) * 100 : 0;

    setStats({
      totalBet,
      totalWon,
      winRate,
    });
  };

  const balance = stats.totalWon - stats.totalBet;

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4">
          {/* Title */}
          <Text className="text-2xl font-bold text-foreground">Histórico de Jogadas</Text>

          {/* Filter Buttons */}
          <View className="flex-row gap-2">
            {(["all", "24h", "7d"] as FilterType[]).map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => setFilter(f)}
                className={`flex-1 py-2 rounded-lg items-center ${
                  filter === f ? "bg-primary" : "bg-surface border border-border"
                }`}
              >
                <Text className={`font-semibold ${filter === f ? "text-foreground" : "text-muted"}`}>
                  {f === "all" ? "Tudo" : f === "24h" ? "24h" : "7 dias"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Statistics */}
          {history.length > 0 && (
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <View className="flex-row justify-between">
                <View>
                  <Text className="text-muted text-sm">Total Apostado</Text>
                  <Text className="text-lg font-bold text-foreground">R$ {stats.totalBet.toFixed(2)}</Text>
                </View>
                <View>
                  <Text className="text-muted text-sm">Total Ganho</Text>
                  <Text className="text-lg font-bold text-success">R$ {stats.totalWon.toFixed(2)}</Text>
                </View>
              </View>
              <View className="flex-row justify-between">
                <View>
                  <Text className="text-muted text-sm">Taxa de Vitória</Text>
                  <Text className="text-lg font-bold text-foreground">{stats.winRate.toFixed(1)}%</Text>
                </View>
                <View>
                  <Text className="text-muted text-sm">Balanço</Text>
                  <Text className={`text-lg font-bold ${balance >= 0 ? "text-success" : "text-error"}`}>
                    {balance >= 0 ? "+" : ""}R$ {balance.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* History List */}
          {history.length > 0 ? (
            <FlatList
              data={history}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View className="bg-surface rounded-lg p-4 mb-2 border border-border flex-row justify-between items-center">
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Text className="text-2xl">{item.result === "win" ? "✅" : "❌"}</Text>
                      <Text className="text-foreground font-semibold">R$ {item.bet.toFixed(2)}</Text>
                      {item.result === "win" && (
                        <Text className="text-muted text-xs">x{item.multiplier.toFixed(2)}</Text>
                      )}
                    </View>
                    <Text className="text-muted text-xs">
                      {new Date(item.timestamp).toLocaleString("pt-BR")}
                    </Text>
                  </View>
                  <Text className={`font-bold text-lg ${item.result === "win" ? "text-success" : "text-error"}`}>
                    {item.result === "win" ? "+" : "-"}R$ {item.payout.toFixed(2)}
                  </Text>
                </View>
              )}
            />
          ) : (
            <View className="items-center justify-center py-8">
              <Text className="text-muted text-center">Nenhuma jogada neste período</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
