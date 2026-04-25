def make_final_decision(ml_result, rule_result, nlp_result, verification_result, data):
    # This is the critical engine where final decision MUST override ML score
    # Even if fraud score is LOW, application must be REJECTED if:
    # * Resume is missing
    # * Reference is incomplete
    # * LinkedIn not found
    
    reasons = []
    
    # Check overrides
    if not data.get('resumeText', '').strip():
        reasons.append("Missing resume content")
        
    if rule_result["Reference Contact"] == "Failed":
        reasons.append("Incomplete reference")
        
    if verification_result["LinkedIn Match"] == "Not Found":
        reasons.append("Unverified LinkedIn profile")
        
    if rule_result["Email Domain"] == "Failed":
        reasons.append("Suspicious email domain detected")
        
    if rule_result["Employment Gap"] == "Failed":
        reasons.append("Unexplained employment gap detected")
        
    # Base ML Score
    raw_score = ml_result.get('_raw_score', 0.5)
    if raw_score > 0.6:
        reasons.append(f"High risk profile detected by ML model (Score: {raw_score:.2f})")
        
    if len(reasons) > 0:
        status = "Rejected"
    else:
        status = "Accepted"
        
    # Remove internal _raw_score from ML output for frontend
    fraud_score = raw_score
    if '_raw_score' in ml_result:
        del ml_result['_raw_score']
        
    # Ensure fraud_score is mathematically sound
    # If rejected for strict rules but ML score was low, we might still want to reflect high risk, 
    # but prompt says "Even if fraud score is LOW, application must be REJECTED".
    # So we keep the raw fraud score but override the status.
    
    return {
        "status": status,
        "fraud_score": fraud_score,
        "reasons": reasons
    }
