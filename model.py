import pandas as pd

from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


# ==================================================
# 1. LOAD DATASET
# ==================================================

df = pd.read_csv("data/cleaned_wastewater.csv")

print("Dataset loaded successfully!")
print("Dataset shape:", df.shape)


# ==================================================
# 2. SELECT TARGET
# ==================================================

target = "Chemical Oxygen Demand"

y = df[target]


# ==================================================
# 3. SELECT INPUT FEATURES
# ==================================================

# Use all columns except COD
X = df.drop(columns=[target])


# Remove missing values if any
combined = pd.concat([X, y], axis=1)
combined = combined.dropna()

X = combined.drop(columns=[target])
y = combined[target]


print("\nTarget:")
print(target)

print("\nNumber of input features:")
print(X.shape[1])

print("\nInput features:")
print(list(X.columns))


# ==================================================
# 4. TRAIN / TEST SPLIT
# ==================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("\nTraining data size:")
print(X_train.shape)

print("\nTesting data size:")
print(X_test.shape)


# ==================================================
# 5. BASELINE RANDOM FOREST
# ==================================================

baseline_model = RandomForestRegressor(
    n_estimators=200,
    random_state=42,
    n_jobs=-1
)

baseline_model.fit(X_train, y_train)

baseline_predictions = baseline_model.predict(X_test)

baseline_mae = mean_absolute_error(
    y_test,
    baseline_predictions
)

baseline_rmse = mean_squared_error(
    y_test,
    baseline_predictions
) ** 0.5

baseline_r2 = r2_score(
    y_test,
    baseline_predictions
)


print("\n======================================")
print("BASELINE RANDOM FOREST")
print("======================================")

print("MAE:", baseline_mae)
print("RMSE:", baseline_rmse)
print("R2 Score:", baseline_r2)


# ==================================================
# 6. RANDOM FOREST PARAMETER GRID
# ==================================================

param_grid = {

    "n_estimators": [
        100,
        200,
        300
    ],

    "max_depth": [
        None,
        10,
        20
    ],

    "min_samples_split": [
        2,
        5
    ],

    "min_samples_leaf": [
        1,
        2
    ],

    "max_features": [
        1.0,
        "sqrt"
    ]
}


# ==================================================
# 7. GRID SEARCH
# ==================================================

print("\n======================================")
print("STARTING RANDOM FOREST TUNING")
print("======================================")

print("Please wait...")
print("Testing different Random Forest settings.")


rf = RandomForestRegressor(
    random_state=42,
    n_jobs=-1
)


grid_search = GridSearchCV(
    estimator=rf,
    param_grid=param_grid,

    # 5-fold cross validation
    cv=5,

    # Select model with highest R2
    scoring="r2",

    # Use all CPU cores
    n_jobs=-1,

    verbose=1
)


grid_search.fit(
    X_train,
    y_train
)


# ==================================================
# 8. BEST PARAMETERS
# ==================================================

print("\n======================================")
print("BEST RANDOM FOREST PARAMETERS")
print("======================================")

print(grid_search.best_params_)

print("\nBest Cross-Validation R2:")
print(grid_search.best_score_)


# ==================================================
# 9. BEST MODEL
# ==================================================

best_model = grid_search.best_estimator_


# ==================================================
# 10. TEST BEST MODEL
# ==================================================

best_predictions = best_model.predict(
    X_test
)


best_mae = mean_absolute_error(
    y_test,
    best_predictions
)


best_rmse = mean_squared_error(
    y_test,
    best_predictions
) ** 0.5


best_r2 = r2_score(
    y_test,
    best_predictions
)


print("\n======================================")
print("TUNED RANDOM FOREST RESULTS")
print("======================================")

print("MAE:", best_mae)
print("RMSE:", best_rmse)
print("R2 Score:", best_r2)


# ==================================================
# 11. COMPARE OLD AND NEW
# ==================================================

print("\n======================================")
print("MODEL COMPARISON")
print("======================================")

print("Baseline Random Forest R2:", baseline_r2)

print("Tuned Random Forest R2:", best_r2)

print(
    "R2 Improvement:",
    best_r2 - baseline_r2
)


# ==================================================
# 12. FEATURE IMPORTANCE
# ==================================================

feature_importance = pd.DataFrame({

    "Feature":
        X.columns,

    "Importance":
        best_model.feature_importances_

})


feature_importance = feature_importance.sort_values(
    by="Importance",
    ascending=False
)


print("\n======================================")
print("COD FEATURE IMPORTANCE")
print("======================================")

print(
    feature_importance.to_string(
        index=False
    )
)


# ==================================================
# 13. IMPORTANT
# ==================================================

print("\n======================================")
print("TUNING COMPLETED")
print("======================================")

print(
    "The model has NOT been saved yet."
)

print(
    "We will save it only after checking the results."
)
import joblib

joblib.dump(
    best_model,
    "wastewater_cod_model.pkl"
)

print("\nFinal COD model saved successfully!")
print("File: wastewater_cod_model.pkl")