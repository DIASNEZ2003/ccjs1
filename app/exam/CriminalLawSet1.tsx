import { Ionicons } from "@expo/vector-icons"; // You can use any icon library
import React, { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const ReviewerApp = () => {
  const questions = [
    {
      id: "1",
      q: "It refers to a territorial unit where the power of the court is to be exercised.",
      a: "Jurisdiction",
      category: "Legal Terms",
      difficulty: "Easy",
    },
    {
      id: "2",
      q: "Maybe defined as the security given for the release of a person in custody of law...",
      a: "Bail",
      category: "Legal Procedures",
      difficulty: "Medium",
    },
    {
      id: "3",
      q: "Republic act no. 8353 is also known as:",
      a: "Anti-rape law of 1997",
      category: "Laws & Acts",
      difficulty: "Medium",
    },
    {
      id: "4",
      q: "A legal principle that prohibits trying someone twice for the same crime.",
      a: "Double Jeopardy",
      category: "Legal Principles",
      difficulty: "Hard",
    },
  ];

  const [visibleAnswers, setVisibleAnswers] = useState<{
    [key: string]: boolean;
  }>({});
  const [markedQuestions, setMarkedQuestions] = useState<{
    [key: string]: boolean;
  }>({});

  const toggleAnswer = (id: string) => {
    setVisibleAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMark = (id: string) => {
    setMarkedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-emerald-100 text-emerald-700";
      case "medium":
        return "bg-amber-100 text-amber-700";
      case "hard":
        return "bg-rose-100 text-rose-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <View className="bg-white mx-4 my-2 p-5 rounded-2xl shadow-md border border-slate-100">
      {/* Question Header */}
      <View className="flex-row justify-between items-start mb-3">
        <View>
          <View className="flex-row items-center gap-2 mb-1">
            <View className="w-8 h-8 rounded-full bg-indigo-100 items-center justify-center">
              <Text className="text-indigo-600 font-bold">{index + 1}</Text>
            </View>
            <Text className="text-slate-400 text-sm">{item.category}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => toggleMark(item.id)} className="p-2">
          <Ionicons
            name={markedQuestions[item.id] ? "bookmark" : "bookmark-outline"}
            size={24}
            color={markedQuestions[item.id] ? "#6366f1" : "#94a3b8"}
          />
        </TouchableOpacity>
      </View>

      {/* Question Text */}
      <Text className="text-xl text-slate-800 font-semibold leading-7 mb-4">
        {item.q}
      </Text>

      {/* Difficulty Badge */}
      <View
        className={`px-3 py-1 rounded-full self-start mb-5 ${getDifficultyColor(item.difficulty)}`}
      >
        <Text className="text-xs font-semibold">{item.difficulty}</Text>
      </View>

      {/* Answer Section */}
      <TouchableOpacity
        onPress={() => toggleAnswer(item.id)}
        className={`mt-2 p-4 rounded-xl border-2 flex-row items-center justify-between ${
          visibleAnswers[item.id]
            ? "bg-indigo-50 border-indigo-200"
            : "bg-slate-50 border-slate-200"
        }`}
      >
        <View className="flex-1">
          <Text
            className={`text-sm font-semibold mb-1 ${
              visibleAnswers[item.id] ? "text-indigo-600" : "text-slate-500"
            }`}
          >
            {visibleAnswers[item.id] ? "ANSWER" : "TAP TO REVEAL ANSWER"}
          </Text>
          <Text
            className={`text-lg font-bold ${
              visibleAnswers[item.id] ? "text-indigo-800" : "text-slate-400"
            }`}
          >
            {visibleAnswers[item.id] ? item.a : "••••••••••"}
          </Text>
        </View>

        <View
          className={`w-10 h-10 rounded-full items-center justify-center ${
            visibleAnswers[item.id] ? "bg-indigo-100" : "bg-slate-100"
          }`}
        >
          <Ionicons
            name={visibleAnswers[item.id] ? "eye-off" : "eye"}
            size={20}
            color={visibleAnswers[item.id] ? "#6366f1" : "#64748b"}
          />
        </View>
      </TouchableOpacity>

      {/* Progress Indicator */}
      <View className="flex-row items-center mt-4">
        <View className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
          <View
            className={`h-full ${visibleAnswers[item.id] ? "w-full" : "w-1/3"} ${
              visibleAnswers[item.id] ? "bg-indigo-500" : "bg-slate-300"
            }`}
          />
        </View>
        <Text className="text-slate-400 text-xs ml-3">
          {visibleAnswers[item.id] ? "Completed" : "Not viewed"}
        </Text>
      </View>
    </View>
  );

  const stats = {
    total: questions.length,
    viewed: Object.keys(visibleAnswers).filter((id) => visibleAnswers[id])
      .length,
    marked: Object.keys(markedQuestions).filter((id) => markedQuestions[id])
      .length,
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="px-5 pt-6 pb-4 bg-white border-b border-slate-200">
        <View className="flex-row justify-between items-center mb-3">
          <View>
            <Text className="text-3xl font-black text-indigo-700">
              Law Review
            </Text>
            <Text className="text-slate-500">Criminal Law Edition</Text>
          </View>
          <View className="w-12 h-12 rounded-full bg-indigo-100 items-center justify-center">
            <Ionicons name="scale" size={24} color="#4f46e5" />
          </View>
        </View>

        {/* Stats Cards */}
        <View className="flex-row justify-between mt-4">
          <View className="bg-indigo-50 p-3 rounded-xl flex-1 mr-2">
            <Text className="text-indigo-700 text-2xl font-bold">
              {stats.total}
            </Text>
            <Text className="text-indigo-600 text-xs">Total Questions</Text>
          </View>
          <View className="bg-emerald-50 p-3 rounded-xl flex-1 mx-2">
            <Text className="text-emerald-700 text-2xl font-bold">
              {stats.viewed}
            </Text>
            <Text className="text-emerald-600 text-xs">Viewed</Text>
          </View>
          <View className="bg-amber-50 p-3 rounded-xl flex-1 ml-2">
            <Text className="text-amber-700 text-2xl font-bold">
              {stats.marked}
            </Text>
            <Text className="text-amber-600 text-xs">Bookmarked</Text>
          </View>
        </View>
      </View>

      {/* Question List */}
      <FlatList
        data={questions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16 }}
        ListHeaderComponent={
          <View className="px-4 mb-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-slate-700 font-bold text-lg">
                Practice Questions
              </Text>
              <TouchableOpacity className="flex-row items-center">
                <Text className="text-indigo-600 font-semibold mr-1">
                  Sort by
                </Text>
                <Ionicons name="chevron-down" size={16} color="#6366f1" />
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default ReviewerApp;
