import React, { useState } from 'react';
import { Database, BookOpen, Target, Users, Trophy, Play, Eye, CheckCircle } from 'lucide-react';
import DatabaseSchema from './components/DatabaseSchema';
import ExerciseList from './components/ExerciseList';
import ExerciseDetail from './components/ExerciseDetail';
import { Exercise } from './types/Exercise';
import { exercises } from './data/exercises';

type TabType = 'schema' | 'exercises' | 'exercise-detail';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('schema');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<number>>(new Set());

  const handleExerciseSelect = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setActiveTab('exercise-detail');
  };

  const handleExerciseComplete = (exerciseId: number) => {
    setCompletedExercises(prev => new Set([...prev, exerciseId]));
  };

  const handleBackToList = () => {
    setActiveTab('exercises');
    setSelectedExercise(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'schema':
        return <DatabaseSchema />;
      case 'exercises':
        return (
          <ExerciseList 
            exercises={exercises}
            completedExercises={completedExercises}
            onExerciseSelect={handleExerciseSelect}
          />
        );
      case 'exercise-detail':
        return selectedExercise ? (
          <ExerciseDetail 
            exercise={selectedExercise}
            onComplete={handleExerciseComplete}
            onBack={handleBackToList}
          />
        ) : null;
      default:
        return <DatabaseSchema />;
    }
  };

  const getTabIcon = (tabId: TabType) => {
    switch (tabId) {
      case 'schema': return Database;
      case 'exercises': return Target;
      case 'exercise-detail': return Play;
      default: return Database;
    }
  };

  const getTabLabel = (tabId: TabType) => {
    switch (tabId) {
      case 'schema': return 'Schéma de Base';
      case 'exercises': return 'Exercices';
      case 'exercise-detail': return selectedExercise?.title || 'Exercice';
      default: return 'Schéma';
    }
  };

  const visibleTabs: TabType[] = selectedExercise 
    ? ['schema', 'exercises', 'exercise-detail']
    : ['schema', 'exercises'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-6">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg mr-4">
              <span className="text-2xl font-bold">LK</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              SQLSolution - Expert Training
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Maîtrisez SQL du niveau intermédiaire à expert avec des exercices pratiques avancés, 
            des guides étape par étape, et un système d'aide intelligent pour apprendre en s'amusant.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
              <span>{completedExercises.size} exercices complétés</span>
            </div>
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-1 text-blue-500" />
              <span>{exercises.length} exercices disponibles</span>
            </div>
          </div>
        </header>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex overflow-x-auto">
              {visibleTabs.map((tab) => {
                const Icon = getTabIcon(tab);
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab
                        ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    {getTabLabel(tab)}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {renderContent()}
          </div>
        </div>

        <footer className="text-center mt-8 text-gray-500">
          <div className="space-y-2">
            <p>💡 <strong>Conseil :</strong> Utilisez les indices et le guide étape par étape pour progresser à votre rythme</p>
            <p className="text-xs">🚀 <strong>LK SQLSolution</strong> - Votre partenaire pour maîtriser SQL comme un expert</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;