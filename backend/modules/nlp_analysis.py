import random

def analyze_nlp(data):
    resume = data.get('resumeText', '').strip()
    
    if not resume:
        return {
            "originality": "0%",
            "entities": [],
            "status": "No resume content detected"
        }
    
    # In a real app, you would use spacy here:
    # import spacy
    # nlp = spacy.load("en_core_web_sm")
    # doc = nlp(resume)
    # entities = [ent.text for ent in doc.ents if ent.label_ in ['ORG', 'GPE', 'PERSON']]
    
    # Mocking NLP Entity Extraction for simplicity
    entities = []
    if "React" in resume: entities.append("React")
    if "Python" in resume: entities.append("Python")
    if "Google" in resume: entities.append("Google")
    if "TechCorp" in resume: entities.append("TechCorp")
    if "Go" in resume: entities.append("Go")
    
    # If the user typed a decent amount of text, simulate originality score
    originality_score = random.randint(75, 98)
    
    return {
        "originality": f"{originality_score}%",
        "entities": entities,
        "status": "Resume parsed successfully"
    }
