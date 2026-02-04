import { Link } from "expo-router";
import { getDatabase, onValue, ref } from "firebase/database";
import {
  Award,
  BookOpen,
  ChevronRight,
  Clock,
  Target,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Add the Firebase user ID - replace with your actual user ID logic
const userId = "user_abc123";

// Define the ScoreEntry interface
interface ScoreEntry {
  subject: string;
  set: number;
  score: number;
  timestamp: number;
}

// Function to calculate subject progress from scores
const calculateSubjectProgress = (
  scores: ScoreEntry[],
): Array<{
  subject: string;
  progress: number;
  color: string;
}> => {
  // Subject configuration with names and colors
  const subjectConfigs = [
    {
      name: "Criminal Law",
      displayName: "Criminal Law",
      color: "#dc2626",
    },
    {
      name: "Crime Detection",
      displayName: "Crime Detection",
      color: "#2563eb",
    },
    {
      name: "Law Enforcement",
      displayName: "Law Enforcement",
      color: "#059669",
    },
    {
      name: "Forensic Science",
      displayName: "Forensic Science",
      color: "#7c3aed",
    },
    {
      name: "Criminalistics",
      displayName: "Criminalistics",
      color: "#ea580c",
    },
    {
      name: "Correctional Administration",
      displayName: "Correctional Administration",
      color: "#000000",
    },
  ];

  // Calculate progress for each subject
  const subjectProgress = subjectConfigs.map((config) => {
    // Filter scores for this subject
    const subjectScores = scores.filter(
      (score) => score.subject === config.name,
    );

    if (subjectScores.length === 0) {
      return {
        subject: config.displayName,
        progress: 0,
        color: config.color,
      };
    }

    // Calculate average score for the subject
    const totalScore = subjectScores.reduce(
      (sum, score) => sum + score.score,
      0,
    );
    const averageScore = totalScore / subjectScores.length;

    // Calculate progress based on average score (converted to percentage)
    const progress = Math.min(100, Math.max(0, averageScore));

    return {
      subject: config.displayName,
      progress: Math.round(progress),
      color: config.color,
    };
  });

  return subjectProgress;
};

export default function Index() {
  const { width: screenWidth } = Dimensions.get("window");
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [subjectProgress, setSubjectProgress] = useState<
    Array<{
      subject: string;
      progress: number;
      color: string;
    }>
  >([]);
  const [totalProgress, setTotalProgress] = useState(0);

  useEffect(() => {
    const db = getDatabase();
    const userScoresRef = ref(db, `scores/${userId}`);

    const unsubscribe = onValue(userScoresRef, (snapshot) => {
      const data = snapshot.val();
      const result: ScoreEntry[] = [];

      if (data) {
        for (const subject in data) {
          for (const setKey in data[subject]) {
            const setNumber = parseInt(setKey.replace("set", ""));
            const setData = data[subject][setKey];
            result.push({
              subject,
              set: setNumber,
              score: setData.score,
              timestamp: setData.timestamp,
            });
          }
        }
      }

      setScores(result);

      // Calculate subject progress
      const calculatedProgress = calculateSubjectProgress(result);
      setSubjectProgress(calculatedProgress);

      // Calculate overall progress
      if (calculatedProgress.length > 0) {
        const total = calculatedProgress.reduce(
          (sum, item) => sum + item.progress,
          0,
        );
        const averageProgress = Math.round(total / calculatedProgress.length);
        setTotalProgress(averageProgress);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Function to get subject display name
  const getSubjectDisplayName = (subject: string) => {
    const subjects = {
      "Criminal Law": "Criminal Law",
      "Crime Detection": "Crime Detection",
      "Law Enforcement": "Law Enforcement",
      "Forensic Science": "Forensic Science",
      Criminalistics: "Criminalistics",
      "Correctional Administration": "Correctional Administration",
    };
    return subjects[subject as keyof typeof subjects] || subject;
  };

  // Default progress data in case scores are loading or empty
  const defaultProgress = [
    { subject: "Criminal Law", progress: 80, color: "#dc2626" },
    { subject: "Crime Detection", progress: 65, color: "#2563eb" },
    { subject: "Law Enforcement", progress: 78, color: "#059669" },
    { subject: "Forensic Science", progress: 45, color: "#7c3aed" },
    { subject: "Criminalistics", progress: 60, color: "#ea580c" },
    { subject: "Correctional Administration", progress: 20, color: "#000000" },
  ];

  const displayProgress =
    loading || subjectProgress.length === 0 ? defaultProgress : subjectProgress;
  const displayTotalProgress = loading ? 68 : totalProgress;

  // Get recent scores (last 3)
  const recentScores = scores
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Header Section - Compact */}
        <View className="bg-red-500 px-5 pt-5 pb-6">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <View className="bg-red-500 rounded-xl items-center justify-center mr-3 border border-white/30">
                <Text className="text-white text-xl">⚖️</Text>
              </View>
              <View className="bg-red-500">
                <Text className="text-white font-serif text-xl font-bold">
                  Criminology
                </Text>
                <Text className="text-white/90 font-serif text-xs">
                  Study Companion
                </Text>
              </View>
            </View>
            <View className="items-end">
              <Text className="text-white/90 font-serif text-xs">
                Total Progress
              </Text>
              <Text className="text-white text-lg font-bold">
                {displayTotalProgress}%
              </Text>
            </View>
          </View>

          {/* Quick Stats - Horizontal */}
          <View className="flex-row justify-between bg-white/10 rounded-xl p-3">
            <View className="items-center">
              <Text className="text-white text-base font-serif font-bold">
                {scores.length}
              </Text>
              <Text className="text-white/80 font-serif text-xs">Attempts</Text>
            </View>
            <View className="items-center">
              <Text className="text-white text-base font-serif font-bold">
                6
              </Text>
              <Text className="text-white/80 font-serif text-xs">Subjects</Text>
            </View>
            <View className="items-center">
              <Text className="text-white text-base font-serif font-bold">
                18
              </Text>
              <Text className="text-white/80 font-serif text-xs">Sets</Text>
            </View>
          </View>
        </View>

        {/* Main Content Area */}
        <View className="flex-1 px-5 pt-5">
          {/* Welcome Message */}
          <View className="mb-5">
            <Text className="text-gray-800 text-2xl font-serif font-bold mb-1">
              Welcome Back!
            </Text>
            <Text className="text-gray-600 text-base font-serif">
              Continue your criminology journey
            </Text>
          </View>

          {/* Large Action Buttons - Very Visible */}
          <View className="space-y-4 mb-6 bg-gray-50 p-4 rounded-xl border border-gray-200">
            {/* Review Mode Button - PROMINENT */}
            <Link href="/review" asChild>
              <TouchableOpacity
                activeOpacity={0.9}
                className="bg-red-500 border-2 border-red-500/30 rounded-2xl p-5 shadow-lg shadow-red-500/30"
              >
                <View className="flex-row items-center">
                  <View className="w-14 h-14 bg-red-600 rounded-xl items-center justify-center mr-4">
                    <BookOpen size={30} color="white" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white text-xl font-serif font-bold mb-1">
                      REVIEW MODE
                    </Text>
                    <Text className="text-white/90 text-sm font-serif">
                      Study flashcards & key concepts
                    </Text>
                  </View>
                  <ChevronRight size={24} color="white" />
                </View>

                {/* Progress Indicator */}
                <View className="mt-4 pt-4 border-t border-white/20">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <Clock size={16} color="white" />
                      <Text className="text-white/90 text-xs ml-2 font-serif">
                        142 topics available
                      </Text>
                    </View>
                    <View className="bg-white/20 px-2 py-1 rounded-full">
                      <Text className="text-white text-xs font-medium font-serif">
                        START
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </Link>

            {/* Practice Test Button */}
            <Link href="/PracticeTest" asChild>
              <TouchableOpacity
                activeOpacity={0.9}
                className="bg-white rounded-2xl p-5 mt-2 border-2 border-red-500/30 shadow-sm"
              >
                <View className="flex-row items-center">
                  <View className="w-14 h-14 bg-red-500/10 rounded-xl items-center justify-center mr-4">
                    <Award size={30} color="#dc2626" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-800 text-xl font-serif font-bold mb-1">
                      PRACTICE TESTS
                    </Text>
                    <Text className="text-gray-600 text-sm font-serif">
                      Test your knowledge with quizzes
                    </Text>
                  </View>
                  <ChevronRight size={24} color="#dc2626" />
                </View>

                {/* Stats */}
                <View className="mt-4 pt-4 border-t border-gray-100">
                  <View className="flex-row items-center">
                    <Target size={16} color="#666" />
                    <Text className="text-gray-600 text-xs ml-2 font-serif">
                      600+ questions available
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </Link>
          </View>

          {/* Recent Activity - Now Dynamic */}
          <View className="mb-6">
            <Text className="text-gray-800 text-lg font-serif font-bold mb-3">
              Recent Activity
            </Text>

            <View className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              {loading ? (
                <View className="space-y-3">
                  {/* Loading skeleton */}
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <View className="w-2 h-2 bg-gray-300 rounded-full mr-3" />
                      <View className="w-32 h-4 bg-gray-200 rounded" />
                    </View>
                    <View className="w-12 h-4 bg-gray-200 rounded" />
                  </View>
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <View className="w-2 h-2 bg-gray-300 rounded-full mr-3" />
                      <View className="w-32 h-4 bg-gray-200 rounded" />
                    </View>
                    <View className="w-12 h-4 bg-gray-200 rounded" />
                  </View>
                </View>
              ) : recentScores.length > 0 ? (
                <View className="space-y-3">
                  {recentScores.map((score, index) => {
                    // Get color based on score
                    const getScoreColor = (scoreValue: number) => {
                      if (scoreValue >= 90) return "#10b981"; // Green
                      if (scoreValue >= 75) return "#3b82f6"; // Blue
                      if (scoreValue >= 60) return "#8b5cf6"; // Purple
                      return "#ef4444"; // Red
                    };

                    // Get status text
                    const getStatusText = (scoreValue: number) => {
                      if (scoreValue >= 75) return "Passed";
                      if (scoreValue >= 60) return "In Progress";
                      return "Needs Review";
                    };

                    const displayName = getSubjectDisplayName(score.subject);
                    const color = getScoreColor(score.score);
                    const status = getStatusText(score.score);
                    const isPassed = score.score >= 75;

                    return (
                      <View
                        key={`${score.subject}-${score.set}-${score.timestamp}`}
                        className="flex-row items-center justify-between"
                      >
                        <View className="flex-row items-center">
                          <View
                            className="w-2 h-2 rounded-full mr-3"
                            style={{ backgroundColor: color }}
                          />
                          <Text className="text-gray-700 font-serif text-sm">
                            {displayName} Set {score.set}
                          </Text>
                        </View>
                        <View className="flex-row items-center">
                          <Text
                            className="text-xs font-serif font-bold mr-2"
                            style={{ color: isPassed ? "#10b981" : "#ef4444" }}
                          >
                            {score.score}%
                          </Text>
                          <Text className="text-gray-500 font-serif text-xs">
                            {status}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              ) : (
                <View className="items-center py-4">
                  <Text className="text-gray-500 text-sm font-serif">
                    No recent activity. Start your first quiz!
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Quick Stats Card */}
          <View className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
            <Text className="text-gray-800 font-bold font-serif text-base mb-3">
              Your Learning Stats
            </Text>

            <View className="flex-row justify-between">
              <View className="items-center">
                <Text className="text-red-500 text-lg font-serif font-bold">
                  42
                </Text>
                <Text className="text-gray-600 font-serif text-xs">
                  Study Hours
                </Text>
              </View>
              <View className="h-8 w-px bg-gray-300" />
              <View className="items-center">
                <Text className="text-red-500 text-lg font-serif font-bold">
                  87%
                </Text>
                <Text className="text-gray-600 font-serif text-xs">
                  Accuracy
                </Text>
              </View>
              <View className="h-8 w-px bg-gray-300" />
              <View className="items-center">
                <Text className="text-red-500 text-lg font-serif font-bold">
                  23
                </Text>
                <Text className="text-gray-600 font-serif text-xs">
                  Chapters
                </Text>
              </View>
            </View>
          </View>

          {/* Study Tips */}
          <View className="mb-6">
            <Text className="text-gray-800 text-lg font-serif font-bold mb-3">
              Study Tips
            </Text>

            <View className="space-y-3">
              <View className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                <View className="flex-row items-start">
                  <Text className="text-amber-600 text-lg  mr-3">💡</Text>
                  <View className="flex-1">
                    <Text className="text-amber-900 font-serif font-bold text-sm mb-1">
                      Daily Practice
                    </Text>
                    <Text className="text-amber-800 text-xs font-serif">
                      Study for 30 minutes daily for 25% better retention
                    </Text>
                  </View>
                </View>
              </View>

              <View className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <View className="flex-row items-start">
                  <Text className="text-blue-600 text-lg mr-3">🎯</Text>
                  <View className="flex-1">
                    <Text className="text-blue-900 font-serif font-bold text-sm mb-1">
                      Smart Review
                    </Text>
                    <Text className="text-blue-800 text-xs font-serif">
                      Focus on weak areas first using practice tests
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Subject Progress - Now Dynamic */}
          <View className="mb-6">
            <Text className="text-gray-800 text-lg font-serif font-bold mb-3">
              Subject Progress
            </Text>

            <View className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              {displayProgress.map((item, index) => (
                <View key={index} className="mb-3 last:mb-0">
                  <View className="flex-row justify-between mb-1">
                    <Text className="text-gray-700 font-serif text-sm">
                      {item.subject}
                    </Text>
                    <Text className="text-gray-700 font-serif text-sm font-medium">
                      {item.progress}%
                    </Text>
                  </View>
                  <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <View
                      className="h-full rounded-full"
                      style={{
                        width: `${item.progress}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Motivational Quote */}
          <View className="bg-red-500/5 rounded-xl p-4 border border-red-500/20">
            <Text className="text-red-500 text-sm italic font-serif text-center mb-1">
              "Justice delayed is justice denied."
            </Text>
            <Text className="text-red-500/60 text-xs font-serif text-center">
              — William E. Gladstone
            </Text>
          </View>

          {/* Footer Space */}
          <View className="h-20" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
