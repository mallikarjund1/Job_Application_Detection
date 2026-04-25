import random

def run_verification(data):
    linkedin_url = data.get('linkedinUrl', '')
    
    # Linkedin Match Logic
    linkedin_match = "Not Found"
    if linkedin_url:
        linkedin_match = "Verified" if "linkedin.com/in/" in linkedin_url else "Not Found"
        
    # Employment Verification
    # Simulate pending or verified based on the presence of a reference
    emp_verification = "Pending"
    if data.get('referenceContact') and "gmail.com" not in data.get('referenceContact'):
        emp_verification = "Verified"
        
    # External Checks
    checks_passed = 0
    if linkedin_match == "Verified": checks_passed += 1
    if emp_verification == "Verified": checks_passed += 1
    
    return {
        "Employment Verification": emp_verification,
        "LinkedIn Match": linkedin_match,
        "External Checks": f"{checks_passed}/2 successful"
    }
