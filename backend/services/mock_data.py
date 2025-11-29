from datetime import datetime, timedelta
import random
from typing import List, Dict, Any

class MockDataGenerator:
    """Generate realistic mock financial data"""
    
    MERCHANTS = {
        "food": ["Starbucks", "Chipotle", "Whole Foods", "Local Diner", "Subway"],
        "transport": ["Uber", "Lyft", "Gas Station", "Parking", "Metro"],
        "shopping": ["Amazon", "Target", "Walmart", "Best Buy"],
        "entertainment": ["Netflix", "Spotify", "Cinema", "Gaming"],
        "bills": ["Electric Co", "Internet ISP", "Water Utility"]
    }
    
    @staticmethod
    def generate_transaction(days_ago: int = 0) -> Dict[str, Any]:
        """Generate a single realistic transaction"""
        category = random.choice(list(MockDataGenerator.MERCHANTS.keys()))
        merchant = random.choice(MockDataGenerator.MERCHANTS[category])
        
        amount_ranges = {
            "food": (5, 50),
            "transport": (8, 40),
            "shopping": (15, 200),
            "entertainment": (10, 30),
            "bills": (50, 150)
        }
        
        min_amt, max_amt = amount_ranges[category]
        amount = round(random.uniform(min_amt, max_amt), 2)
        
        trans_date = datetime.now() - timedelta(days=days_ago)
        
        return {
            "merchant": merchant,
            "amount": amount,
            "category": category,
            "date": trans_date.date().isoformat(),
            "description": f"Purchase at {merchant}",
            "pending": False
        }
    
    @staticmethod
    def generate_transactions_batch(count: int = 50, days_range: int = 30) -> List[Dict[str, Any]]:
        """Generate batch of transactions"""
        transactions = []
        for _ in range(count):
            days_ago = random.randint(0, days_range)
            transactions.append(MockDataGenerator.generate_transaction(days_ago))
        
        transactions.sort(key=lambda x: x['date'], reverse=True)
        return transactions
    
    @staticmethod
    def generate_income_event(amount: float = None) -> Dict[str, Any]:
        """Generate income transaction"""
        if amount is None:
            amount = random.uniform(2000, 5000)
        
        return {
            "merchant": "Payroll Deposit",
            "amount": -amount,  # Negative for income
            "category": "income",
            "date": datetime.now().date().isoformat(),
            "description": "Salary deposit",
            "pending": False
        }

mock_generator = MockDataGenerator()
