# Telco Customer Churn Prediction & Explainable Retention System

An end-to-end machine learning application that predicts customer churn probability, classifies customer risk, explains predictions using SHAP, and provides actionable customer-retention recommendations through a FastAPI web application.

---

## 1. Project Overview

Customer churn is a major challenge for telecom companies. Identifying customers who are likely to leave allows businesses to take proactive retention actions.

This project develops an explainable customer churn prediction system using the Telco Customer Churn dataset.

The system goes beyond simply predicting whether a customer will churn.

It provides:

- Churn probability
- Risk classification
- Individual prediction explanations
- Top churn drivers using SHAP
- Business-oriented retention recommendations
- Interactive web dashboard
- REST API through FastAPI

---

## 2. Problem Statement

Traditional churn analysis often relies on manually analyzing customer information or using models that provide predictions without explaining why a customer is considered risky.

This project addresses the problem by developing an automated and explainable system that can:

1. Predict the probability of customer churn.
2. Identify high-risk customers.
3. Explain the factors contributing to the prediction.
4. Recommend appropriate retention actions.

---

## 3. Objectives

The main objectives of the project are:

- Perform data preprocessing and exploratory analysis.
- Engineer meaningful customer-service features.
- Compare multiple machine learning models.
- Optimize the final model using cross-validation.
- Optimize the classification threshold for churn detection.
- Evaluate the model using multiple metrics.
- Apply SHAP for model explainability.
- Generate customer-specific retention recommendations.
- Deploy the model through FastAPI.
- Provide an interactive web-based prediction dashboard.

---

## 4. Dataset

The project uses the Telco Customer Churn dataset.

The original dataset contains customer demographic information, service subscriptions, contract information, billing information, and churn status.

Important variables include:

- Gender
- SeniorCitizen
- Partner
- Dependents
- Tenure
- PhoneService
- MultipleLines
- InternetService
- OnlineSecurity
- OnlineBackup
- DeviceProtection
- TechSupport
- StreamingTV
- StreamingMovies
- Contract
- PaperlessBilling
- PaymentMethod
- MonthlyCharges
- TotalCharges
- Churn

---

## 5. Feature Engineering

Additional features were created to capture customer service usage and customer lifecycle information.

### Service Count

Counts the number of subscribed services.

```text
service_count