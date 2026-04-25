import React from 'react';
import { ShieldAlert, ShieldCheck, Activity, CheckSquare, Search, FileSearch, AlertTriangle, Layers } from 'lucide-react';

const Badge = ({ children, type }) => {
  const colors = {
    Passed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Failed: 'bg-red-100 text-red-800 border-red-200',
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    'Not Found': 'bg-slate-100 text-slate-800 border-slate-200',
    Info: 'bg-blue-100 text-blue-800 border-blue-200'
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${colors[type] || colors.Info}`}>
      {children}
    </span>
  );
};

export default function Results({ data }) {
  if (!data || !data.final_result) return null;

  const { ml_analysis, rule_check, nlp_analysis, verification, final_result } = data;
  const isAccepted = final_result.status === 'Accepted';

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* 5. Final Decision Header (Prominent) */}
      <div className={`card overflow-hidden relative ${isAccepted ? 'border-emerald-200 bg-emerald-50/50' : 'border-red-200 bg-red-50/50'}`}>
        <div className={`absolute top-0 left-0 w-2 h-full ${isAccepted ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pl-4">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${isAccepted ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
              {isAccepted ? <ShieldCheck className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
            </div>
            <div>
              <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Final Decision</h2>
              <div className="text-3xl font-bold mt-1 text-slate-900">{final_result.status}</div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-500">Risk Score:</span>
              <span className={`text-2xl font-bold ${isAccepted ? 'text-emerald-600' : 'text-red-600'}`}>
                {Math.round(final_result.fraud_score * 100)}%
              </span>
            </div>
          </div>
        </div>

        {!isAccepted && final_result.reasons?.length > 0 && (
          <div className="mt-6 pt-6 border-t border-red-200/50 pl-4">
            <h3 className="text-sm font-semibold text-red-900 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Rejection Reasons
            </h3>
            <ul className="space-y-2">
              {final_result.reasons.map((reason, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* 1. ML Analysis */}
        <div className="card space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-500" />
              ML Analysis
            </h3>
            <Badge type="Info">{ml_analysis.model_version}</Badge>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
            <span className="text-sm text-slate-600">Confidence Level</span>
            <span className="font-bold text-slate-900">{ml_analysis.confidence}</span>
          </div>
          
          <div className="space-y-3 pt-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Feature Importance</p>
            {Object.entries(ml_analysis.feature_importance).map(([feature, score]) => (
              <div key={feature} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-700">{feature}</span>
                  <span className="font-medium">{score}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 rounded-full" style={{ width: `${score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Rule Checker */}
        <div className="card space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
            <CheckSquare className="w-5 h-5 text-primary-500" />
            Rule Checker
          </h3>
          
          <div className="grid gap-3">
            {Object.entries(rule_check).map(([rule, status]) => (
              <div key={rule} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-white shadow-sm">
                <span className="text-sm font-medium text-slate-700">{rule}</span>
                <Badge type={status}>{status}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* 3. NLP Analysis */}
        <div className="card space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
            <FileSearch className="w-5 h-5 text-primary-500" />
            NLP Analysis
          </h3>
          
          <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg mb-4">
            <span className="text-sm text-slate-600">Originality Score</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">{nlp_analysis.originality}</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</p>
            <p className={`text-sm ${nlp_analysis.status.includes('No resume') ? 'text-red-600 font-medium' : 'text-slate-700'}`}>
              {nlp_analysis.status}
            </p>
          </div>

          {nlp_analysis.entities && nlp_analysis.entities.length > 0 && (
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Detected Entities</p>
              <div className="flex flex-wrap gap-2">
                {nlp_analysis.entities.map((entity, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-100 border border-slate-200 text-slate-600 text-xs rounded-md">
                    {entity}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Verification Module */}
        <div className="card space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
            <Search className="w-5 h-5 text-primary-500" />
            Verification Checks
          </h3>
          
          <div className="grid gap-3">
            {Object.entries(verification).map(([check, status]) => {
              // Determine badge type based on status string
              let badgeType = 'Info';
              if (status === 'Pending') badgeType = 'Pending';
              if (status === 'Not Found' || status.includes('0/')) badgeType = 'Failed';
              if (status === 'Verified' || status === 'Found' || status.includes('successful') && !status.includes('0/')) badgeType = 'Passed';
              
              return (
                <div key={check} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-white shadow-sm">
                  <span className="text-sm font-medium text-slate-700">{check}</span>
                  <Badge type={badgeType}>{status}</Badge>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
