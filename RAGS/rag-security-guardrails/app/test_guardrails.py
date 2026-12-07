from app.guardrails import mask_sensitive_information

text = """
My email is student@gmail.com

Please contact admin@vproskills.com
"""

result = mask_sensitive_information(text)

print(result)