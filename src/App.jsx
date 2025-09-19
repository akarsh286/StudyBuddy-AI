import { useState } from 'react';
import OpenAI from "openai";

// --- Component Definitions ---

/**
 * Renders the text input area and the generate button.
 */
function InputForm({ onGenerate, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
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

/**
 * Renders the formatted results from the AI, now with added safety checks.
 */
function ResultsDisplay({ results }) {
  // Safely access the properties. If they don't exist, use an empty array as a fallback.
  const summary = results?.summary || "No summary was generated.";
  const keyTerms = results?.keyTerms || [];
  const questions = results?.questions || [];

  return (
    <div className="mt-8 bg-gray-800 p-6 rounded-lg shadow-lg">
      {/* Summary Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-purple-400 mb-3">Summary</h2>
        <p className="text-gray-300 whitespace-pre-wrap">{summary}</p>
      </div>

      {/* Key Terms Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-pink-400 mb-3">Key Terms</h2>
        <ul className="list-disc list-inside space-y-2">
          {keyTerms.map((term, index) => (
            <li key={index} className="text-gray-300">{term}</li>
          ))}
        </ul>
      </div>

      {/* Practice Questions Section */}
      <div>
        <h2 className="text-2xl font-bold text-purple-400 mb-3">Practice Questions</h2>
        <div className="space-y-4">
          {questions.map((q, index) => (
            <div key={index} className="bg-gray-700 p-4 rounded-md">
              <p className="font-semibold text-gray-200">{index + 1}. {q.question}</p>
              <div className="mt-2 space-y-1">
                {(q.options || []).map((option, optIndex) => (
                  <p key={optIndex} className={`pl-4 text-sm ${option === q.answer ? 'text-green-400 font-bold' : 'text-gray-400'}`}>
                    - {option}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


// --- Main App Component ---

const APP_NAME = "StudyBuddy AI";

function App() {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (inputText) => {
  setIsLoading(true);
  setResults(null);
  setError(null);

  const openrouter = new OpenAI({
    apiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
    defaultHeaders: {
      "HTTP-Referer": window.location.href,
      "X-Title": "StudyBuddy AI",
    },
  });

  try {
    const messages = [
      { role: "system", content: `You are a helpful assistant that generates study guides. You will be given a text and must return a single, valid JSON object with three keys: "summary", "keyTerms", and "questions". Inside each question object, use the keys "question", "options", and "answer".` },
      { role: "user", content: inputText }
    ];

    const response = await openrouter.chat.completions.create({
      model: "mistralai/mistral-small-3.2-24b-instruct:free", 
      messages: messages,
      response_format: { type: "json_object" }, 
    });

    const resultsText = response.choices[0].message.content;

    // --- THIS IS THE CRITICAL DEBUGGING LINE ---
    console.log("AI Response:", resultsText); 

    setResults(JSON.parse(resultsText));

  } catch (e) {
    console.error(e);
    setError("Sorry, something went wrong. Please check your API key and try again.");
  } finally {
    setIsLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 font-sans">
      <header className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          StudyBuddy AI 🧠
        </h1>
        <p className="text-gray-400 mt-2">Paste any text to instantly generate a study guide.</p>
      </header>

      <main className="max-w-4xl mx-auto">
        <InputForm onGenerate={handleGenerate} isLoading={isLoading} />
        
        {isLoading && <p className="text-center mt-6 text-gray-400">🧠 AI is thinking...</p>}
        {error && <p className="text-center mt-6 text-red-400">{error}</p>}
        {results && !isLoading && <ResultsDisplay results={results} />}
      </main>
    </div>
  );
}

export default App;
