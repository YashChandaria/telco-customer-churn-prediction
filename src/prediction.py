import joblib
import numpy as np

from src.preprocessing import create_engineered_features
from src.recommendations import generate_recommendations
from src.explainability import get_shap_drivers


MODEL_PATH = "models/churn_model.pkl"

model = joblib.load(MODEL_PATH)


def assign_risk_level(probability):

    if probability < 0.30:
        return "Low"

    elif probability < 0.60:
        return "Medium"

    else:
        return "High"


def predict_customer_risk(customer_df):

    customer_engineered = (
        create_engineered_features(
            customer_df
        )
    )

    probability = model.predict_proba(
        customer_engineered
    )[0, 1]

    predicted_churn = int(
        probability >= 0.30
    )

    risk_level = assign_risk_level(
        probability
    )

    recommendations = (
        generate_recommendations(
            customer_df
        )
    )

    drivers = get_shap_drivers(
        customer_df,
        top_n=5
    )

    return {
        "churn_probability": round(
            float(probability),
            4
        ),
        "predicted_churn": predicted_churn,
        "prediction": (
            "Likely to Churn"
            if predicted_churn
            else "Likely to Stay"
        ),
        "risk_level": risk_level,

        "top_drivers": drivers.to_dict(
            orient="records"
        ),

        "recommendations": recommendations
    }