# Inventory Search

Django REST + React app with real-time debounced search.

## Key Concepts
- Debouncing: API fires 500ms after user stops typing
- Backend filtering: icontains ORM query
- Category filter: combined query params

## Run Backend
pip install -r requirements.txt
python manage.py migrate
python manage.py seed
python manage.py runserver

## Run Frontend
npm install
npm start

## Data Flow
User types → 500ms debounce → GET /api/products/?search=x
→ Django filters DB → React renders cards