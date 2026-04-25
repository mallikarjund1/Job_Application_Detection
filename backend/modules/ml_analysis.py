import random
import numpy as np
from sklearn.ensemble import RandomForestClassifier

# In a real scenario, this would load a pre-trained model:
# model = joblib.load('models/random_forest.pkl')

def analyze_ml(data):
    # Simulate an ML model prediction based on the data
    
    # Simple heuristic to make the mock model look somewhat intelligent
    email = data.get('email', '')
    resume = data.get('resumeText', '')
    
    email_quality = 94 if '@gmail.com' in email or '@yahoo.com' in email else 35
    exp_consistency = 74 if len(resume) > 50 else 12
    ref_quality = 75 if data.get('referenceContact') else 0
    
    # Mocking Random Forest Output
    base_fraud_score = 0.8 if email_quality < 50 or exp_consistency < 20 else 0.12
    
    # Add slight random noise to simulate prediction probability
    fraud_score = min(max(base_fraud_score + random.uniform(-0.05, 0.05), 0.0), 1.0)
    
    confidence = int((1.0 - abs(0.5 - fraud_score) * 2) * 100) if fraud_score > 0.4 and fraud_score < 0.6 else random.randint(80, 95)
    
    return {
        "confidence": f"{confidence}%",
        "model_version": "RF-v2.1",
        "feature_importance": {
            "Email Domain Quality": email_quality,
            "Experience Consistency": exp_consistency,
            "Reference Quality": ref_quality
        },
        "_raw_score": fraud_score # Internal use for decision engine
    }
