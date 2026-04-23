from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
    )

    # 🔹 Database
    database_url: str

    # 🔹 JWT Authentication
    secret_key: SecretStr
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # 🔹 Frontend (React)
    frontend_url: str = "http://localhost:3000"


settings = Settings()