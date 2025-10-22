import React from 'react';
import { Target, Clock, Star, CheckCircle, Play, TrendingUp } from 'lucide-react';
import { Exercise } from '../types/Exercise';

interface ExerciseListProps {
  exercises: Exercise[];
  completedExercises: Set<number>;
  onExerciseSelect: (exercise: Exercise) => void;
}

const ExerciseList: React.FC<ExerciseListProps> = ({ 
  exercises, 
  completedExercises, 
  onExerciseSelect 
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'intermediate': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'advanced': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'expert': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'intermediate': return <Target className="w-4 h-4" />;
      case 'advanced': return <TrendingUp className="w-4 h-4" />;
      case 'expert': return <Star className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const groupedExercises = exercises.reduce((acc, exercise) => {
    if (!acc[exercise.category]) {
      acc[exercise.category] = [];
    }
    acc[exercise.category].push(exercise);
    return acc;
  }, {} as Record<string, Exercise[]>);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Exercices SQL - Du Niveau Intermédiaire à Expert
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Chaque exercice est conçu pour vous faire progresser étape par étape. 
          Les solutions incluent des explications détaillées sur le "pourquoi", le "comment" et le "quand".
        </p>
      </div>

      {Object.entries(groupedExercises).map(([category, categoryExercises]) => (
        <div key={category} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">{category}</h3>
            <p className="text-sm text-gray-600 mt-1">
              {categoryExercises.length} exercice{categoryExercises.length > 1 ? 's' : ''} • 
              {categoryExercises.filter(ex => completedExercises.has(ex.id)).length} complété{categoryExercises.filter(ex => completedExercises.has(ex.id)).length > 1 ? 's' : ''}
            </p>
          </div>
          
          <div className="divide-y divide-gray-200">
            {categoryExercises.map((exercise) => {
              const isCompleted = completedExercises.has(exercise.id);
              
              return (
                <div 
                  key={exercise.id}
                  className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onExerciseSelect(exercise)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h4 className="text-lg font-semibold text-gray-800 mr-3">
                          {exercise.title}
                        </h4>
                        {isCompleted && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">
                        {exercise.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDifficultyColor(exercise.difficulty)}`}>
                          {getDifficultyIcon(exercise.difficulty)}
                          <span className="ml-1 capitalize">{exercise.difficulty}</span>
                        </span>
                        
                        <div className="flex items-center text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>
                            {exercise.difficulty === 'intermediate' ? '15-20 min' : 
                             exercise.difficulty === 'advanced' ? '25-35 min' : '40-60 min'}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {exercise.concepts.slice(0, 3).map((concept, index) => (
                            <span 
                              key={index}
                              className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded"
                            >
                              {concept}
                            </span>
                          ))}
                          {exercise.concepts.length > 3 && (
                            <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                              +{exercise.concepts.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="ml-4 flex items-center">
                      <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Play className="w-4 h-4 mr-2" />
                        {isCompleted ? 'Revoir' : 'Commencer'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="text-center">
          <Star className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Progression Recommandée
          </h3>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Commencez par les exercices <strong>intermédiaires</strong> pour consolider vos bases, 
            puis progressez vers les niveaux <strong>avancés</strong> et <strong>experts</strong>. 
            Chaque exercice construit sur les concepts des précédents.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExerciseList;