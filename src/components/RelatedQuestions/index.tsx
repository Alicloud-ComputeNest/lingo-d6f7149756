import React from 'react';
import { MessageCircle, ThumbsUp, Eye } from 'lucide-react';
import type { RelatedQuestion } from '../../App';

interface RelatedQuestionsProps {
  questions: RelatedQuestion[];
}

const RelatedQuestions: React.FC<RelatedQuestionsProps> = ({ questions }) => {
  return (
    <div className="card">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">相关问题</h2>
      </div>
      <div className="divide-y divide-gray-100">
        {questions.map((question) => (
          <div key={question.id} className="p-5 hover:bg-gray-50 transition-colors cursor-pointer">
            <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-blue-600">
              {question.title}
            </h3>
            <div className="flex items-center text-sm text-gray-500">
              <div className="flex items-center mr-4">
                <ThumbsUp className="w-3 h-3 mr-1" />
                <span>{question.votes}</span>
              </div>
              <div className="flex items-center mr-4">
                <MessageCircle className="w-3 h-3 mr-1" />
                <span>{question.answersCount}</span>
              </div>
              <div className="flex items-center">
                <Eye className="w-3 h-3 mr-1" />
                <span>{question.views}</span>
              </div>
              <span className="ml-auto text-gray-400">by {question.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedQuestions;