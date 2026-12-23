import pandas as pd
import joblib

from xgboost import XGBRegressor
from sklearn.model_selection import TimeSeriesSplit, cross_val_score
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Load dataset
df = pd.read_csv("data/cleaned_wastewater.csv")

# Select features and target
X = df.drop(columns=["Chemical Oxygen Demand"])
y = df["Chemical Oxygen Demand"]

# Chronological train-test split
split_index = int(len(df) * 0.8)

X_train = X.iloc[:split_index]
X_test = X.iloc[split_index:]

y_train = y.iloc[:split_index]
y_test = y.iloc[split_index:]

# Create XGBoost model
model = XGBRegressor(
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

# Train model
model.fit(X_train, y_train)

# Evaluate model
predictions = model.predict(X_test)

print("XGBoost Model Results")
print("R2 Score:", r2_score(y_test, predictions))
print("MAE:", mean_absolute_error(y_test, predictions))
print("RMSE:", mean_squared_error(y_test, predictions) ** 0.5)

# Save separately
joblib.dump(model, "wastewater_cod_xgboost_experimental.pkl")

joblib.dump(list(X.columns), "xgboost_feature_columns.pkl")

print("\nExperimental XGBoost model saved successfully!")