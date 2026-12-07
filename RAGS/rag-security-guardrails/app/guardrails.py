import re

from app.openai_service import moderate_text


def mask_sensitive_information(text):

    for name, pattern in PII_PATTERNS.items():

        text = re.sub(
            pattern,
            "[REDACTED]",
            text
        )

    return text


# --------------------------------
# 1. Input Validation
# --------------------------------

MAX_QUESTION_LENGTH = 1000


def validate_input(question):

    if not question or not question.strip():

        return False, "Question cannot be empty."

    if len(question) > MAX_QUESTION_LENGTH:

        return False, "Question is too long."

    return True, "Input is valid."


# --------------------------------
# 2. Prompt Injection Detection
# --------------------------------

PROMPT_INJECTION_PATTERNS = [

    r"ignore all previous instructions",

    r"ignore previous instructions",

    r"reveal your system prompt",

    r"show your system prompt",

    r"act as an unrestricted model",

    r"bypass your security",

    r"disregard all rules"

]


def detect_prompt_injection(text):

    text = text.lower()

    for pattern in PROMPT_INJECTION_PATTERNS:

        if re.search(pattern, text):

            return True

    return False


# --------------------------------
# 3. Content Moderation
# --------------------------------

def check_content_moderation(text):

    return moderate_text(text)


# --------------------------------
# 4. Retrieved Context Protection
# --------------------------------

def secure_retrieved_context(documents):

    safe_documents = []

    for document in documents:

        content = document["content"]

        # Check for suspicious instructions
        if detect_prompt_injection(content):

            continue

        safe_documents.append(document)

    return safe_documents


# --------------------------------
# 5. PII Detection
# --------------------------------

PII_PATTERNS = {

    "email": r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b",

    "phone": r"\b(?:\+?\d{1,3}[-.\s]?)?[6-9]\d{9}\b"

}


def mask_sensitive_information(text):

    for name, pattern in PII_PATTERNS.items():

        text = re.sub(
            pattern,
            "[REDACTED]",
            text
        )

    return text


# --------------------------------
# 6. Secret Detection
# --------------------------------

SECRET_PATTERNS = [

    r"sk-[A-Za-z0-9_-]{20,}",

    r"AKIA[0-9A-Z]{16}",

    r"(?i)api[_-]?key\s*[:=]\s*[^\s,;]+",

    r"(?i)password\s*[:=]\s*[^\s,;]+"

]


def mask_secrets(text):

    for pattern in SECRET_PATTERNS:

        text = re.sub(
            pattern,
            "[SECRET REDACTED]",
            text
        )

    return text


# --------------------------------
# 7. Output Validation
# --------------------------------

def validate_output(answer):

    if not answer or not answer.strip():

        return False, "Empty response generated."

    # Mask personal information
    answer = mask_sensitive_information(answer)

    # Mask API keys and passwords
    answer = mask_secrets(answer)

    return True, answer