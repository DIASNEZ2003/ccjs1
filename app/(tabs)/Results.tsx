import { getDatabase, onValue, ref } from "firebase/database";
import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  Clock,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ScoreEntry {
  subject: string;
  set: number;
  score: number;
  timestamp: number;
}

// List of subjects with icons
const subjects = [
  { name: "Criminal Law", icon: "⚖️" },
  { name: "Crime Detection", icon: "📚" },
  { name: "Law Enforcement", icon: "👮" },
  { name: "Forensic Science", icon: "🔬" },
  { name: "Correctional Administration", icon: "🏛️" },
  { name: "Criminalistics", icon: "🔍" },
];

// Replace with your logged-in user ID
const userId = "user_abc123";

// Passing score constant
const PASSING_SCORE = 75;

const Results: React.FC = () => {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalAttempts: 0,
    averageScore: 0,
    passedSets: 0,
    totalSets: 0,
  });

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

      // Calculate statistics
      const totalSets = result.length;
      const passedSets = result.filter((s) => s.score >= PASSING_SCORE).length;
      const averageScore =
        totalSets > 0
          ? result.reduce((sum, s) => sum + s.score, 0) / totalSets
          : 0;

      setStats({
        totalAttempts: totalSets,
        averageScore,
        passedSets,
        totalSets,
      });

      setScores(result);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const toggleSubject = (subject: string) => {
    setExpandedSubject(expandedSubject === subject ? null : subject);
  };

  const getSubjectIcon = (subjectName: string) => {
    const subject = subjects.find((s) => s.name === subjectName);
    return subject ? subject.icon : "📊";
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gradient-to-b from-[#FAF7F5] to-gray-100">
        <View className="items-center">
          <ActivityIndicator size="large" color="#800000" />
          <Text className="text-xl font-semibold text-[#800000] mt-4">
            Loading Results
          </Text>
          <Text className="text-gray-600 mt-2">
            Gathering your performance data...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-gradient-to-b from-[#FAF7F5] to-gray-100"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="pt-10 pb-6 px-4">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-3xl font-bold text-[#800000]">
              Performance Dashboard
            </Text>
            <Text className="text-gray-600 mt-1">
              Track your progress across all subjects
            </Text>
          </View>
          <View className="bg-[#800000]/10 p-3 rounded-full">
            <Trophy size={28} color="#800000" />
          </View>
        </View>

        {/* Quick Stats */}
        <View className="bg-red-500 rounded-2xl p-5 mb-6 shadow-xl">
          <Text className="text-white text-lg font-semibold mb-4">
            Overall Performance
          </Text>
          <View className="flex-row justify-between">
            <View className="items-center">
              <View className="bg-white/20 p-3 rounded-full mb-2">
                <Target size={24} color="white" />
              </View>
              <Text className="text-white text-2xl font-bold">
                {stats.totalAttempts}
              </Text>
              <Text className="text-white/80 text-sm">Total Attempts</Text>
            </View>

            <View className="items-center">
              <View className="bg-white/20 p-3 rounded-full mb-2">
                <TrendingUp size={24} color="white" />
              </View>
              <Text className="text-white text-2xl font-bold">
                {stats.averageScore.toFixed(1)}%
              </Text>
              <Text className="text-white/80 text-sm">Average Score</Text>
            </View>

            <View className="items-center">
              <View className="bg-white/20 p-3 rounded-full mb-2">
                <BarChart3 size={24} color="white" />
              </View>
              <Text className="text-white text-2xl font-bold">
                {stats.passedSets}/{stats.totalSets}
              </Text>
              <Text className="text-white/80 text-sm">Sets Passed</Text>
            </View>
          </View>
        </View>

        {/* Passing Indicator */}
        <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-gray-700 font-semibold">
              Passing Threshold
            </Text>
            <View className="bg-[#800000]/10 px-3 py-1 rounded-full">
              <Text className="text-[#800000] font-bold">{PASSING_SCORE}%</Text>
            </View>
          </View>
          <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <View
              className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full"
              style={{
                width: `${(stats.passedSets / Math.max(stats.totalSets, 1)) * 100}%`,
              }}
            />
          </View>
          <Text className="text-gray-600 text-sm mt-2">
            {Math.round(
              (stats.passedSets / Math.max(stats.totalSets, 1)) * 100,
            )}
            % of sets passed the threshold
          </Text>
        </View>
      </View>

      {/* Subjects List */}
      <View className="px-4 pb-8">
        <Text className="text-xl font-bold text-gray-800 mb-4">
          Subject Performance
        </Text>

        {subjects.map(({ name }) => {
          const subjectScores = scores
            .filter((s) => s.subject === name)
            .sort((a, b) => b.timestamp - a.timestamp);

          const average =
            subjectScores.length > 0
              ? subjectScores.reduce((sum, s) => sum + s.score, 0) /
                subjectScores.length
              : 0;

          const latestScore = subjectScores[0];
          const isExpanded = expandedSubject === name;

          return (
            <TouchableOpacity
              key={name}
              onPress={() => toggleSubject(name)}
              activeOpacity={0.9}
              className="mb-4"
            >
              <View className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                {/* Subject Header */}
                <View className="p-5">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center flex-1">
                      <Text className="text-2xl mr-3">
                        {getSubjectIcon(name)}
                      </Text>
                      <View className="flex-1">
                        <Text className="text-lg font-bold text-gray-800">
                          {name}
                        </Text>
                        <Text className="text-gray-500 text-sm">
                          {subjectScores.length} attempt
                          {subjectScores.length !== 1 ? "s" : ""}
                        </Text>
                      </View>
                    </View>

                    <View className="flex-row items-center space-x-3">
                      {latestScore && (
                        <View
                          className={`px-3 py-1 rounded-full ${latestScore.score >= PASSING_SCORE ? "bg-green-100" : "bg-red-100"}`}
                        >
                          <Text
                            className={`font-bold ${latestScore.score >= PASSING_SCORE ? "text-green-700" : "text-red-700"}`}
                          >
                            {latestScore.score}%
                          </Text>
                        </View>
                      )}
                      {isExpanded ? (
                        <ChevronUp size={20} color="#800000" />
                      ) : (
                        <ChevronDown size={20} color="#800000" />
                      )}
                    </View>
                  </View>
                </View>

                {/* Expanded Content */}
                {isExpanded && (
                  <View className="px-5 pb-5 border-t border-gray-100">
                    {/* Average Score Card */}
                    <View className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 mb-4 border border-gray-200">
                      <View className="flex-row items-center justify-between mb-2">
                        <Text className="text-gray-700 font-semibold">
                          Average Performance
                        </Text>
                        <View
                          className={`px-3 py-1 rounded-full ${average >= PASSING_SCORE ? "bg-green-100" : "bg-red-100"}`}
                        >
                          <Text
                            className={`font-bold ${average >= PASSING_SCORE ? "text-green-700" : "text-red-700"}`}
                          >
                            {average.toFixed(1)}%
                          </Text>
                        </View>
                      </View>
                      <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <View
                          className="h-full bg-gradient-to-r from-[#800000] to-[#a00000] rounded-full"
                          style={{ width: `${Math.min(average, 100)}%` }}
                        />
                      </View>
                    </View>

                    {/* Individual Sets */}
                    <Text className="text-gray-700 font-semibold mb-3">
                      Set Results
                    </Text>
                    <View className="space-y-3">
                      {[1, 2, 3].map((set) => {
                        const setScore = subjectScores.find(
                          (s) => s.set === set,
                        );
                        return (
                          <View
                            key={set}
                            className="bg-gray-50 rounded-xl p-4 flex-row justify-between items-center"
                          >
                            <View className="flex-row items-center">
                              <View className="w-10 h-10 rounded-full bg-[#800000]/10 justify-center items-center mr-4">
                                <Text className="text-[#800000] font-bold">
                                  {set}
                                </Text>
                              </View>
                              <View>
                                <Text className="font-semibold text-gray-800">
                                  Set {set}
                                </Text>
                                {setScore && (
                                  <View className="flex-row items-center mt-1">
                                    <Clock size={14} color="#666" />
                                    <Text className="text-gray-500 text-xs ml-1">
                                      {formatDate(setScore.timestamp)}
                                    </Text>
                                  </View>
                                )}
                              </View>
                            </View>

                            {setScore ? (
                              <View className="flex-row items-center space-x-4">
                                <View
                                  className={`px-3 py-1 rounded-full ${setScore.score >= PASSING_SCORE ? "bg-green-100" : "bg-red-100"}`}
                                >
                                  <Text
                                    className={`font-bold ${setScore.score >= PASSING_SCORE ? "text-green-700" : "text-red-700"}`}
                                  >
                                    {setScore.score}%
                                  </Text>
                                </View>
                                <View
                                  className={`w-2 h-2 rounded-full ${setScore.score >= PASSING_SCORE ? "bg-green-500" : "bg-red-500"}`}
                                />
                              </View>
                            ) : (
                              <View className="px-4 py-2 bg-gray-200 rounded-full">
                                <Text className="text-gray-500 text-sm">
                                  Not Attempted
                                </Text>
                              </View>
                            )}
                          </View>
                        );
                      })}
                    </View>

                    {/* Progress Summary */}
                    {subjectScores.length > 0 && (
                      <View className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200">
                        <Text className="text-gray-700 font-semibold mb-2">
                          Progress Summary
                        </Text>
                        <Text className="text-gray-600">
                          {average >= PASSING_SCORE
                            ? "🎉 Excellent work! "
                            : "📈 Keep practicing! "}
                          Your average score in {name} is {average.toFixed(1)}%
                          {average >= PASSING_SCORE
                            ? ", meeting the passing threshold."
                            : ", below the passing threshold of " +
                              PASSING_SCORE +
                              "%."}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Empty State */}
        {scores.length === 0 && (
          <View className="bg-white rounded-2xl p-8 items-center shadow-sm border border-gray-100">
            <View className="bg-[#800000]/10 p-4 rounded-full mb-4">
              <Trophy size={40} color="#800000" />
            </View>
            <Text className="text-xl font-bold text-gray-800 mb-2">
              No Results Yet
            </Text>
            <Text className="text-gray-600 text-center mb-6">
              Complete quizzes to see your performance data here. Your results
              will appear automatically.
            </Text>
            <TouchableOpacity className="bg-[#800000] py-3 px-6 rounded-full">
              <Text className="text-white font-semibold">
                Start Your First Quiz
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Results;
