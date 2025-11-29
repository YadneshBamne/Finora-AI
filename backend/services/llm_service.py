from openai import OpenAI
from utils.config import settings
from typing import List, Dict, Any
import logging

logger = logging.getLogger(__name__)

class LLMService:
    def __init__(self):
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)
        self.model = settings.OPENAI_MODEL
        logger.info("OpenAI client initialized")
    
    def generate_insight(self, prompt: str, context: Dict[str, Any] = None) -> str:
        """Generate financial insight using LLM"""
        try:
            system_prompt = """You are a helpful financial coach assistant. 
            Provide personalized, actionable financial advice based on user's spending patterns.
            Be encouraging, specific, and focus on practical steps."""
            
            messages = [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt}
            ]
            
            if context:
                messages.insert(1, {
                    "role": "system",
                    "content": f"User context: {context}"
                })
            
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.7,
                max_tokens=500
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            logger.error(f"LLM generation error: {e}")
            return "Unable to generate insight at this time."
    
    def create_embedding(self, text: str) -> List[float]:
        """Create vector embedding for semantic search"""
        try:
            response = self.client.embeddings.create(
                model="text-embedding-3-small",
                input=text
            )
            return response.data[0].embedding
            
        except Exception as e:
            logger.error(f"Embedding error: {e}")
            return []
    
    def analyze_spending_pattern(self, transactions: List[Dict]) -> str:
        """Analyze spending patterns and generate summary"""
        try:
            # Prepare transaction summary
            total = sum(t.get('amount', 0) for t in transactions)
            categories = {}
            
            for t in transactions:
                cat = t.get('category', 'other')
                categories[cat] = categories.get(cat, 0) + t.get('amount', 0)
            
            prompt = f"""Analyze this spending data and provide 3 key insights:
            
            Total spent: ${total:.2f}
            Top categories: {', '.join([f"{k}: ${v:.2f}" for k, v in sorted(categories.items(), key=lambda x: x[1], reverse=True)[:3]])}
            Number of transactions: {len(transactions)}
            
            Provide specific, actionable advice."""
            
            return self.generate_insight(prompt)
            
        except Exception as e:
            logger.error(f"Pattern analysis error: {e}")
            return "Unable to analyze spending pattern."

# Singleton instance
llm_service = LLMService()
