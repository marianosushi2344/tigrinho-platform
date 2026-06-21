import { ScrollView, Text, View, TextInput, TouchableOpacity, FlatList } from "react-native";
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

export default function HomeScreen() {
  const [balance, setBalance] = useState(100);
  const [bet, setBet] = useState("10");
  const [isSpinning, setIsSpinning] = useState(false);
  const [reels, setReels] = useState([0, 0, 0]);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [history, setHistory] = useState<GameResult[]>([]);

  // Load data from AsyncStorage on mount
  useEffect(() => {
    loadGameData();
  }, []);

  const loadGameData = async () => {
    try {
      const savedBalance = await AsyncStorage.getItem("tigrinho_balance");
      const savedHistory = await AsyncStorage.getItem("tigrinho_history");
      if (savedBalance) setBalance(parseFloat(savedBalance));
      if (savedHistory) setHistory(JSON.parse(savedHistory));
    } catch (error) {
      console.error("Error loading game data:", error);
    }
  };

  const saveGameData = async (newBalance: number, newHistory: GameResult[]) => {
    try {
      await AsyncStorage.setItem("tigrinho_balance", newBalance.toString());
      await AsyncStorage.setItem("tigrinho_history", JSON.stringify(newHistory));
    } catch (error) {
      console.error("Error saving game data:", error);
    }
  };

  const spin = async () => {
    const betAmount = parseFloat(bet);
    if (isNaN(betAmount) || betAmount <= 0) {
      alert("Insira um valor de aposta válido");
      return;
    }
    if (betAmount > balance) {
      alert("Saldo insuficiente");
      return;
    }

    setIsSpinning(true);
    
    // Simulate spinning animation
    for (let i = 0; i < 10; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setReels([Math.floor(Math.random() * 6), Math.floor(Math.random() * 6), Math.floor(Math.random() * 6)]);
    }

    // Calculate game result using the Tigrinho logic
    const gameResult = calculateResult(betAmount, history.length);
    
    setReels(gameResult.finalReels);
    
    const newBalance = balance - betAmount + gameResult.payout;
    const result: GameResult = {
      id: Date.now().toString(),
      bet: betAmount,
      result: gameResult.isWin ? "win" : "loss",
      multiplier: gameResult.multiplier,
      payout: gameResult.payout,
      timestamp: Date.now(),
    };

    setLastResult(result);
    setBalance(newBalance);
    
    const newHistory = [result, ...history];
    setHistory(newHistory);
    saveGameData(newBalance, newHistory);
    
    setIsSpinning(false);
  };

  const calculateResult = (betAmount: number, gameCount: number) => {
    let sorte: number;
    let multi: number;

    // First 3 games have special rules
    if (gameCount === 0 && betAmount <= 10) {
      sorte = 1;
      multi = 2.5;
    } else if (gameCount === 1 && betAmount <= 10) {
      sorte = Math.random() < 0.5 ? 1 : 0;
      multi = 1.5;
    } else if (gameCount === 2 && betAmount >= 10) {
      sorte = Math.floor(Math.random() * 10);
      multi = 1.4;
    } else {
      // Regular games with dynamic probability
      if (betAmount <= 20) {
        sorte = Math.floor(Math.random() * 3);
        multi = 1.3;
      } else if (betAmount <= 50) {
        sorte = Math.floor(Math.random() * 5);
        multi = 1.25;
      } else if (betAmount <= 100) {
        sorte = Math.floor(Math.random() * 10);
        multi = 1.2;
      } else if (betAmount <= 500) {
        sorte = Math.floor(Math.random() * 26);
        multi = 1.5;
      } else {
        sorte = Math.floor(Math.random() * 31);
        multi = 1.25;
      }
    }

    const reel1 = Math.floor(Math.random() * 6);
    let reel2 = Math.floor(Math.random() * 6);
    let reel3 = Math.floor(Math.random() * 6);

    if (sorte === 1) {
      reel2 = reel1;
      reel3 = reel1;
    }

    const isWin = reel1 === reel2 && reel1 === reel3;
    const payout = isWin ? betAmount * multi : 0;

    return {
      isWin,
      finalReels: [reel1, reel2, reel3],
      multiplier: multi,
      payout,
    };
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header with Balance */}
          <View className="bg-surface rounded-2xl p-6 items-center border border-border">
            <Text className="text-muted text-sm mb-2">Saldo Atual</Text>
            <Text className="text-4xl font-bold text-primary">R$ {balance.toFixed(2)}</Text>
          </View>

          {/* Reels */}
          <View className="bg-surface rounded-2xl p-6 border border-border">
            <View className="flex-row justify-center gap-4 mb-6">
              {reels.map((reel, index) => (
                <View
                  key={index}
                  className="w-16 h-16 bg-foreground rounded-lg items-center justify-center border-2 border-primary"
                >
                  <Text className="text-3xl font-bold text-primary">{reel}</Text>
                </View>
              ))}
            </View>

            {/* Bet Input */}
            <View className="mb-4">
              <Text className="text-foreground font-semibold mb-2">Valor da Aposta (R$)</Text>
              <TextInput
                className="bg-background border border-border rounded-lg p-3 text-foreground"
                placeholder="10"
                placeholderTextColor="#9ca3af"
                keyboardType="decimal-pad"
                value={bet}
                onChangeText={setBet}
                editable={!isSpinning}
              />
            </View>

            {/* Spin Button */}
            <TouchableOpacity
              onPress={spin}
              disabled={isSpinning}
              className={`${isSpinning ? "opacity-50" : ""} bg-primary rounded-lg py-4 items-center`}
            >
              <Text className="text-foreground font-bold text-lg">
                {isSpinning ? "GIRANDO..." : "GIRAR"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Last Result */}
          {lastResult && (
            <View
              className={`rounded-2xl p-4 border border-border ${
                lastResult.result === "win" ? "bg-success" : "bg-error"
              }`}
            >
              <Text className="text-white font-bold text-lg mb-2">
                {lastResult.result === "win" ? "🎉 VITÓRIA!" : "❌ Derrota"}
              </Text>
              <Text className="text-white text-sm">
                Aposta: R$ {lastResult.bet.toFixed(2)} | Ganho: R$ {lastResult.payout.toFixed(2)}
              </Text>
            </View>
          )}

          {/* Recent History */}
          {history.length > 0 && (
            <View>
              <Text className="text-foreground font-bold text-lg mb-3">Últimas Jogadas</Text>
              <FlatList
                data={history.slice(0, 5)}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View className="bg-surface rounded-lg p-3 mb-2 border border-border flex-row justify-between">
                    <View>
                      <Text className="text-foreground font-semibold">
                        {item.result === "win" ? "✅" : "❌"} R$ {item.bet.toFixed(2)}
                      </Text>
                      <Text className="text-muted text-xs">
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </Text>
                    </View>
                    <Text className={`font-bold ${item.result === "win" ? "text-success" : "text-error"}`}>
                      {item.result === "win" ? "+" : "-"}R$ {item.payout.toFixed(2)}
                    </Text>
                  </View>
                )}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
