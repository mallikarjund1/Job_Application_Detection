import { useState } from 'react';
import { User, Mail, Phone, BookOpen, Briefcase, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

const InputGroup = ({ label, icon: Icon, ...props }) => (
  <div className="space-y-1.5">
    <label className="label-text flex items-center gap-2">
      <Icon className="w-4 h-4 text-slate-400" />
      {label}
    </label>
    <input className="input-field" {...props} />
  </div>
);

export default function Home({ onAnalyze, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    resume: null,
    referenceName: '',
    referenceContact: '',
    linkedinUrl: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze(formData);
  };



  return (
    <div className="grid lg:grid-cols-[1fr,400px] gap-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Submit Application</h2>
          <p className="text-slate-500 mt-2">Enter the candidate's details below for AI-powered fraud analysis.</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary-500 rounded-l-2xl"></div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <InputGroup label="Full Name" name="name" value={formData.name} onChange={handleChange} required icon={User} placeholder="Jane Doe" />
            <InputGroup label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required icon={Mail} placeholder="jane@example.com" />
            <InputGroup label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} required icon={Phone} placeholder="+1 234 567 890" />
            <InputGroup label="LinkedIn Profile" name="linkedinUrl" value={formData.linkedinUrl} onChange={handleChange} icon={CheckCircle2} placeholder="linkedin.com/in/..." />
          </div>

          <hr className="border-slate-100" />

          <div className="space-y-4">
            <InputGroup label="Education" name="education" value={formData.education} onChange={handleChange} required icon={BookOpen} placeholder="B.S. Computer Science" />
            <InputGroup label="Work Experience" name="experience" value={formData.experience} onChange={handleChange} required icon={Briefcase} placeholder="Software Engineer (2020-2023)" />
          </div>

          <hr className="border-slate-100" />

          <div className="space-y-1.5">
            <label className="label-text flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-400" />
              Resume Upload
            </label>
            <input 
              type="file"
              name="resume" 
              onChange={(e) => setFormData({...formData, resume: e.target.files[0]})}
              className="input-field" 
              accept=".pdf,.doc,.docx,.txt"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <InputGroup label="Reference Name" name="referenceName" value={formData.referenceName} onChange={handleChange} icon={User} placeholder="John Smith" />
            <InputGroup label="Reference Contact" name="referenceContact" value={formData.referenceContact} onChange={handleChange} icon={Mail} placeholder="john@example.com" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-8">
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Analyzing Application...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Analyze Application
              </span>
            )}
          </button>
        </form>
      </div>

      <div className="space-y-6">

        
        <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100">
          <h4 className="font-semibold text-blue-900 mb-2">How it works</h4>
          <ul className="text-sm text-blue-800 space-y-2 list-disc list-inside">
            <li><strong>ML Analysis:</strong> Scans patterns with Random Forest</li>
            <li><strong>Rules:</strong> Checks domains, gaps, phone formats</li>
            <li><strong>NLP:</strong> Extracts entities and checks originality</li>
            <li><strong>Verification:</strong> Cross-references external data</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
