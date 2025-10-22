import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Eye, EyeOff, Lightbulb, Target, Clock, Database, HelpCircle, BookOpen } from 'lucide-react';
import { Exercise } from '../types/Exercise';
import CodeBlock from './CodeBlock';

interface ExerciseDetailProps {
  exercise: Exercise;
  onComplete: (exerciseId: number) => void;
  onBack: () => void;
}

const ExerciseDetail: React.FC<ExerciseDetailProps> = ({ exercise, onComplete, onBack }) => {
  const [showSolution, setShowSolution] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showStepByStep, setShowStepByStep] = useState(false);

  const handleComplete = () => {
    onComplete(exercise.id);
    setShowSolution(true);
    setShowExplanation(true);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'intermediate': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'advanced': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'expert': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour aux exercices
        </button>
        
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(exercise.difficulty)}`}>
            <Target className="w-4 h-4 mr-1" />
            {exercise.difficulty}
          </span>
          <div className="flex items-center text-gray-500 text-sm">
            <Clock className="w-4 h-4 mr-1" />
            {exercise.difficulty === 'intermediate' ? '15-20 min' : 
             exercise.difficulty === 'advanced' ? '25-35 min' : '40-60 min'}
          </div>
        </div>
      </div>

      {/* Exercise Title and Description */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-3">{exercise.title}</h1>
        <p className="text-gray-600 mb-4">{exercise.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {exercise.concepts.map((concept, index) => (
            <span 
              key={index}
              className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
            >
              {concept}
            </span>
          ))}
        </div>

        <div className="flex items-center text-sm text-gray-500">
          <Database className="w-4 h-4 mr-1" />
          <span>Tables utilisées: {exercise.tables.join(', ')}</span>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg p-6">
        <h2 className="text-lg font-semibold text-yellow-800 mb-3 flex items-center">
          <Target className="w-5 h-5 mr-2" />
          Énoncé du Problème
        </h2>
        <div className="text-yellow-700 whitespace-pre-line">
          {exercise.problem}
        </div>
      </div>

      {/* Expected Result */}
      <div className="bg-green-50 border-l-4 border-green-400 rounded-r-lg p-6">
        <h2 className="text-lg font-semibold text-green-800 mb-3">
          Résultat Attendu
        </h2>
        <div className="text-green-700 whitespace-pre-line text-sm font-mono bg-white p-4 rounded border">
          {exercise.expectedResult}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center space-x-4">
        {exercise.hints && (
          <button
            onClick={() => setShowHints(!showHints)}
            className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            {showHints ? 'Masquer les Indices' : 'Voir les Indices'}
          </button>
        )}
        
        {exercise.stepByStep && (
          <button
            onClick={() => setShowStepByStep(!showStepByStep)}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            {showStepByStep ? 'Masquer le Guide' : 'Guide Étape par Étape'}
          </button>
        )}
        
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showSolution ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
          {showSolution ? 'Masquer la Solution' : 'Voir la Solution'}
        </button>
        
        <button
          onClick={handleComplete}
          className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Marquer comme Complété
        </button>
      </div>

      {/* Hints */}
      {showHints && exercise.hints && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-yellow-800 mb-4 flex items-center">
            <HelpCircle className="w-5 h-5 mr-2" />
            Indices pour vous aider
          </h2>
          <ul className="space-y-2">
            {exercise.hints.map((hint, index) => (
              <li key={index} className="flex items-start">
                <span className="inline-block w-6 h-6 bg-yellow-200 text-yellow-800 rounded-full text-sm font-semibold flex items-center justify-center mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-yellow-700">{hint}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Step by Step Guide */}
      {showStepByStep && exercise.stepByStep && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-purple-800 mb-4 flex items-center">
            <BookOpen className="w-5 h-5 mr-2" />
            Guide Étape par Étape
          </h2>
          <div className="space-y-6">
            {exercise.stepByStep.map((step, index) => (
              <div key={index} className="border-l-4 border-purple-300 pl-4">
                <h3 className="font-semibold text-purple-700 mb-2">
                  Étape {step.step}: {step.title}
                </h3>
                <p className="text-purple-600 text-sm mb-3">{step.explanation}</p>
                <CodeBlock code={step.code} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Solution */}
      {showSolution && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Database className="w-5 h-5 mr-2" />
            Solution SQL
          </h2>
          <CodeBlock code={exercise.solution} />
        </div>
      )}

      {/* Explanation */}
      {(showSolution || showExplanation) && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-indigo-800 mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2" />
            Explication Détaillée
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-indigo-700 mb-2">🤔 Pourquoi cette approche ?</h3>
              <p className="text-indigo-600 text-sm leading-relaxed">{exercise.explanation.why}</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-indigo-700 mb-2">⚙️ Comment ça fonctionne ?</h3>
              <p className="text-indigo-600 text-sm leading-relaxed">{exercise.explanation.how}</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-indigo-700 mb-2">⏰ Quand utiliser cette technique ?</h3>
              <p className="text-indigo-600 text-sm leading-relaxed">{exercise.explanation.when}</p>
            </div>
            
            {exercise.explanation.alternatives && (
              <div>
                <h3 className="font-semibold text-indigo-700 mb-2">🔄 Approches alternatives</h3>
                <p className="text-indigo-600 text-sm leading-relaxed">{exercise.explanation.alternatives}</p>
              </div>
            )}
            
            {exercise.explanation.performance && (
              <div>
                <h3 className="font-semibold text-indigo-700 mb-2">⚡ Considérations de performance</h3>
                <p className="text-indigo-600 text-sm leading-relaxed">{exercise.explanation.performance}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExerciseDetail;