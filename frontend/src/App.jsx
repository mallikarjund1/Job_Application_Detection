import { useState } from 'react';
import Home from './components/Home';
import Results from './components/Results';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const dataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'resume' && formData[key]) {
          dataToSend.append('resume', formData[key]);
        } else {
          dataToSend.append(key, formData[key] || '');
        }
      });

      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        body: dataToSend
      });
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message || 'Something went wrong connecting to the backend.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setResults(null);
    setError(null);
  };

  return (
    <div className="min-h-screen font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 cursor-pointer" onClick={resetForm}>
              FraudGuard AI
            </h1>
          </div>
          {results && (
            <button 
              onClick={resetForm}
              className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <div>
              <h3 className="font-semibold text-red-800">Connection Error</h3>
              <p className="text-sm mt-1">{error}</p>
              <p className="text-xs mt-2 opacity-80">Make sure the Flask backend is running on port 5000.</p>
            </div>
          </div>
        )}

        {!results ? (
          <Home onAnalyze={handleAnalyze} loading={loading} />
        ) : (
          <Results data={results} />
        )}
      </main>
    </div>
  );
}

export default App;
