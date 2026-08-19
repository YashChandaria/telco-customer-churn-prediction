import joblib
import numpy as np
import pandas as pd
import shap

from src.preprocessing import create_engineered_features


MODEL_PATH = "models/churn_model.pkl"

model = joblib.load(MODEL_PATH)

preprocessor = model.named_steps["preprocessor"]
gb_model = model.named_steps["model"]

feature_names = preprocessor.get_feature_names_out()

explainer = shap.TreeExplainer(gb_model)


def translate_shap_feature(feature):

    translations = {
        "num__tenure": "Customer tenure",
        "num__MonthlyCharges": "Monthly charges",
        "num__TotalCharges": "Total charges",
        "num__service_count": "Number of subscribed services",
        "num__support_security_count":
            "Security and support services",

        "cat__InternetService_Fiber optic":
            "Fiber optic internet service",

        "cat__InternetService_No":
            "No internet service",

        "cat__PaymentMethod_Electronic check":
            "Electronic check payment",

        "cat__PaymentMethod_Credit card (automatic)":
            "Automatic credit card payment",

        "cat__PaymentMethod_Mailed check":
            "Mailed check payment",

        "cat__Contract_One year":
            "Contract structure",

        "cat__Contract_Two year":
            "Contract structure",

        "cat__PaperlessBilling_Yes":
            "Paperless billing",

        "cat__SeniorCitizen_1":
            "Senior citizen status",

        "cat__MultipleLines_Yes":
            "Multiple phone lines",

        "cat__StreamingTV_Yes":
            "Streaming TV service",

        "cat__StreamingMovies_Yes":
            "Streaming movies service",

        "cat__Dependents_Yes":
            "Has dependents",

        "cat__Partner_Yes":
            "Has a partner",

        "cat__gender_Male":
            "Gender"
    }

    return translations.get(feature, feature)


def get_shap_drivers(customer_df, top_n=5):

    customer_engineered = (
        create_engineered_features(customer_df)
    )

    transformed = preprocessor.transform(
        customer_engineered
    )

    shap_values = np.asarray(
        explainer.shap_values(transformed)
    )

    if shap_values.ndim == 1:
        shap_values = shap_values.reshape(1, -1)

    driver_table = pd.DataFrame({
        "Feature": feature_names,
        "SHAP_Value": shap_values[0],
        "Absolute_SHAP": np.abs(shap_values[0])
    })

    driver_table = (
        driver_table
        .sort_values(
            "Absolute_SHAP",
            ascending=False
        )
        .head(top_n)
        .reset_index(drop=True)
    )

    driver_table["Business_Feature"] = (
        driver_table["Feature"]
        .apply(translate_shap_feature)
    )

    return driver_table[
        [
            "Business_Feature",
            "SHAP_Value"
        ]
    ]