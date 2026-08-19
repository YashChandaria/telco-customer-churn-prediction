const form = document.getElementById(
    "predictionForm"
);

const resultSection = document.getElementById(
    "resultSection"
);

const predictButton = document.getElementById(
    "predictButton"
);

const buttonText = document.getElementById(
    "buttonText"
);

const buttonLoader = document.getElementById(
    "buttonLoader"
);


form.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        setLoading(true);


        const customer = {

            gender:
                document.getElementById(
                    "gender"
                ).value,

            SeniorCitizen:
                Number(
                    document.getElementById(
                        "SeniorCitizen"
                    ).value
                ),

            Partner:
                document.getElementById(
                    "Partner"
                ).value,

            Dependents:
                document.getElementById(
                    "Dependents"
                ).value,

            tenure:
                Number(
                    document.getElementById(
                        "tenure"
                    ).value
                ),

            PhoneService:
                document.getElementById(
                    "PhoneService"
                ).value,

            MultipleLines:
                document.getElementById(
                    "MultipleLines"
                ).value,

            InternetService:
                document.getElementById(
                    "InternetService"
                ).value,

            OnlineSecurity:
                document.getElementById(
                    "OnlineSecurity"
                ).value,

            OnlineBackup:
                document.getElementById(
                    "OnlineBackup"
                ).value,

            DeviceProtection:
                document.getElementById(
                    "DeviceProtection"
                ).value,

            TechSupport:
                document.getElementById(
                    "TechSupport"
                ).value,

            StreamingTV:
                document.getElementById(
                    "StreamingTV"
                ).value,

            StreamingMovies:
                document.getElementById(
                    "StreamingMovies"
                ).value,

            Contract:
                document.getElementById(
                    "Contract"
                ).value,

            PaperlessBilling:
                document.getElementById(
                    "PaperlessBilling"
                ).value,

            PaymentMethod:
                document.getElementById(
                    "PaymentMethod"
                ).value,

            MonthlyCharges:
                Number(
                    document.getElementById(
                        "MonthlyCharges"
                    ).value
                ),

            TotalCharges:
                Number(
                    document.getElementById(
                        "TotalCharges"
                    ).value
                )
        };


        try {

            const response = await fetch(
                "/predict",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            customer
                        )
                }
            );


            if (!response.ok) {

                const errorText =
                    await response.text();

                throw new Error(
                    errorText ||
                    "Prediction request failed."
                );
            }


            const result =
                await response.json();


            displayResult(
                result,
                customer
            );


        } catch (error) {

            console.error(error);

            alert(
                "Prediction error: " +
                error.message
            );

        } finally {

            setLoading(false);

        }

    }
);


/* =========================================
   Loading
========================================= */

function setLoading(isLoading) {

    if (isLoading) {

        predictButton.classList.add(
            "loading"
        );

        buttonText.textContent =
            "Analyzing Customer...";

        buttonLoader.classList.remove(
            "hidden"
        );

    } else {

        predictButton.classList.remove(
            "loading"
        );

        buttonText.textContent =
            "Predict Churn Risk";

        buttonLoader.classList.add(
            "hidden"
        );

    }

}


/* =========================================
   Display result
========================================= */

