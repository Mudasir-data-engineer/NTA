# Stage 1: Build frontend
FROM node:20-alpine AS frontend-build

WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build   # generates /dist folder

# Stage 2: Build backend
FROM maven:3.9.3-eclipse-temurin-20 AS backend-build

WORKDIR /app/backend
COPY backend/pom.xml ./
COPY backend/src ./src
# Copy frontend build into backend resources
COPY --from=frontend-build /app/frontend/dist ./src/main/resources/static
RUN mvn clean package -DskipTests

# Stage 3: Run backend (with frontend served)
FROM eclipse-temurin:20-jre-alpine

WORKDIR /app
COPY --from=backend-build /app/backend/target/*.jar app.jar

# Expose port for backend (and frontend is served from backend)
EXPOSE 8080

# Run the backend (Spring Boot)
ENTRYPOINT ["java","-jar","app.jar"]
