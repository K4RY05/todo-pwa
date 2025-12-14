FROM python:3.12-slim

# Instalar nginx
RUN apt-get update && apt-get install -y nginx && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Instalar dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar aplicación
COPY . .

# 🔥 BORRAR configuración por defecto de nginx
RUN rm /etc/nginx/sites-enabled/default

# 🔥 Copiar NUESTRA configuración
COPY nginx.conf /etc/nginx/sites-enabled/default

EXPOSE 80

# Ejecutar nginx + flask
CMD service nginx start && python app.py
