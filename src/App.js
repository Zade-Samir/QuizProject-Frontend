import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentDashboard from './pages/StudentDashboard';
import LibraryLanding from './pages/LibraryLanding';
import LearningLibrary from './pages/LearningLibrary';
import SavedQuizzesLanding from './pages/SavedQuizzesLanding';
import SavedQuizzesList from './pages/SavedQuizzesList';
import TestHistoryList from './pages/TestHistoryList';
import QuizDetails from './pages/QuizDetails';
import Performance from './pages/Performance';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<StudentDashboard />} />
          <Route path="/library" element={<LibraryLanding />} />
          <Route path="/library/list" element={<LearningLibrary />} />
          <Route path="/saved-quizzes" element={<SavedQuizzesLanding />} />
          <Route path="/saved-quizzes/list" element={<SavedQuizzesList />} />
          <Route path="/test-history" element={<TestHistoryList />} />
          <Route path="/test-history/:quizId" element={<QuizDetails />} />
          <Route path="/performances" element={<Performance />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
