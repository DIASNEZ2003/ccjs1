import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Award,
  BookOpen,
  ChevronRight,
  Clock,
  TrendingUp,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Dimensions,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth } = Dimensions.get("window");

type SubjectKey =
  | "CriminalLaw"
  | "Jurisprudence"
  | "LawEnforcement"
  | "ForensicScience"
  | "CorrectionalAdministration"
  | "Criminalistics";

interface Subject {
  title: string;
  key: SubjectKey;
  icon: string;
  description: string;
  topicCount: number;
  estimatedTime: string;
  progress?: number;
  color: string;
}

const subjects: Subject[] = [
  {
    title: "Criminal Law",
    key: "CriminalLaw",
    icon: "gavel",
    description: "Statutes, offenses, legal principles",
    topicCount: 24,
    estimatedTime: "4 hours",
    progress: 65,
    color: "#800000",
  },
  {
    title: "Jurisprudence",
    key: "Jurisprudence",
    icon: "scale-balance",
    description: "Legal theory and philosophy",
    topicCount: 18,
    estimatedTime: "3 hours",
    progress: 40,
    color: "#A00000",
  },
  {
    title: "Law Enforcement",
    key: "LawEnforcement",
    icon: "police-badge",
    description: "Police procedures and investigation",
    topicCount: 32,
    estimatedTime: "5 hours",
    progress: 85,
    color: "#C00000",
  },
  {
    title: "Forensic Science",
    key: "ForensicScience",
    icon: "flask",
    description: "Evidence analysis and techniques",
    topicCount: 28,
    estimatedTime: "4.5 hours",
    progress: 55,
    color: "#800000",
  },
  {
    title: "Correctional Admin",
    key: "CorrectionalAdministration",
    icon: "account-group",
    description: "Prison systems and rehabilitation",
    topicCount: 20,
    estimatedTime: "3.5 hours",
    progress: 30,
    color: "#A00000",
  },
  {
    title: "Criminalistics",
    key: "Criminalistics",
    icon: "microscope",
    description: "Crime scene investigation",
    topicCount: 26,
    estimatedTime: "4 hours",
    progress: 75,
    color: "#C00000",
  },
];

