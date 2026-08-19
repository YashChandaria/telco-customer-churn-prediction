def generate_recommendations(customer_df):

    customer = customer_df.iloc[0]

    recommendations = []

    if customer["Contract"] == "Month-to-month":
        recommendations.append(
            "Consider offering a suitable longer-term "
            "contract incentive."
        )

    if customer["tenure"] <= 6:
        recommendations.append(
            "Prioritize early-life customer engagement "
            "and onboarding."
        )

    if customer["MonthlyCharges"] >= 70:
        recommendations.append(
            "Review pricing/value perception and consider "
            "a suitable personalized offer."
        )

    if customer["OnlineSecurity"] == "No":
        recommendations.append(
            "Consider offering or explaining the value "
            "of online security services."
        )

    if customer["TechSupport"] == "No":
        recommendations.append(
            "Consider proactive technical support or "
            "support-plan outreach."
        )

    if customer["PaymentMethod"] == "Electronic check":
        recommendations.append(
            "Consider encouraging a convenient automatic "
            "payment option if appropriate."
        )

    if customer["InternetService"] == "Fiber optic":
        recommendations.append(
            "Review fiber-service satisfaction and "
            "investigate service-related concerns."
        )

    return recommendations