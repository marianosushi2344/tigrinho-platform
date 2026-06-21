import { ScrollView, Text, View, TextInput, TouchableOpacity, FlatList, Alert } from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Deposit {
  id: string;
  amount: number;
  timestamp: number;
}

export default function DepositScreen() {
  const [balance, setBalance] = useState(100);
  const [depositAmount, setDepositAmount] = useState("");
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const savedBalance = await AsyncStorage.getItem("tigrinho_balance");
      const savedDeposits = await AsyncStorage.getItem("tigrinho_deposits");
      if (savedBalance) setBalance(parseFloat(savedBalance));
      if (savedDeposits) setDeposits(JSON.parse(savedDeposits));
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleDeposit = async () => {
    const amount = parseFloat(depositAmount);

    if (isNaN(amount) || amount <= 0) {
      Alert.alert("Erro", "Insira um valor válido");
      return;
    }

    setIsLoading(true);

    // Simulate deposit processing
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newBalance = balance + amount;
    const newDeposit: Deposit = {
      id: Date.now().toString(),
      amount,
      timestamp: Date.now(),
    };

    const newDeposits = [newDeposit, ...deposits];

    try {
      await AsyncStorage.setItem("tigrinho_balance", newBalance.toString());
      await AsyncStorage.setItem("tigrinho_deposits", JSON.stringify(newDeposits));

      setBalance(newBalance);
      setDeposits(newDeposits);
      setDepositAmount("");

      Alert.alert("Sucesso", `Depósito de R$ ${amount.toFixed(2)} realizado com sucesso!`);
    } catch (error) {
      Alert.alert("Erro", "Falha ao processar depósito");
      console.error("Error saving deposit:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Title */}
          <Text className="text-2xl font-bold text-foreground">Depositar Saldo</Text>

          {/* Current Balance */}
          <View className="bg-surface rounded-2xl p-6 items-center border border-border">
            <Text className="text-muted text-sm mb-2">Saldo Atual</Text>
            <Text className="text-4xl font-bold text-primary">R$ {balance.toFixed(2)}</Text>
          </View>

          {/* Deposit Form */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <View>
              <Text className="text-foreground font-semibold mb-2">Valor do Depósito (R$)</Text>
              <TextInput
                className="bg-background border border-border rounded-lg p-3 text-foreground"
                placeholder="100.00"
                placeholderTextColor="#9ca3af"
                keyboardType="decimal-pad"
                value={depositAmount}
                onChangeText={setDepositAmount}
                editable={!isLoading}
              />
            </View>

            {/* Quick Amount Buttons */}
            <View>
              <Text className="text-muted text-xs mb-2">Valores Rápidos</Text>
              <View className="flex-row gap-2 flex-wrap">
                {[10, 20, 50, 100].map((amount) => (
                  <TouchableOpacity
                    key={amount}
                    onPress={() => setDepositAmount(amount.toString())}
                    className="bg-primary rounded-lg px-4 py-2 flex-1 min-w-[20%]"
                  >
                    <Text className="text-foreground font-semibold text-center">R$ {amount}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Deposit Button */}
            <TouchableOpacity
              onPress={handleDeposit}
              disabled={isLoading}
              className={`${isLoading ? "opacity-50" : ""} bg-success rounded-lg py-4 items-center`}
            >
              <Text className="text-white font-bold text-lg">
                {isLoading ? "PROCESSANDO..." : "DEPOSITAR"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Deposit History */}
          {deposits.length > 0 && (
            <View>
              <Text className="text-foreground font-bold text-lg mb-3">Histórico de Depósitos</Text>
              <FlatList
                data={deposits.slice(0, 10)}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View className="bg-surface rounded-lg p-4 mb-2 border border-border flex-row justify-between items-center">
                    <View>
                      <Text className="text-foreground font-semibold">R$ {item.amount.toFixed(2)}</Text>
                      <Text className="text-muted text-xs">
                        {new Date(item.timestamp).toLocaleString("pt-BR")}
                      </Text>
                    </View>
                    <Text className="text-success font-bold">+R$ {item.amount.toFixed(2)}</Text>
                  </View>
                )}
              />
            </View>
          )}

          {/* Empty State */}
          {deposits.length === 0 && (
            <View className="items-center justify-center py-8">
              <Text className="text-muted text-center">Nenhum depósito realizado ainda</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
