import React, { useState } from 'react';
import { User, Calendar, ThumbsUp, Check } from 'lucide-react';
import type { Answer } from '../../App';

interface AnswerItemProps {
  answer: Answer;
  isBestAnswer?: boolean;
}

const AnswerItem: React.FC<AnswerItemProps> = ({ answer, isBestAnswer }) => {
  const [voteCount, setVoteCount] = useState(answer.votes);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = () => {
    if (!hasVoted) {
      setVoteCount(voteCount + 1);
      setHasVoted(true);
    }
  };

  return (
    <div className={`card ${isBestAnswer ? 'border-2 border-green-500' : ''}`}>
      {isBestAnswer && (
        <div className="bg-green-50 border-b border-green-100 px-4 py-2 flex items-center">
          <Check className="w-4 h-4 text-green-600 mr-2" />
          <span className="text-green-700 font-medium text-sm">最佳答案</span>
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-start mb-4">
          <img 
            src={answer.author.avatar} 
            alt={answer.author.name} 
            className="w-10 h-10 rounded-full mr-3"
          />
          <div>
            <div className="font-medium text-gray-900">{answer.author.name}</div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium text-blue-600 mr-2">{answer.author.reputation} 声望</span>
              <Calendar className="w-3 h-3 mr-1" />
              <span>{new Date(answer.createdAt).toLocaleDateString('zh-CN')}</span>
            </div>
          </div>
        </div>

        <div className="prose max-w-none mb-4">
          <pre className="whitespace-pre-wrap text-gray-700 font-sans">{answer.content}</pre>
        </div>

        <div className="flex items-center">
          <button 
            onClick={handleVote}
            className={`flex items-center px-3 py-1.5 rounded-lg mr-3 ${
              hasVoted 
                ? 'bg-blue-100 text-blue-600' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
          >
            <ThumbsUp className="w-4 h-4 mr-1" />
            <span>{voteCount}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnswerItem;