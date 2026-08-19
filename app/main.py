from pathlib import Path

import pandas as pd

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from app.schemas import CustomerInput
from src.prediction import predict_customer_risk


# =========================================
# Paths
# =========================================

BASE_DIR = Path(__file__).resolve().parent.parent

STATIC_DIR = BASE_DIR / "static"
TEMPLATES_DIR = BASE_DIR / "templates"


# =========================================
# FastAPI
# =========================================

app = FastAPI(
    title="Telco Customer Churn Prediction API",
    description=(
        "Machine Learning API for predicting "
        "customer churn risk."
    ),
    version="1.0.0"
)


# =========================================
# Static files
# =========================================

app.mount(
    "/static",
    StaticFiles(
        directory=str(STATIC_DIR)
    ),
    name="static"
)


# =========================================
# Jinja templates
# =========================================

templates = Jinja2Templates(
    directory=str(TEMPLATES_DIR)
)


# =========================================
# Home page
# =========================================

@app.get(
    "/",
    response_class=HTMLResponse
)
def home(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )


# =========================================
# Health check
# =========================================

@app.get("/health")
def health():

    return {
        "status": "healthy"
    }


# =========================================
# Prediction
# =========================================

@app.post("/predict")
def predict(customer: CustomerInput):

    customer_dict = customer.model_dump()

    customer_df = pd.DataFrame(
        [customer_dict]
    )

    result = predict_customer_risk(
        customer_df
    )

    return result