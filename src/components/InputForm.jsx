// src/components/InputForm.jsx
import { useState } from 'react';

function InputForm({ onGenerate, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Don't submit if the text area is empty
    if (!text.trim()) return;
    onGenerate(text);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full h-40 p-3 bg-gray-700 text-gray-200 rounded-md border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          placeholder="Paste your study material here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-md hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Generating...' : 'Generate Study Guide'}
        </button>
      </form>
    </div>
  );
}

export default InputForm;