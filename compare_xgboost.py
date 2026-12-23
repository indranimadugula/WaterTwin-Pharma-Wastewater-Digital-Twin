
import pandas as pd

from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.model_selection import TimeSeriesSplit, cross_val_score
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

from xgboost import XGBRegressor

# 1. Load dataset
df = pd.read_csv("data/cleaned_wastewater.csv")

target = "Chemical Oxygen Demand"

X = df.drop(columns=[target])
y = df[target]

# 2. Chronological split
split_index = int(len(df) * 0.8)

X_train = X.iloc[:split_index]
X_test = X.iloc[split_index:]

y_train = y.iloc[:split_index]
y_test = y.iloc[split_index:]

# 3. Define models
models = {
    "Random Forest": RandomForestRegressor(
        n_estimators=200,
        random_state=42,
        n_jobs=-1
    ),

    "Gradient Boosting": GradientBoostingRegressor(
        n_estimators=200,
        learning_rate=0.05,
        max_depth=3,
        random_state=42
    ),

    "XGBoost": XGBRegressor(
        n_estimators=300,
        learning_rate=0.03,
        max_depth=3,
        subsample=0.8,
        colsample_bytree=0.8,
        reg_lambda=1,
        objective="reg:squarederror",
        random_state=42,
        n_jobs=-1
    )
}

# 4. Time-aware cross-validation
tscv = TimeSeriesSplit(n_splits=5)

results = []

for name, model in models.items():

    print("\nTraining:", name)

    cv_scores = cross_val_score(
        model,
        X_train,
        y_train,
        cv=tscv,
        scoring="r2",
        n_jobs=1
    )

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = mean_squared_error(y_test, predictions) ** 0.5
    r2 = r2_score(y_test, predictions)

    results.append({
        "Model": name,
        "CV Mean R2": cv_scores.mean(),
        "Test R2": r2,
        "Test MAE": mae,
        "Test RMSE": rmse
    })

    print("CV Mean R2:", round(cv_scores.mean(), 4))
    print("Test R2:", round(r2, 4))
    print("Test MAE:", round(mae, 2))
    print("Test RMSE:", round(rmse, 2))

# 5. Final comparison
results_df = pd.DataFrame(results)

print("\n========== FINAL MODEL COMPARISON ==========")
print(
    results_df.sort_values("Test MAE").to_string(index=False)
)

print("\nExperiment completed.")
print("Existing COD model was not modified.")
