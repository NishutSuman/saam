import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { HiAcademicCap, HiUserGroup, HiSparkles, HiCheckCircle, HiXCircle, HiRefresh, HiPlay, HiPhotograph } from 'react-icons/hi';
import quizData from '../data/quizQuestions.json';
import siteConfig from '../config/siteConfig';

export default function ComingSoon() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showWrongAnimation, setShowWrongAnimation] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [showLogoConfetti, setShowLogoConfetti] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const questions = quizData.questions;
  const pointsPerQuestion = quizData.pointsPerQuestion;

  const handleAnswerSelect = (answerIndex) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    setShowResult(true);
    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer;

    if (isCorrect) {
      setScore(prev => prev + pointsPerQuestion);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      setShowWrongAnimation(true);
      setTimeout(() => setShowWrongAnimation(false), 1000);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
    setShowQuiz(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / (questions.length * pointsPerQuestion)) * 100;
    if (percentage === 100) return "Perfect Score! You're a true SSVM legend! 🏆";
    if (percentage >= 80) return "Excellent! Your memories are crystal clear! 🌟";
    if (percentage >= 60) return "Good job! You remember the good old days! 😊";
    if (percentage >= 40) return "Not bad! Time to reconnect with old friends! 📚";
    return "Looks like it's time for a school reunion! 🎒";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Confetti for correct answers */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          gravity={0.3}
        />
      )}

      {/* Confetti for logo click */}
      {showLogoConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={150}
          gravity={0.25}
          colors={['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444']}
        />
      )}

      {/* Wrong answer shake animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
        }
        .shake { animation: shake 0.5s ease-in-out; }
        .float { animation: float 3s ease-in-out infinite; }
        .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
      `}</style>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating graduation caps */}
        <div className="absolute top-20 left-10 text-blue-500/20 float" style={{ animationDelay: '0s' }}>
          <HiAcademicCap className="w-16 h-16" />
        </div>
        <div className="absolute top-40 right-20 text-purple-500/20 float" style={{ animationDelay: '1s' }}>
          <HiAcademicCap className="w-24 h-24" />
        </div>
        <div className="absolute bottom-40 left-1/4 text-indigo-500/20 float" style={{ animationDelay: '2s' }}>
          <HiUserGroup className="w-20 h-20" />
        </div>
        <div className="absolute bottom-20 right-1/3 text-blue-400/20 float" style={{ animationDelay: '0.5s' }}>
          <HiSparkles className="w-16 h-16" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {!showQuiz ? (
          /* Coming Soon Section */
          <div className="text-center max-w-3xl mx-auto">
            {/* Logo - clickable with confetti */}
            <div className="mb-8">
              <button
                onClick={() => {
                  setShowLogoConfetti(true);
                  setTimeout(() => setShowLogoConfetti(false), 3000);
                }}
                className="w-36 h-36 md:w-40 md:h-40 mx-auto rounded-full bg-white p-4 pulse-glow cursor-pointer hover:scale-105 transition-transform"
              >
                <img
                  src={siteConfig.logo}
                  alt={siteConfig.name}
                  className="w-full h-full object-contain"
                />
              </button>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Exciting</span> is Coming!
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 mb-6">
              SSVM Alumni Association of Mangalpur (SAAM)
            </p>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              We're building a digital home for all the SAAM Members. A place to reconnect,
              reminisce, and relive the golden memories of our school days. Get ready to meet
              your old friends, teachers, and batchmates!
            </p>

            {/* Features preview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { icon: HiUserGroup, label: 'Alumni Network' },
                { icon: HiAcademicCap, label: 'Batch Groups' },
                { icon: HiSparkles, label: 'Events' },
                { icon: HiPhotograph, label: 'Gallery' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-blue-500/50 transition-colors"
                >
                  <item.icon className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                  <span className="text-sm text-gray-300">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Quiz CTA */}
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-3">
                🎓 While You Wait...
              </h2>
              <p className="text-gray-300 mb-6">
                Take our fun nostalgia quiz and test your memories of SSVM Mangalpur!
              </p>
              <button
                onClick={() => setShowQuiz(true)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25"
              >
                <HiPlay className="w-5 h-5" />
                Start Quiz
              </button>
            </div>

            {/* Social hint */}
            <p className="mt-10 text-gray-500 text-sm">
              Stay tuned! Follow us for updates.
            </p>
          </div>
        ) : !quizCompleted ? (
          /* Quiz Section */
          <div className={`w-full max-w-2xl mx-auto ${showWrongAnimation ? 'shake' : ''}`}>
            {/* Quiz header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {quizData.quizTitle}
              </h2>
              <p className="text-gray-400">{quizData.quizDescription}</p>
            </div>

            {/* Progress and Score */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Question</span>
                <span className="text-white font-bold">{currentQuestion + 1}/{questions.length}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Score:</span>
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {score}
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 bg-white/10 rounded-full mb-8 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question card */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10">
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">
                {questions[currentQuestion].question}
              </h3>

              {/* Options */}
              <div className="grid gap-3 mb-6">
                {questions[currentQuestion].options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === questions[currentQuestion].correctAnswer;
                  const showCorrectness = showResult;

                  let optionClass = 'border-white/20 hover:border-blue-500/50 bg-white/5';
                  if (isSelected && !showCorrectness) {
                    optionClass = 'border-blue-500 bg-blue-500/20';
                  }
                  if (showCorrectness) {
                    if (isCorrect) {
                      optionClass = 'border-green-500 bg-green-500/20';
                    } else if (isSelected && !isCorrect) {
                      optionClass = 'border-red-500 bg-red-500/20';
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showResult}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${optionClass} ${
                        showResult ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white">{option}</span>
                        {showCorrectness && isCorrect && (
                          <HiCheckCircle className="w-6 h-6 text-green-500" />
                        )}
                        {showCorrectness && isSelected && !isCorrect && (
                          <HiXCircle className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Action button */}
              {!showResult ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    selectedAnswer === null
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
                  }`}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white transition-all"
                >
                  {currentQuestion < questions.length - 1 ? 'Next Question →' : 'See Results 🎉'}
                </button>
              )}
            </div>

            {/* Back button */}
            <button
              onClick={resetQuiz}
              className="mt-6 text-gray-400 hover:text-white transition-colors mx-auto block"
            >
              ← Back to Home
            </button>
          </div>
        ) : (
          /* Quiz Results */
          <div className="text-center max-w-lg mx-auto">
            {score >= (questions.length * pointsPerQuestion) / 2 && (
              <Confetti
                width={windowSize.width}
                height={windowSize.height}
                recycle={false}
                numberOfPieces={300}
              />
            )}

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <HiAcademicCap className="w-12 h-12 text-white" />
              </div>

              <h2 className="text-3xl font-bold text-white mb-4">Quiz Completed!</h2>

              <div className="mb-6">
                <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {score}
                </span>
                <span className="text-2xl text-gray-400">/{questions.length * pointsPerQuestion}</span>
              </div>

              <p className="text-xl text-gray-300 mb-8">
                {getScoreMessage()}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={resetQuiz}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-colors"
                >
                  <HiRefresh className="w-5 h-5" />
                  Play Again
                </button>
                <button
                  onClick={() => {
                    resetQuiz();
                    setShowQuiz(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium rounded-xl transition-all"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </div>
  );
}
