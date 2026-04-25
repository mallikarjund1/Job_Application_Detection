import re

def check_rules(data):
    email = data.get('email', '')
    phone = data.get('phone', '')
    experience = data.get('experience', '')
    ref_contact = data.get('referenceContact', '')
    
    # Email validation rule
    suspicious_domains = ['temp-mail.org', 'suspicious-domain.com', '10minutemail.com']
    email_passed = "Passed"
    if any(domain in email for domain in suspicious_domains):
        email_passed = "Failed"
        
    # Phone validation rule
    phone_passed = "Passed"
    if phone == '00000000' or len(re.sub(r'\D', '', phone)) < 7:
        phone_passed = "Failed"
        
    # Employment Gap (Mocked logic - in reality, parse dates from experience string)
    gap_passed = "Passed"
    if "2020-2021" in experience and "2023" not in experience:
        # Just a mock check to fail the bad sample
        gap_passed = "Failed"
        
    # Reference contact
    ref_passed = "Passed" if ref_contact else "Failed"
    
    return {
        "Email Domain": email_passed,
        "Phone Number": phone_passed,
        "Employment Gap": gap_passed,
        "Reference Contact": ref_passed
    }
