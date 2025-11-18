import React, { useState } from 'react';

const AnswerForm: React.FC = () => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里应该提交答案到服务器
    console.log('提交答案:', content);
    alert('答案提交成功！');
    setContent('');
  };

  return (
    <div className="card">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">撰写答案</h2>
      </div>
      <form onSubmit={handleSubmit} className="p-5">
        <div className="mb-4">
          <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-2">
            您的回答
          </label>
          <textarea
            id="answer"
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="请输入您的回答..."
            required
          />
        </div>
        <div className="flex justify-end">
          <button type="submit" className="btn-primary">
            提交答案
          </button>
        </div>
      </form>
    </div>
  );
};

export default AnswerForm;