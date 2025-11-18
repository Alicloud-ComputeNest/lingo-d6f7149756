import React from 'react';
import QuestionDetail from './components/QuestionDetail';
import AnswerItem from './components/AnswerItem';
import RelatedQuestions from './components/RelatedQuestions';
import AnswerForm from './components/AnswerForm';
import data from './mock.json';

export interface User {
  id: number;
  name: string;
  avatar: string;
  reputation: number;
}

export interface Question {
  id: number;
  title: string;
  content: string;
  author: User;
  tags: string[];
  createdAt: string;
  views: number;
  votes: number;
  answersCount: number;
  isResolved: boolean;
}

export interface Answer {
  id: number;
  content: string;
  author: User;
  createdAt: string;
  votes: number;
  isAccepted: boolean;
}

export interface RelatedQuestion {
  id: number;
  title: string;
  author: string;
  votes: number;
  answersCount: number;
  views: number;
}

function App() {
  const { question, answers, relatedQuestions } = data;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">知识分享社区</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主内容区 */}
          <div className="lg:col-span-2 space-y-6">
            <QuestionDetail question={question} />
            
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {answers.length} 个回答
              </h2>
              <div className="flex space-x-2">
                <button className="btn-secondary text-sm">按时间排序</button>
                <button className="btn-secondary text-sm">按票数排序</button>
              </div>
            </div>
            
            <div className="space-y-6">
              {answers.map((answer) => (
                <AnswerItem 
                  key={answer.id} 
                  answer={answer} 
                  isBestAnswer={answer.isAccepted}
                />
              ))}
            </div>
            
            <AnswerForm />
          </div>
          
          {/* 侧边栏 */}
          <div className="space-y-6">
            <RelatedQuestions questions={relatedQuestions} />
            
            <div className="card">
              <div className="p-5 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">热门标签</h2>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {['React', 'Vue', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'CSS', 'HTML'].map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;