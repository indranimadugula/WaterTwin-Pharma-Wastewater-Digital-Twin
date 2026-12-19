import pandas as pd

df = pd.read_csv("data/Data-Melbourne_F_fixed.csv")
print(df.head())
print("\nColumn Names:")
print(df.columns.tolist())
print("\nMissing Values:")
print(df.isnull().sum())
# Remove unnecessary index column
df = df.drop(columns=["Unnamed: 0"])

print("\nColumns after removing unnecessary index:")
print(df.columns.tolist())
print("\nData Types:")
print(df.dtypes)
# Save cleaned dataset
df.to_csv("data/cleaned_wastewater.csv", index=False)

print("\nCleaned dataset saved successfully!")