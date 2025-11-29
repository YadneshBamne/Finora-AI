from datetime import datetime, timedelta
from typing import Optional, Dict, Any
import json

def format_currency(amount: float, currency: str = "USD") -> str:
    """Format amount as currency"""
    symbols = {"USD": "$", "INR": "₹", "EUR": "€"}
    symbol = symbols.get(currency, "$")
    return f"{symbol}{amount:,.2f}"

def calculate_date_range(days: int = 30) -> tuple:
    """Calculate start and end date for given days"""
    end_date = datetime.now().date()
    start_date = end_date - timedelta(days=days)
    return start_date.isoformat(), end_date.isoformat()

def categorize_transaction(merchant: str, category: Optional[str] = None) -> str:
    """Enhanced transaction categorization"""
    categories_map = {
        "food": ["restaurant", "cafe", "food", "grocery", "uber eats", "zomato", "swiggy"],
        "transport": ["uber", "ola", "gas", "fuel", "parking", "metro"],
        "shopping": ["amazon", "flipkart", "mall", "store", "shop"],
        "entertainment": ["netflix", "spotify", "movie", "game", "prime"],
        "bills": ["electricity", "water", "internet", "phone", "rent"],
        "health": ["hospital", "pharmacy", "doctor", "clinic"],
    }
    
    merchant_lower = merchant.lower()
    
    for cat, keywords in categories_map.items():
        if any(keyword in merchant_lower for keyword in keywords):
            return cat
    
    return category or "other"

def calculate_spending_velocity(transactions: list) -> Dict[str, Any]:
    """Calculate spending rate and patterns"""
    if not transactions:
        return {"daily_average": 0, "trend": "stable"}
    
    total = sum(t.get('amount', 0) for t in transactions)
    days = len(set(t.get('date') for t in transactions))
    daily_avg = total / days if days > 0 else 0
    
    # Simple trend calculation
    recent = transactions[:len(transactions)//2]
    older = transactions[len(transactions)//2:]
    
    recent_avg = sum(t.get('amount', 0) for t in recent) / len(recent) if recent else 0
    older_avg = sum(t.get('amount', 0) for t in older) / len(older) if older else 0
    
    trend = "increasing" if recent_avg > older_avg * 1.1 else "decreasing" if recent_avg < older_avg * 0.9 else "stable"
    
    return {
        "daily_average": daily_avg,
        "trend": trend,
        "total": total
    }

def generate_embedding_text(transaction: Dict[str, Any]) -> str:
    """Generate text for embedding from transaction"""
    return f"{transaction.get('merchant', '')} {transaction.get('category', '')} {transaction.get('amount', 0)}"
