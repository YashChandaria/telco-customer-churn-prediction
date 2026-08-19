import pandas as pd


def create_engineered_features(customer_df):

    customer_df = customer_df.copy()

    service_columns = [
        "PhoneService",
        "MultipleLines",
        "InternetService",
        "OnlineSecurity",
        "OnlineBackup",
        "DeviceProtection",
        "TechSupport",
        "StreamingTV",
        "StreamingMovies"
    ]

    customer_df["service_count"] = (
        customer_df[service_columns]
        .apply(
            lambda row: sum(
                value not in [
                    "No",
                    "No internet service",
                    "No phone service"
                ]
                for value in row
            ),
            axis=1
        )
    )

    support_security_columns = [
        "OnlineSecurity",
        "TechSupport"
    ]

    customer_df["support_security_count"] = (
        customer_df[support_security_columns]
        .apply(
            lambda row: sum(
                value == "Yes"
                for value in row
            ),
            axis=1
        )
    )

    customer_df["tenure_group"] = pd.cut(
        customer_df["tenure"],
        bins=[-1, 6, 12, 24, 48, 72],
        labels=[
            "0-6 months",
            "7-12 months",
            "13-24 months",
            "25-48 months",
            "49-72 months"
        ]
    )

    return customer_df