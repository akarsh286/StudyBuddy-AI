// src/components/ResultsDisplay.jsx

function ResultsDisplay({ results }) {
  // The component expects a 'results' prop with our data
  return (
    <div className="mt-8 bg-gray-800 p-6 rounded-lg shadow-lg">
      {/* Summary Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-purple-400 mb-3">Summary</h2>
        <p className="text-gray-300 whitespace-pre-wrap">{results.summary}</p>
      </div>

      {/* Key Terms Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-pink-400 mb-3">Key Terms</h2>
        <ul className="list-disc list-inside space-y-2">
          {results.keyTerms.map((term, index) => (
            <li key={index} className="text-gray-300">{term}</li>
          ))}
        </ul>
      </div>

      {/* Practice Questions Section */}
      <div>
        <h2 className="text-2xl font-bold text-purple-400 mb-3">Practice Questions</h2>
        <div className="space-y-4">
          {results.questions.map((q, index) => (
            <div key={index} className="bg-gray-700 p-4 rounded-md">
              <p className="font-semibold text-gray-200">{index + 1}. {q.question}</p>
              <div className="mt-2 space-y-1">
                {q.options.map((option, optIndex) => (
                  // Style the correct answer differently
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

export default ResultsDisplay;