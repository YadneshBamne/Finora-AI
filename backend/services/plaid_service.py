from plaid.api import plaid_api
from plaid.model.products import Products
from plaid.model.country_code import CountryCode
from plaid.model.link_token_create_request import LinkTokenCreateRequest
from plaid.model.link_token_create_request_user import LinkTokenCreateRequestUser
from plaid.model.item_public_token_exchange_request import ItemPublicTokenExchangeRequest
from plaid.model.transactions_get_request import TransactionsGetRequest
from plaid.model.accounts_get_request import AccountsGetRequest
from plaid import ApiClient, Configuration
from datetime import datetime, timedelta
from utils.config import settings
import logging

logger = logging.getLogger(__name__)

class PlaidService:
    def __init__(self):
        configuration = Configuration(
            host=self._get_plaid_host(),
            api_key={
                'clientId': settings.PLAID_CLIENT_ID,
                'secret': settings.PLAID_SECRET,
            }
        )
        api_client = ApiClient(configuration)
        self.client = plaid_api.PlaidApi(api_client)
    
    def _get_plaid_host(self):
        env = settings.PLAID_ENV.lower()
        if env == 'sandbox':
            return 'https://sandbox.plaid.com'
        elif env == 'development':
            return 'https://development.plaid.com'
        elif env == 'production':
            return 'https://production.plaid.com'
        return 'https://sandbox.plaid.com'
    
    def create_link_token(self, user_id: str, user_name: str = "User"):
        try:
            request = LinkTokenCreateRequest(
                products=[Products('transactions')],
                client_name="Financial Coach",
                country_codes=[CountryCode('US')],
                language='en',
                user=LinkTokenCreateRequestUser(client_user_id=user_id),
                redirect_uri=None,
            )
            response = self.client.link_token_create(request)
            return response.to_dict()
        except Exception as e:
            logger.error(f"Error creating link token: {e}")
            raise
    
    def exchange_public_token(self, public_token: str):
        try:
            request = ItemPublicTokenExchangeRequest(public_token=public_token)
            response = self.client.item_public_token_exchange(request)
            return response.to_dict()
        except Exception as e:
            logger.error(f"Error exchanging token: {e}")
            raise
    
    def get_transactions(self, access_token: str, start_date: str, end_date: str):
        try:
            request = TransactionsGetRequest(
                access_token=access_token,
                start_date=datetime.strptime(start_date, '%Y-%m-%d').date(),
                end_date=datetime.strptime(end_date, '%Y-%m-%d').date(),
            )
            response = self.client.transactions_get(request)
            return response.to_dict()
        except Exception as e:
            logger.error(f"Error fetching transactions: {e}")
            raise
    
    def get_accounts(self, access_token: str):
        try:
            request = AccountsGetRequest(access_token=access_token)
            response = self.client.accounts_get(request)
            return response.to_dict()
        except Exception as e:
            logger.error(f"Error fetching accounts: {e}")
            raise

plaid_service = PlaidService()