const Review = () => {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [selectedSet, setSelectedSet] = useState<number | null>(null);
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);

  const startReview = () => {
    if (!activeSubject || !selectedSet) return;

    const pathMap: Record<SubjectKey, string> = {
      CriminalLaw: `/exam/CriminalLawSet${selectedSet}`,
      Jurisprudence: `/exam/JurisprudenceSet${selectedSet}`,
      LawEnforcement: `/exam/LawEnforcementSet${selectedSet}`,
      ForensicScience: `/exam/ForensicScienceSet${selectedSet}`,
      CorrectionalAdministration: `/exam/CorrectionalAdministrationSet${selectedSet}`,
      Criminalistics: `/exam/CriminalisticsSet${selectedSet}`,
    };

    router.push(pathMap[activeSubject.key] as any);
    setShowModal(false);
    setSelectedSet(null);
    setActiveSubject(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-500">
      {/* Header with User Progress */}
      <View className="bg-maroon px-6 pt-8 pb-6">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-white text-2xl font-bold">Study Review</Text>
            <Text className="text-white/80 text-sm mt-1">
              Master concepts with structured learning
            </Text>
          </View>
          <View className="bg-white/20 p-3 rounded-xl">
            <BookOpen size={24} color="white" />
          </View>
        </View>

        {/* Overall Progress */}
        <View className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-white font-medium">Overall Progress</Text>
            <Text className="text-white font-bold">58%</Text>
          </View>
          <View className="h-2 bg-white/20 rounded-full overflow-hidden">
            <View
              className="h-full bg-white rounded-full"
              style={{ width: "58%" }}
            />
          </View>
          <View className="flex-row justify-between mt-2">
            <Text className="text-white/80 text-xs">6 subjects</Text>
            <Text className="text-white/80 text-xs">142 topics</Text>
          </View>
        </View>
      </View>

      {/* Study Tips */}
      <View className="mx-6 my-4">
        <View className="flex-row items-start bg-white rounded-2xl p-4 shadow-sm border border-blue-100">
          <View className="w-10 h-10 bg-blue-100 rounded-xl items-center justify-center mr-3">
            <MaterialCommunityIcons
              name="lightbulb-on"
              size={22}
              color="#2563eb"
            />
          </View>
          <View className="flex-1">
            <Text className="text-blue-800 font-bold text-sm mb-1">
              Study Smart
            </Text>
            <Text className="text-blue-600 text-xs">
              Complete all 3 sets for each subject to achieve comprehensive
              mastery. Review regularly for better retention.
            </Text>
          </View>
        </View>
      </View>

      {/* Subjects Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-4">
          <Text className="text-gray-700 text-lg font-bold mb-4 px-2">
            Available Subjects
          </Text>

          <View className="space-y-3">
            {subjects.map((item) => (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.9}
                onPress={() => {
                  setActiveSubject(item);
                  setSelectedSet(null);
                  setShowModal(true);
                }}
                className="bg-white rounded-2xl mt-2 p-5 border border-gray-100 shadow-sm"
              >
                <View className="flex-row items-center">
                  {/* Icon */}
                  <View
                    className="w-14 h-14 rounded-xl items-center justify-center mr-4"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <MaterialCommunityIcons
                      name={item.icon as any}
                      size={32}
                      color={item.color}
                    />
                  </View>

                  {/* Content */}
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1">
                      <Text className="text-gray-800 font-bold text-lg">
                        {item.title}
                      </Text>
                      <ChevronRight size={20} color="#999" />
                    </View>

                    <Text className="text-gray-500 text-sm mb-3">
                      {item.description}
                    </Text>

                    {/* Fixed Progress Bar */}
                    <View className="mb-3">
                      <View className="flex-row justify-between mb-1">
                        <Text className="text-gray-600 text-xs">
                          Progress: {item.progress ?? 0}%
                        </Text>
                        <Text className="text-gray-600 text-xs">
                          {item.topicCount} topics
                        </Text>
                      </View>
                      <View className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <View
                          className="h-full rounded-full"
                          style={{
                            width: `${item.progress ?? 0}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </View>
                    </View>

                    {/* Stats */}
                    <View className="flex-row items-center space-x-4">
                      <View className="flex-row items-center">
                        <Clock size={14} color="#666" />
                        <Text className="text-gray-600 text-xs ml-1">
                          {item.estimatedTime}
                        </Text>
                      </View>
                      <View className="flex-row items-center">
                        <BookOpen size={14} color="#666" />
                        <Text className="text-gray-600 text-xs ml-1">
                          3 sets
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Study Strategy */}
          <View className="bg-white rounded-2xl p-5 mt-6 border border-gray-100 shadow-sm">
            <View className="flex-row items-center mb-4">
              <View className="w-10 h-10 bg-maroon/10 rounded-xl items-center justify-center mr-3">
                <TrendingUp size={22} color="#800000" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-800 font-bold">
                  Recommended Strategy
                </Text>
                <Text className="text-gray-500 text-sm">
                  Complete sets in sequence
                </Text>
              </View>
            </View>
            <View className="flex-row justify-between">
              {[1, 2, 3].map((set) => (
                <View key={set} className="items-center">
                  <View
                    className={`w-10 h-10 rounded-full items-center justify-center mb-2 ${
                      set === 1
                        ? "bg-green-100"
                        : set === 2
                          ? "bg-blue-100"
                          : "bg-purple-100"
                    }`}
                  >
                    <Text
                      className={`font-bold ${
                        set === 1
                          ? "text-green-700"
                          : set === 2
                            ? "text-blue-700"
                            : "text-purple-700"
                      }`}
                    >
                      {set}
                    </Text>
                  </View>
                  <Text className="text-gray-600 text-xs">Set {set}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Modal for Set Selection */}
      <Modal
        transparent
        animationType="slide"
        visible={showModal}
        onRequestClose={() => {
          setShowModal(false);
          setSelectedSet(null);
        }}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl pt-6 pb-8 px-6 max-h-[85%]">
            {/* Drag Indicator */}
            <View className="w-12 h-1.5 bg-gray-300 rounded-full self-center mb-4" />

            {/* Header with Subject Info */}
            <View className="mb-6">
              <View className="flex-row items-center mb-4">
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                  style={{ backgroundColor: `${activeSubject?.color}15` }}
                >
                  <MaterialCommunityIcons
                    name={activeSubject?.icon as any}
                    size={28}
                    color={activeSubject?.color}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-800 text-2xl font-bold">
                    {activeSubject?.title}
                  </Text>
                  <Text className="text-gray-500 text-sm">
                    {activeSubject?.topicCount} topics •{" "}
                    {activeSubject?.estimatedTime}
                  </Text>
                </View>
              </View>

              {/* Fixed Progress Info */}
              <View className="bg-gray-50 rounded-xl p-4">
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-gray-700 font-medium">
                    Your Progress
                  </Text>
                  <Text className="text-maroon font-bold">
                    {activeSubject?.progress ?? 0}%
                  </Text>
                </View>
                <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <View
                    className="h-full rounded-full"
                    style={{
                      width: `${activeSubject?.progress ?? 0}%`,
                      backgroundColor: activeSubject?.color || "#800000",
                    }}
                  />
                </View>
              </View>
            </View>

            {/* Set Selection */}
            <View className="mb-8">
              <Text className="text-gray-700 font-bold text-lg mb-4">
                Select Review Set
              </Text>

              <View className="space-y-3">
                {[1, 2, 3].map((set) => (
                  <TouchableOpacity
                    key={set}
                    activeOpacity={0.8}
                    onPress={() => setSelectedSet(set)}
                    className={`flex-row items-center p-4 rounded-xl border-2 ${
                      selectedSet === set
                        ? "bg-maroon/5 border-maroon"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <View
                      className={`w-10 h-10 rounded-xl items-center justify-center mr-4 ${
                        selectedSet === set ? "bg-maroon" : "bg-gray-100"
                      }`}
                    >
                      <Text
                        className={`font-bold text-lg ${
                          selectedSet === set ? "text-white" : "text-gray-700"
                        }`}
                      >
                        {set}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <Text
                        className={`font-bold ${
                          selectedSet === set ? "text-maroon" : "text-gray-700"
                        }`}
                      >
                        Set {set}
                      </Text>
                      <Text className="text-gray-500 text-sm mt-1">
                        {set === 1
                          ? "Foundational concepts"
                          : set === 2
                            ? "Intermediate topics"
                            : "Advanced material"}
                      </Text>
                    </View>
                    {selectedSet === set && (
                      <MaterialCommunityIcons
                        name="check-circle"
                        size={24}
                        color="#800000"
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Action Buttons */}
            <View className="space-y-3">
              <TouchableOpacity
                activeOpacity={0.9}
                disabled={!selectedSet}
                onPress={startReview}
                className={`py-4 rounded-xl ${
                  selectedSet ? "bg-green-500" : "bg-green-400"
                }`}
              >
                <View className="flex-row items-center justify-center">
                  <BookOpen size={24} color="white" />
                  <Text className="text-white text-lg font-bold ml-2">
                    Start Review Session
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setShowModal(false);
                  setSelectedSet(null);
                  setActiveSubject(null);
                }}
                className="py-4 rounded-xl border-2 bg-red-500 border-gray-200"
              >
                <Text className="text-white text-center font-medium">
                  Choose Different Subject
                </Text>
              </TouchableOpacity>
            </View>

            {/* Study Tip */}
            <View className="mt-6 p-3 bg-green-50 rounded-xl border border-green-100">
              <Text className="text-green-800 text-xs text-center">
                📚 Complete all sets to master this subject. Regular review
                improves retention by 75%.
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Floating Action Button */}
      <TouchableOpacity
        activeOpacity={0.9}
        className="absolute bottom-6 right-6 w-14 h-14 bg-maroon rounded-full items-center justify-center shadow-xl shadow-maroon/30"
        onPress={() => {
          // Navigate to study tips or statistics
        }}
      >
        <Award size={24} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Review;
