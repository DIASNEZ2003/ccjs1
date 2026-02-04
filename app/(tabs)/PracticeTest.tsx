import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Award, ChevronRight, Clock, Target } from "lucide-react-native";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth } = Dimensions.get("window");

type SubjectKey =
  | "CriminalLaw"
  | "CrimeDetection"
  | "LawEnforcement"
  | "ForensicScience"
  | "CorrectionalAdministration"
  | "Criminalistics";

interface Subject {
  title: string;
  key: SubjectKey;
  icon: string;
  description: string;
  questionCount: number;
  avgScore?: number;
  color: string;
}

const subjects: Subject[] = [
  {
    title: "Criminal Law",
    key: "CriminalLaw",
    icon: "gavel",
    description: "Statutes, offenses, and legal principles",
    questionCount: 150,
    avgScore: 78,
    color: "#800000",
  },
  {
    title: "Crime Detection",
    key: "CrimeDetection",
    icon: "scale-balance",
    description: "Legal theory and philosophy",
    questionCount: 99,
    avgScore: 75,
    color: "#A00000",
  },
  {
    title: "Law Enforcement",
    key: "LawEnforcement",
    icon: "police-badge",
    description: "Police procedures and investigation",
    questionCount: 120,
    avgScore: 75,
    color: "#C00000",
  },
  {
    title: "Forensic Science",
    key: "ForensicScience",
    icon: "flask",
    description: "Evidence analysis and techniques",
    questionCount: 140,
    avgScore: 75,
    color: "#800000",
  },
  {
    title: "Correctional Admin",
    key: "CorrectionalAdministration",
    icon: "account-group",
    description: "Prison systems and rehabilitation",
    questionCount: 110,
    avgScore: 75,
    color: "#A00000",
  },
  {
    title: "Criminalistics",
    key: "Criminalistics",
    icon: "microscope",
    description: "Crime scene investigation",
    questionCount: 160,
    avgScore: 75,
    color: "#C00000",
  },
];