function displayResult(
    result,
    customer
) {

    resultSection.classList.remove(
        "hidden"
    );


    /* -----------------------------
       Probability
    ----------------------------- */

    const probability =
        result.churn_probability * 100;


    document.getElementById(
        "probabilityValue"
    ).textContent =
        probability.toFixed(2) + "%";


    const gaugeFill =
        document.getElementById(
            "gaugeFill"
        );


    setTimeout(
        function () {

            gaugeFill.style.width =
                probability + "%";

        },
        100
    );


    /* -----------------------------
       Prediction
    ----------------------------- */

    document.getElementById(
        "predictionText"
    ).textContent =
        result.prediction;


    /* -----------------------------
       Risk badge
    ----------------------------- */

    const riskBadge =
        document.getElementById(
            "riskBadge"
        );


    riskBadge.textContent =
        result.risk_level;


    riskBadge.className =
        "risk-badge " +
        result.risk_level.toLowerCase();


    /* -----------------------------
       Customer summary
    ----------------------------- */

    document.getElementById(
        "summaryTenure"
    ).textContent =
        customer.tenure + " months";


    document.getElementById(
        "summaryContract"
    ).textContent =
        customer.Contract;


    document.getElementById(
        "summaryInternet"
    ).textContent =
        customer.InternetService;


    document.getElementById(
        "summaryMonthly"
    ).textContent =
        "₹" +
        Number(
            customer.MonthlyCharges
        ).toFixed(2);


    document.getElementById(
        "summaryPayment"
    ).textContent =
        customer.PaymentMethod;


    document.getElementById(
        "summaryServices"
    ).textContent =
        calculateServiceCount(
            customer
        );


    /* -----------------------------
       SHAP Drivers
    ----------------------------- */

    displayDrivers(
        result.top_drivers
    );


    /* -----------------------------
       Recommendations
    ----------------------------- */

    displayRecommendations(
        result.recommendations
    );


    /* -----------------------------
       Scroll to result
    ----------------------------- */

    setTimeout(
        function () {

            resultSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        },
        100
    );

}


/* =========================================
   SHAP Drivers
========================================= */

function displayDrivers(
    drivers
) {

    const container =
        document.getElementById(
            "driversList"
        );


    container.innerHTML = "";


    if (
        !drivers ||
        drivers.length === 0
    ) {

        container.innerHTML =
            "<p>No driver information available.</p>";

        return;

    }


    const maxValue =
        Math.max(
            ...drivers.map(
                driver =>
                    Math.abs(
                        Number(
                            driver.SHAP_Value
                        )
                    )
            )
        );


    drivers.forEach(
        function (driver) {

            const value =
                Number(
                    driver.SHAP_Value
                );


            const percentage =
                maxValue > 0
                    ? (
                        Math.abs(value) /
                        maxValue
                    ) * 100
                    : 0;


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "driver-item";


            const direction =
                value >= 0
                    ? "+"
                    : "";


            item.innerHTML = `

                <div class="driver-header">

                    <span class="driver-name">
                        ${driver.Business_Feature}
                    </span>

                    <span class="driver-value">
                        ${direction}${value.toFixed(4)}
                    </span>

                </div>

                <div class="driver-bar-track">

                    <div
                        class="driver-bar"
                        style="width: ${percentage}%"
                    ></div>

                </div>
            `;


            container.appendChild(
                item
            );

        }
    );

}


/* =========================================
   Recommendations
========================================= */

function displayRecommendations(
    recommendations
) {

    const container =
        document.getElementById(
            "recommendationsList"
        );


    container.innerHTML = "";


    if (
        !recommendations ||
        recommendations.length === 0
    ) {

        container.innerHTML =
            "<p>No specific actions required.</p>";

        return;

    }


    recommendations.forEach(
        function (recommendation) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "recommendation-item";


            item.innerHTML = `

                <span class="recommendation-icon">
                    ✓
                </span>

                <span>
                    ${recommendation}
                </span>

            `;


            container.appendChild(
                item
            );

        }
    );

}


/* =========================================
   Service Count
========================================= */

function calculateServiceCount(
    customer
) {

    const serviceColumns = [

        customer.PhoneService,

        customer.MultipleLines,

        customer.InternetService,

        customer.OnlineSecurity,

        customer.OnlineBackup,

        customer.DeviceProtection,

        customer.TechSupport,

        customer.StreamingTV,

        customer.StreamingMovies

    ];


    return serviceColumns.filter(
        value =>
            value !== "No" &&
            value !== "No internet service" &&
            value !== "No phone service"
    ).length;

}