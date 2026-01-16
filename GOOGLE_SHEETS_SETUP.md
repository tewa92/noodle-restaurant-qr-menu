# Google Sheets Setup Guide

This app uses Google Sheets as a database. Follow these steps to configure it.

## 1. Create a Google Cloud Project & Service Account
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project.
3. Enable the **Google Sheets API**.
4. Go to **APIs & Services > Credentials**.
5. Click **Create Credentials > Service Account**.
6. Give it a name (e.g., "menu-app-service").
7. Click **Create & Continue**. You can skip role assignment (optional).
8. Once created, click on the service account email, go to **Keys**, and click **Add Key > Create new key > JSON**.
9. This will download a JSON file. You will need the `client_email` and `private_key` from this file for your `.env` file.

## 2. Set up the Google Sheet
1. Create a new Google Sheet.
2. Share the sheet with the `client_email` from your Service Account JSON (give "Viewer" access).
3. Get the **Sheet ID** from the URL: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`.

## 3. Sheet Structure (Columns)
The app expects usage of **Sheet1** with data starting at **Row 2** (Row 1 is headers).

| Column | Header Name | Description | Example |
| :--- | :--- | :--- | :--- |
| A | id | Unique ID for item | `101` |
| B | name | Dish Name | `Pad Thai` |
| C | description | Dish Description | `Stir-fried rice noodles with eggs, peanuts...` |
| D | price | Price string | `$12.99` |
| E | category | Must match specific categories* | `Lunch` |
| F | image_url | Link to image | `https://example.com/image.jpg` |
| G | available | `TRUE` or `FALSE` | `TRUE` |
| H | order | Number for sorting | `1` |

### *Allowed Categories
- Breakfast
- Lunch
- Dinner
- Fasting (Vegan)
- Non-Fasting (Meat & Dairy)
- Soft Drinks
- Juices

## 4. Environment Variables
Create a `.env.local` file in the root of the project:

```bash
GOOGLE_SHEETS_ID=your_sheet_id_here
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_service_account_email
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
```
