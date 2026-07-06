# Server

Backend REST API built using:

- Django
- Django REST Framework

## Prerequisites

- Python 3.13+
- pip

## Create Virtual Environment

Navigate to the server directory.

```bash
cd server
```

Create a virtual environment.

### Windows

```bash
python -m venv .venv
```

Activate it.

```bash
.venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

## Apply Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

## Run Development Server

```bash
python manage.py runserver
```

The API will be available at

```
http://localhost:8000
```