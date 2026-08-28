from datetime import datetime

def format_currency(amount: float, symbol: str = '$') -> str:
    return f"{symbol}{amount:,.2f}"

def get_current_iso_time() -> str:
    return datetime.utcnow().isoformat()
