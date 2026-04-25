from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
import io

# Import our 5 modules
from modules.ml_analysis import analyze_ml
from modules.rule_checker import check_rules
from modules.nlp_analysis import analyze_nlp
from modules.verification import run_verification
from modules.decision_engine import make_final_decision

app = Flask(__name__)
CORS(app)

@app.route('/analyze', methods=['POST'])
def analyze():
    data = dict(request.form)
    
    if 'resume' in request.files:
        file = request.files['resume']
        if file.filename.endswith('.pdf'):
            try:
                pdf_reader = PyPDF2.PdfReader(io.BytesIO(file.read()))
                text = ""
                for page in pdf_reader.pages:
                    text += page.extract_text() + "\n"
                data['resumeText'] = text
            except Exception:
                data['resumeText'] = ""
        else:
            try:
                data['resumeText'] = file.read().decode('utf-8', errors='ignore')
            except Exception:
                data['resumeText'] = ""
    else:
        data['resumeText'] = ""
        
    if not data and not data.get('resumeText'):
        return jsonify({"error": "No data provided"}), 400

    # 1. Machine Learning Analysis
    ml_result = analyze_ml(data)
    
    # 2. Rule-Based Validation
    rule_result = check_rules(data)
    
    # 3. NLP Resume Analysis
    nlp_result = analyze_nlp(data)
    
    # 4. External Verification Checks
    verification_result = run_verification(data)
    
    # 5. Final Decision Engine
    final_result = make_final_decision(
        ml_result, rule_result, nlp_result, verification_result, data
    )
    
    # Combine everything into the strict output structure requested
    response = {
        "ml_analysis": ml_result,
        "rule_check": rule_result,
        "nlp_analysis": nlp_result,
        "verification": verification_result,
        "final_result": final_result
    }
    
    return jsonify(response)

if __name__ == '__main__':
    # Initialize spacy or ML models if needed before starting
    print("Starting Fraud Detection AI System...")
    app.run(debug=True, port=5000)