const PracticeTest = () => {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [selectedSet, setSelectedSet] = useState<number | null>(null);
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);

  const startPractice = () => {
    if (!activeSubject || !selectedSet) return;

    const pathMap: Record<SubjectKey, string> = {
      CriminalLaw: `/practice/CriminalLawSet${selectedSet}`,
      CrimeDetection: `/practice/CrimeDetectionSet${selectedSet}`,
      LawEnforcement: `/practice/LawEnforcementSet${selectedSet}`,
      ForensicScience: `/practice/ForensicScienceSet${selectedSet}`,
      CorrectionalAdministration: `/practice/CorrectionalAdministrationSet${selectedSet}`,
      Criminalistics: `/practice/CriminalisticsSet${selectedSet}`,
    };

    router.push(pathMap[activeSubject.key] as any);
    setShowModal(false);
    setSelectedSet(null);
    setActiveSubject(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-red-500">
      {/* Header with Stats */}
      <View className="bg-maroon px-6 pt-8 pb-6">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-white text-4xl font-bold font-serif">
              Practice Tests
            </Text>
            <Text className="text-white/80 text-md font-serif mt-1">
              Test your knowledge across subjects
            </Text>
          </View>
          <View className="bg-white/20 p-3 rounded-xl">
            <MaterialCommunityIcons
              name="clipboard-text"
              size={24}
              color="white"
            />
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row justify-between bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <View className="items-center flex-1 ">
            <Text className="text-white text-3xl font-serif font-bold">
              860
            </Text>
            <Text className="text-white/80 text-xs font-serif">Questions</Text>
          </View>
          <View className="h-full w-px bg-white/20" />
          <View className="items-center flex-1">
            <Text className="text-white text-3xl font-serif font-bold">6</Text>
            <Text className="text-white/80 text-xs font-serif">Subjects</Text>
          </View>
          <View className="h-full w-px bg-white/20" />
          <View className="items-center flex-1">
            <Text className="text-white text-3xl font-serif font-bold">18</Text>
            <Text className="text-white/80 text-xs font-serif">Sets</Text>
          </View>
        </View>
      </View>

      {/* Instructions */}
      <View className="bg-blue-50 mx-6 my-4 rounded-2xl p-4 border border-gray-500 shadow-black/10 shadow-sm">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-blue-100 rounded-xl items-center justify-center mr-3">
            <Target size={20} color="#2563eb" />
          </View>
          <View className="flex-1">
            <Text className="text-blue-800 font-bold text-sm font-serif">
              How it works
            </Text>
            <Text className="text-blue-600 text-xs font-serif ">
              Select a subject, choose a set (1-3), and test your knowledge with
              timed quizzes.
            </Text>
          </View>
        </View>
      </View>

      {/* Subjects Grid */}
      <FlatList
        data={subjects}
        keyExtractor={(item) => item.key}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              setActiveSubject(item);
              setSelectedSet(null);
              setShowModal(true);
            }}
            className="flex-1 bg-white rounded-2xl p-4 gap-4 mt-2 border border-gray-500 shadow-sm"
            style={{ minWidth: (screenWidth - 44) / 2 }}
          >
            {/* Icon */}
            <View
              className="w-12 h-12 rounded-xl items-center justify-center mb-3"
              style={{ backgroundColor: `${item.color}15` }}
            >
              <MaterialCommunityIcons
                name={item.icon as any}
                size={28}
                color={item.color}
              />
            </View>

            {/* Title */}
            <Text className="text-gray-800 font-serif font-bold text-base mb-1">
              {item.title}
            </Text>

            {/* Description */}
            <Text className="text-gray-500 font-serif text-xs mb-3">
              {item.description}
            </Text>

            {/* Stats */}
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Clock size={12} color="#666" />
                <Text className="text-gray-600 font-serif text-xs ml-1">
                  {item.questionCount} Qs
                </Text>
              </View>
              {item.avgScore && (
                <View className="flex-row items-center bg-green-50 px-2 py-1 rounded-full">
                  <Award size={10} color="#059669" />
                  <Text className="text-green-700 font-serif text-xs font-medium ml-1">
                    {item.avgScore}%
                  </Text>
                </View>
              )}
            </View>

            {/* Action Indicator */}
            <View className="absolute top-4 right-4">
              <ChevronRight size={18} color="#999" />
            </View>
          </TouchableOpacity>
        )}
      />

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
          <View className="bg-white rounded-t-3xl pt-6 pb-8 px-6 max-h-[80%]">
            {/* Drag Indicator */}
            <View className="w-12 h-1.5 bg-gray-300 rounded-full self-center mb-4" />

            {/* Header */}
            <View className="mb-6">
              <Text className="text-gray-800 font-serif text-2xl font-bold mb-2">
                {activeSubject?.title}
              </Text>
              <Text className="text-gray-800 font-serif text-sm">
                {activeSubject?.description}
              </Text>
            </View>

            {/* Set Selection */}
            <View className="mb-8">
              <Text className="text-gray-800 font-serif font-semibold mb-4">
                Select Practice Set
              </Text>
              <View className="flex-row justify-between  space-x-3">
                {[1, 2, 3].map((set) => (
                  <TouchableOpacity
                    key={set}
                    activeOpacity={0.8}
                    onPress={() => setSelectedSet(set)}
                    className={`flex-1 py-4 rounded-xl mx-1 border-2 ${
                      selectedSet === set
                        ? "bg-maroon border-maroon"
                        : "bg-red-400  border-gray-500"
                    }`}
                  >
                    <Text
                      className={`text-center font-bold font-serif text-lg ${
                        selectedSet === set ? "text-red-300" : "text-white"
                      }`}
                    >
                      {set}
                    </Text>
                    <Text
                      className={`text-center font-serif text-xs mt-1 ${
                        selectedSet === set ? "text-red/80" : "text-white"
                      }`}
                    >
                      Set {set}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Set Info */}
            {selectedSet && (
              <View className="bg-green-300 rounded-2xl p-4 mb-6">
                <View className="flex-row items-center mb-2">
                  <MaterialCommunityIcons
                    name="information"
                    size={20}
                    color="#800000"
                  />
                  <Text className="text-gray-700 font-serif font-medium ml-2">
                    Set {selectedSet} Details
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-gray-600 font-serif text-sm">
                    • {activeSubject?.questionCount || 50} questions
                  </Text>
                  <Text className="text-gray-600 font-serif text-sm">
                    • 60 minute limit
                  </Text>
                </View>
                <Text className="text-gray-600 font-serif text-sm mt-1">
                  • Immediate feedback
                </Text>
              </View>
            )}

            {/* Action Buttons */}
            <View className="space-y-3">
              <TouchableOpacity
                activeOpacity={0.9}
                disabled={!selectedSet}
                onPress={startPractice}
                className={`py-3 rounded-xl border-gray-500 bg-green-400 ${
                  selectedSet ? "bg-maroon" : "bg-gray-300"
                }`}
              >
                <View className="flex-row items-center  justify-center ">
                  <MaterialCommunityIcons
                    name="play-circle"
                    size={24}
                    color="white"
                  />
                  <Text className="text-white font-serif text-lg font-bold ml-2">
                    Start Practice Test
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
                className="py-4 rounded-xl bg-red-400 border-2 border-gray-200"
              >
                <Text className="text-gray-700  font-serif text-center font-medium">
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>

            {/* Tip */}
            <View className="mt-6 p-3 bg-blue-50 rounded-xl border border-blue-100">
              <Text className="text-blue-800 font-serif text-xs text-center">
                💡 Each set contains unique questions. Complete all 3 for
                comprehensive coverage.
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Floating Help Button */}
      <TouchableOpacity
        activeOpacity={0.9}
        className="absolute bottom-6 right-6 w-14 h-14 bg-maroon rounded-full items-center justify-center shadow-xl shadow-maroon/30"
        onPress={() => {
          // Add help functionality
        }}
      >
        <MaterialCommunityIcons name="help-circle" size={28} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default PracticeTest;
