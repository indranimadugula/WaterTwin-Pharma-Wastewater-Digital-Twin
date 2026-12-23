
import pandas as pd

from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import TimeSeriesSplit, RandomizedSearchCV
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# 1. Load data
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

# 3. Base model
model = GradientBoostingRegressor(random_state=42)

# 4. Parameters to explore
param_grid = {
    "n_estimators": [100, 200, 300],
    "learning_rate": [0.03, 0.05, 0.1],
    "max_depth": [2, 3, 4],
    "min_samples_leaf": [2, 5],
    "subsample": [0.8, 1.0]
}

# 5. Time-aware tuning
tscv = TimeSeriesSplit(n_splits=5)

search = RandomizedSearchCV(
    estimator=model,
    param_distributions=param_grid,
    n_iter=30,
    scoring="neg_mean_absolute_error",
    cv=tscv,
    random_state=42,
    n_jobs=-1,
    verbose=1
)

print("Starting Gradient Boosting tuning...")

search.fit(X_train, y_train)

# 6. Best configuration
best_model = search.best_estimator_

print("\nBest parameters:")
print(search.best_params_)

print("\nBest CV MAE:", -search.best_score_)

# 7. Evaluate on chronological test set
predictions = best_model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)
rmse = mean_squared_error(y_test, predictions) ** 0.5
r2 = r2_score(y_test, predictions)

print("\n===== TUNED GRADIENT BOOSTING =====")
print("Test MAE:", mae)
print("Test RMSE:", rmse)
print("Test R2:", r2)

print("\nExisting model files were not modified.")
