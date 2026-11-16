
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    Central configuration for the Resumate backend.

    Values can be loaded from environment variables
    or from the project's .env file.
    """

    # Application information
    APP_NAME: str = "Resumate AI Backend"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True

    # Frontend configuration
    CORS_ORIGINS: str = "http://localhost:5173"

    # API configuration
    API_PREFIX: str = "/api"

    # Environment configuration
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    @property
    def cors_origins_list(self) -> list[str]:
        """
        Convert comma-separated frontend URLs
        into a Python list.
        """
        return [
            origin.strip()
            for origin in self.CORS_ORIGINS.split(",")
            if origin.strip()
        ]


# Create one settings object for the application
settings = Settings()
