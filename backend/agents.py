from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.output_parsers import StrOutputParser, JsonOutputParser
from dotenv import load_dotenv
import os

load_dotenv()

# Initialize Gemini
# gemini-2.5-flash is faster and cheaper, gemini-pro is stronger
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash", 
    temperature=0.7,
    google_api_key=os.getenv("GOOGLE_API_KEY")
)

PERSONALITIES = {
    "Debater A": "You are Debater A (Pro). You are logical, academic, and calm. You support the motion.",
    "Debater B": "You are Debater B (Con). You are skeptical, aggressive, and witty. You oppose the motion.",
}

# --- Prompts ---

debater_prompt = ChatPromptTemplate.from_template("""
{personality}
Topic: {topic}
Current Round: {round_type}
Recent Transcript: {transcript}
Retrieved Facts/Evidence: {evidence}

Your goal: Construct a short, persuasive argument (max 3 sentences).
1. Acknowledge the opponent's point if this is a rebuttal.
2. Use the provided evidence to back your claim.
3. End with a strong rhetorical hook.

Argument:
""")

moderator_prompt = ChatPromptTemplate.from_template("""
You are the Moderator.
Topic: {topic}
Current Round: {round}

Your job is to briefly introduce the round and call upon the next speaker. 
Keep it under 20 words.
""")

judge_prompt = ChatPromptTemplate.from_template("""
You are the Judge.
Topic: {topic}
Round: {round}
Transcript of this round: 
{transcript}

Analyze the performance. Return ONLY a JSON object with this structure:
{{
    "winner": "Debater A" or "Debater B",
    "scores": {{ "Debater A": 8, "Debater B": 7 }},
    "reasoning": "Short explanation of why."
}}
""")

# --- Chains ---
def get_debater_chain():
    return debater_prompt | llm | StrOutputParser()

def get_moderator_chain():
    return moderator_prompt | llm | StrOutputParser()

def get_judge_chain():
    return judge_prompt | llm | JsonOutputParser()