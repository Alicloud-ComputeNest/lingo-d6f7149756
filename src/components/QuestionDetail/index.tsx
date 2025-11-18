import React, { useState } from 'react';
import { User, Calendar, Eye, ThumbsUp, MessageCircle, Tag, Check, ChevronUp, ChevronDown } from 'lucide-react';
import type { Question } from '../../App';

interface QuestionDetailProps {
  question: Question;
}

const QuestionDetail: React.FC<QuestionDetailProps> = ({ question }) => {
  const [voteCount, setVoteCount] = useState(question.votes);
  const [hasVoted, setHasVoted] = useState(false);
  const [expanded, setExpanded] = useState(true);

  const handleVote = () => {
    if (!hasVoted) {
      setVoteCount(voteCount + 1);
      setHasVoted(true);
    }
  };

  return (
    <div className="card">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{question.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {question.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {question.isResolved && (
            <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm font-medium">
              <Check className="w-4 h-4 mr-1" />
              已解决
            </div>
          )}
        </div>

        <div className="flex items-center text-sm text-gray-500 mb-6">
          <div className="flex items-center mr-4">
            <User className="w-4 h-4 mr-1" />
            <span>{question.author.name}</span>
            <span className="mx-2">•</span>
            <span className="font-medium text-blue-600">{question.author.reputation} 声望</span>
          </div>
          <div className="flex items-center mr-4">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{new Date(question.createdAt).toLocaleDateString('zh-CN')}</span>
          </div>
          <div className="flex items-center">
            <Eye className="w-4 h-4 mr-1" />
            <span>{question.views} 浏览</span>
          </div>
        </div>

        <div className="relative">
          <div className={`prose max-w-none ${!expanded ? 'line-clamp-4' : ''}`}>
            <p className="text-gray-700 whitespace-pre-line">{question.content}</p>
          </div>
          {!expanded && (
            <button 
              onClick={() => setExpanded(true)}
              className="mt-2 text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              展开全文
              <ChevronDown className="w-4 h-4 ml-1" />
            </button>
          )}
          {expanded && (
            <button 
              onClick={() => setExpanded(false)}
              className="mt-2 text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              收起
              <ChevronUp className="w-4 h-4 ml-1" />
            </button>
          )}
        </div>

        <div className="flex items-center mt-6 pt-4 border-t border-gray-100">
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
          <button className="flex items-center px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600">
            <MessageCircle className="w-4 h-4 mr-1" />
            <span>{question.answersCount} 回答</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetail;