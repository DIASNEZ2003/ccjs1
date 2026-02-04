import React, { useState } from "react";
import { FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Question = {
  question: string;
  options: string[];
  answer: string;
};

const questions: Question[] = [
  {
    question: "1. What is the definition of jurisprudence?",
    options: [
      "Study of law and legal philosophy",
      "Collection of criminal laws",
      "Set of government rules",
      "Historical laws of the Philippines",
    ],
    answer: "Study of law and legal philosophy",
  },
  {
    question: "2. Who is known as the father of modern jurisprudence?",
    options: ["Austin", "Bentham", "Socrates", "Plato"],
    answer: "Austin",
  },
  // Add remaining questions here...
];

const Jurisprudence = () => {
  const [selected, setSelected] = useState<{ [key: number]: string }>({});

  const handleSelect = (index: number, option: string) => {
    setSelected({ ...selected, [index]: option });
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0f172a] px-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Header */}
        <View className="bg-[#1e293b] p-5 rounded-xl my-4 shadow-md">
          <Text className="text-2xl font-bold text-white text-center">
            Jurisprudence Reviewer
          </Text>
        </View>

        <FlatList
          data={questions}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View className="bg-[#1f2937] rounded-xl shadow-md overflow-hidden mb-4">
              {/* Question */}
              <Pressable className="px-5 py-4">
                <Text className="text-white font-semibold text-base">
                  {item.question}
                </Text>
              </Pressable>

              {/* Options */}
              <View className="px-5 pb-4 space-y-2">
                {item.options.map((option, i) => {
                  const isSelected = selected[index] === option;
                  return (
                    <Pressable
                      key={i}
                      onPress={() => handleSelect(index, option)}
                      className={`rounded-lg px-4 py-2`}
                      style={{
                        backgroundColor: isSelected ? "#2563EB" : "#E5E7EB",
                      }}
                    >
                      <Text
                        style={{
                          color: isSelected ? "white" : "black",
                          fontWeight: isSelected ? "bold" : "normal",
                        }}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Jurisprudence;
