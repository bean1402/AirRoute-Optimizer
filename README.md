AeroFlow is a data-driven project that analyzes and visualizes flight schedules to uncover congestion patterns and predict delays. Using machine learning, it helps identify peak slots, average departure/arrival delays, and the most influential factors affecting flight timings. The interactive dashboard enables users to explore insights by time slot and route.

This project was built as part of a learning initiative in Machine Learning, Data Visualization, and Fullstack Tools.

Features

Data Cleaning & Preprocessing – Merges multiple flight schedule sheets and calculates delays

Machine Learning Model – Predicts arrival delays using Random Forest

Interactive Dashboard – Built with Streamlit/Plotly for real-time exploration

Slot-Based Analysis – Compare congestion & delays across different time slots

Route-Based Filtering – Drill down into specific flight routes

Tech Stack

Python – Pandas, NumPy, Scikit-learn

Visualization – Matplotlib, Seaborn, Plotly

Dashboard – Streamlit

ML Model – Random Forest Regressor
Project Structure
Flight-Scheduling-ML/
│── data/                # Flight_Data.xlsx (sample dataset)
│── notebooks/           # Jupyter/Colab notebooks for ML experiments
│── app.py               # Streamlit dashboard
│── ml_model.py          # Delay prediction model
│── requirements.txt     # Dependencies
│── README.md            # Project documentation
